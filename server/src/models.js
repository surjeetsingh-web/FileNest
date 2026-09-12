import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER' },
  plan: { type: String, enum: ['FREE', 'PRO', 'BUSINESS', 'ENTERPRISE'], default: 'FREE' }
}, { timestamps: true });

const fileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  storedName: { type: String, required: true },
  mimeType: { type: String, default: 'application/octet-stream' },
  size: { type: Number, required: true },
  path: { type: String, required: true },
  shared: { type: Boolean, default: false },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }
}, { timestamps: true });

const resetTokenSchema = new mongoose.Schema({
  tokenHash: { type: String, required: true, unique: true },
  expiresAt: { type: Date, required: true },
  used: { type: Boolean, default: false },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model('User', userSchema);
export const File = mongoose.models.File || mongoose.model('File', fileSchema);
export const PasswordResetToken = mongoose.models.PasswordResetToken || mongoose.model('PasswordResetToken', resetTokenSchema);
