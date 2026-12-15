import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './db.js';
import { User, File, PasswordResetToken } from './models.js';
import { comparePassword, hashPassword, requireAdmin, requireAuth, signToken } from './auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..', '..');
const uploadDir = path.resolve(process.env.UPLOAD_DIR || path.join(root, 'uploads'));
fs.mkdirSync(uploadDir, { recursive: true });

const app = express();
app.set('trust proxy', 1);

// Other middlewares
app.use(express.json());

const PORT = Number(process.env.PORT || 3001);
const JWT_SECRET = process.env.JWT_SECRET || 'FileNest-Local-Development-Secret-2026-Change-This-For-Production-9f7c2a1b';
if (!process.env.JWT_SECRET) console.warn('[FileNest] JWT_SECRET missing; using the local development secret. Set JWT_SECRET in .env for production.');
const CLIENT_URLS = (process.env.CLIENT_URL || 'http://localhost:3000,http://localhost:5173').split(',').map(v => v.trim()).filter(Boolean);
const planStorage = { FREE: 5, PRO: 100, BUSINESS: 1024, ENTERPRISE: 10240 };
const planRevenue = { FREE: 0, PRO: 12, BUSINESS: 29, ENTERPRISE: 99 };
const maxFileSize = Number(process.env.MAX_FILE_SIZE_MB || 5120) * 1024 * 1024;

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin(origin, callback) {
  if (!origin || CLIENT_URLS.includes(origin)) return callback(null, true);
  return callback(new Error('CORS blocked'));
}, credentials: false }));
app.use(express.json({ limit: '1mb' }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300, standardHeaders: true, legacyHeaders: false }));

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => cb(null, `${crypto.randomUUID()}${path.extname(file.originalname)}`)
});
const upload = multer({ storage, limits: { fileSize: maxFileSize, files: 50 } });

const publicUser = u => ({ id: String(u._id), name: u.name, email: u.email, role: u.role, plan: u.plan, createdAt: u.createdAt });
const fileDTO = f => ({ id: String(f._id), name: f.name, storedName: f.storedName, mimeType: f.mimeType, size: f.size, shared: f.shared, ownerId: String(f.ownerId), createdAt: f.createdAt, updatedAt: f.updatedAt });
const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

app.get('/api/health', async (_, res) => {
  const mongoose = (await import('mongoose')).default;
  const db = mongoose.connection.readyState === 1 ? 'up' : 'down';
  res.json({ status: db === 'up' ? 'healthy' : 'degraded', database: db, uptime: process.uptime(), node: process.version, timestamp: new Date().toISOString() });
});

app.post('/api/auth/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ message: 'Name, email and password are required' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters' });
    const normalized = email.trim().toLowerCase();
    if (await User.exists({ email: normalized })) return res.status(409).json({ message: 'An account with this email already exists' });
    const user = await User.create({ name: name.trim(), email: normalized, passwordHash: await hashPassword(password) });
    res.status(201).json({ token: signToken(user), user: publicUser(user) });
  } catch (e) { if (e.code === 11000) return res.status(409).json({ message: 'An account with this email already exists' }); next(e); }
});

app.post('/api/auth/login', async (req, res, next) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const user = await User.findOne({ email });
    if (!user || !(await comparePassword(password, user.passwordHash))) return res.status(401).json({ message: 'Invalid email or password' });
    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (e) { next(e); }
});

app.get('/api/auth/me', requireAuth, async (req, res, next) => {
  try { const user = await User.findById(req.auth.sub); if (!user) return res.status(401).json({ message: 'User not found' }); res.json({ user: publicUser(user) }); }
  catch (e) { next(e); }
});

app.post('/api/auth/forgot-password', async (req, res, next) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const user = await User.findOne({ email });
    if (user) {
      await PasswordResetToken.deleteMany({ userId: user._id, used: false });
      const raw = crypto.randomBytes(32).toString('hex');
      await PasswordResetToken.create({ tokenHash: crypto.createHash('sha256').update(raw).digest('hex'), expiresAt: new Date(Date.now() + 30 * 60 * 1000), userId: user._id });
      const resetUrl = `${process.env.CLIENT_URL?.split(',')[0] || 'http://localhost:3000'}/reset-password?token=${raw}`;
      console.log(`[FileNest] Password reset URL for ${email}: ${resetUrl}`);
    }
    res.json({ message: 'If that email exists, a reset link has been generated. In development, check the server console.' });
  } catch (e) { next(e); }
});

