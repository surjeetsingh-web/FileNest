import 'dotenv/config';
import { connectDB, disconnectDB } from './src/db.js';
import { User } from './src/models.js';
import bcrypt from 'bcryptjs';
let connected = false;
for (let attempt = 1; attempt <= 10; attempt++) {
  try { await connectDB(); connected = true; break; }
  catch (e) {
    console.error(`[FileNest] MongoDB connection attempt ${attempt}/10 failed: ${e.message}`);
    if (attempt < 10) await new Promise(r => setTimeout(r, 1500));
  }
}
if (!connected) { console.error('MongoDB is not running. Start the MongoDB service and run npm run db:seed again.'); process.exit(1); }
const passwordHash = await bcrypt.hash('Admin@12345', 12);
await User.findOneAndUpdate(
  { email: 'admin@filenest.local' },
  { $set: { name: 'FileNest Admin', passwordHash, role: 'ADMIN', plan: 'BUSINESS' } },
  { upsert: true, new: true, setDefaultsOnInsert: true }
);
console.log('Seeded admin: admin@filenest.local / Admin@12345');
await disconnectDB();