app.post('/api/auth/reset-password', async (req, res, next) => {
  try {
    const token = String(req.body?.token || '');
    const password = String(req.body?.password || '');
    if (!token || password.length < 8) return res.status(400).json({ message: 'A valid token and password of at least 8 characters are required' });
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    const reset = await PasswordResetToken.findOne({ tokenHash, used: false, expiresAt: { $gt: new Date() } });
    if (!reset) return res.status(400).json({ message: 'Reset token is invalid or expired' });
    const user = await User.findById(reset.userId);
    if (!user) return res.status(400).json({ message: 'User not found' });
    user.passwordHash = await hashPassword(password);
    await user.save();
    reset.used = true;
    await reset.save();
    await PasswordResetToken.deleteMany({ userId: user._id, _id: { $ne: reset._id } });
    res.json({ message: 'Password reset successfully. You can now sign in.' });
  } catch (e) { next(e); }
});

app.patch('/api/users/me', requireAuth, async (req, res, next) => {
  try {
    const data = {};
    if (typeof req.body?.name === 'string' && req.body.name.trim()) data.name = req.body.name.trim();
    if (typeof req.body?.email === 'string' && req.body.email.trim()) data.email = req.body.email.trim().toLowerCase();
    if (req.body?.password) { if (req.body.password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters' }); data.passwordHash = await hashPassword(req.body.password); }
    const user = await User.findByIdAndUpdate(req.auth.sub, data, { new: true, runValidators: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user: publicUser(user) });
  } catch (e) { if (e.code === 11000) return res.status(409).json({ message: 'Email already in use' }); next(e); }
});

app.get('/api/files', requireAuth, async (req, res, next) => {
  try {
    const q = String(req.query.q || '').trim();
    const filter = { ownerId: req.auth.sub, ...(q ? { name: { $regex: escapeRegex(q), $options: 'i' } } : {}) };
    const files = await File.find(filter).sort({ updatedAt: -1 });
    res.json({ files: files.map(fileDTO) });
  } catch (e) { next(e); }
});

app.post('/api/files/upload', requireAuth, upload.array('files', 50), async (req, res, next) => {
  const uploaded = req.files || [];
  try {
    if (!uploaded.length) return res.status(400).json({ message: 'No files uploaded' });
    const user = await User.findById(req.auth.sub);
    if (!user) return res.status(401).json({ message: 'User not found' });
    const used = await File.aggregate([{ $match: { ownerId: user._id } }, { $group: { _id: null, total: { $sum: '$size' } } }]);
    const current = used[0]?.total || 0;
    const limit = (planStorage[user.plan] || 5) * 1024 ** 3;
    const incoming = uploaded.reduce((s, f) => s + f.size, 0);
    if (current + incoming > limit) {
      await Promise.all(uploaded.map(f => fs.promises.unlink(f.path).catch(() => {})));
      return res.status(413).json({ message: 'Storage limit exceeded for your plan' });
    }
    const files = await File.insertMany(uploaded.map(f => ({ name: f.originalname, storedName: f.filename, mimeType: f.mimetype || 'application/octet-stream', size: f.size, path: f.path, ownerId: user._id })));
    res.status(201).json({ files: files.map(fileDTO) });
  } catch (e) { await Promise.all(uploaded.map(f => fs.promises.unlink(f.path).catch(() => {}))); next(e); }
});

app.get('/api/files/:id/download', requireAuth, async (req, res, next) => {
  try {
    const file = await File.findOne({ _id: req.params.id, ownerId: req.auth.sub });
    if (!file) return res.status(404).json({ message: 'File not found' });
    if (!fs.existsSync(file.path)) return res.status(404).json({ message: 'Physical file is missing' });
    res.download(file.path, file.name);
  } catch (e) { next(e); }
});

app.patch('/api/files/:id/share', requireAuth, async (req, res, next) => {
  try {
    const file = await File.findOne({ _id: req.params.id, ownerId: req.auth.sub });
    if (!file) return res.status(404).json({ message: 'File not found' });
    file.shared = Boolean(req.body?.shared ?? true);
    await file.save();
    res.json({ file: fileDTO(file) });
  } catch (e) { next(e); }
  });

  // Rename File API
  app.patch('/api/files/:id/rename', requireAuth, async (req, res, next) => {
    try {
      const name = String(req.body?.name || '').trim();

      if (!name) {
        return res.status(400).json({
          message: 'File name is required'
        });
      }

      if (name.length > 255) {
        return res.status(400).json({
          message: 'File name is too long'
        });
      }

      const file = await File.findOne({
        _id: req.params.id,
        ownerId: req.auth.sub
      });

      if (!file) {
        return res.status(404).json({
          message: 'File not found'
        });
      }

      file.name = name;
      await file.save();

      res.json({
        message: 'File renamed successfully',
        file: fileDTO(file)
      });

    } catch (e) {
      next(e);
    }
  });


app.get('/api/files/shared/:id', async (req, res, next) => {
  try {
    const file = await File.findOne({ _id: req.params.id, shared: true });
    if (!file) return res.status(404).json({ message: 'Shared file not found' });
    if (!fs.existsSync(file.path)) return res.status(404).json({ message: 'Physical file is missing' });
    res.download(file.path, file.name);
  } catch (e) { next(e); }
});

app.delete('/api/files/:id', requireAuth, async (req, res, next) => {
  try {
    const file = await File.findOneAndDelete({ _id: req.params.id, ownerId: req.auth.sub });
    if (!file) return res.status(404).json({ message: 'File not found' });
    await fs.promises.unlink(file.path).catch(() => {});
    res.json({ message: 'File deleted' });
  } catch (e) { next(e); }
});

app.get('/api/dashboard', requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.auth.sub);
    if (!user) return res.status(401).json({ message: 'User not found' });
    const [recent, aggregate, all] = await Promise.all([
      File.find({ ownerId: req.auth.sub }).sort({ updatedAt: -1 }).limit(5),
      File.aggregate([{ $match: { ownerId: user._id } }, { $group: { _id: null, total: { $sum: '$size' } } }]),
      File.find({ ownerId: req.auth.sub }).select('size mimeType')
    ]);
    const total = aggregate[0]?.total || 0; const storageTotal = (planStorage[user.plan] || 5) * 1024 ** 3;
    const cats = { Documents: 0, Images: 0, Videos: 0, Other: 0 };
    all.forEach(f => { const m = f.mimeType || ''; const k = m.startsWith('image/') ? 'Images' : m.startsWith('video/') ? 'Videos' : (m.includes('pdf') || m.includes('text') || m.includes('word') || m.includes('sheet') || m.includes('document')) ? 'Documents' : 'Other'; cats[k] += f.size; });
    res.json({ user: publicUser(user), storageUsed: total, storageTotal, usedPercent: Math.min(100, total / storageTotal * 100), storageBreakdown: Object.entries(cats).map(([name, value]) => ({ name, value: value / 1024 ** 3 })), recentFiles: recent.map(fileDTO) });
  } catch (e) { next(e); }
});

app.get('/api/admin/stats', requireAuth, requireAdmin, async (_, res, next) => {
  try {
    const [users, totalFiles, storageAgg, planCounts] = await Promise.all([
      User.find().select('plan'), File.countDocuments(), File.aggregate([{ $group: { _id: null, total: { $sum: '$size' } } }]), User.aggregate([{ $group: { _id: '$plan', count: { $sum: 1 } } }])
    ]);
    const revenue = users.reduce((s, u) => s + (planRevenue[u.plan] || 0), 0);
    res.json({ totalUsers: users.length, activeUsers: users.length, totalFiles, totalStorage: (storageAgg[0]?.total || 0) / 1024 ** 3, revenue, growth: 0, uptime: 99.99, planCounts });
  } catch (e) { next(e); }
});

app.get('/api/admin/users', requireAuth, requireAdmin, async (_, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    const rows = await Promise.all(users.map(async u => ({ ...publicUser(u), files: await File.countDocuments({ ownerId: u._id }), storage: (await File.aggregate([{ $match: { ownerId: u._id } }, { $group: { _id: null, total: { $sum: '$size' } } }]))[0]?.total || 0 })));
    res.json({ users: rows });
  } catch (e) { next(e); }
});

app.patch('/api/admin/users/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const data = {};
    if (['FREE','PRO','BUSINESS','ENTERPRISE'].includes(req.body?.plan)) data.plan = req.body.plan;
    if (['USER','ADMIN'].includes(req.body?.role)) data.role = req.body.role;
    if (typeof req.body?.name === 'string' && req.body.name.trim()) data.name = req.body.name.trim();
    const user = await User.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user: publicUser(user) });
  } catch (e) { next(e); }
});

app.delete('/api/admin/users/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    if (req.params.id === req.auth.sub) return res.status(400).json({ message: 'You cannot delete your own admin account' });
    const files = await File.find({ ownerId: req.params.id }).select('path');
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await File.deleteMany({ ownerId: req.params.id });
    await Promise.all(files.map(f => fs.promises.unlink(f.path).catch(() => {})));
    res.json({ message: 'User deleted' });
  } catch (e) { next(e); }
});

app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ message: `File is too large. Maximum is ${process.env.MAX_FILE_SIZE_MB || 5120} MB.` });
    return res.status(400).json({ message: err.message });
  }
  res.status(500).json({ message: err.message || 'Internal server error' });
});

await connectDB();
app.listen(PORT, () => console.log(`FileNest API running on http://localhost:${PORT}`));
