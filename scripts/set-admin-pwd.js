const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

async function run() {
  await mongoose.connect('mongodb://127.0.0.1:27017/gemstone_evaluation');
  const hash = await bcrypt.hash('AdminPass123!', 10);
  await mongoose.connection.collection('users').updateOne(
    { email: 'cags_admin@open4cs.test' },
    { $set: { passwordHash: hash, role: 'CAGS_ADMIN', isActive: true, status: 'ACTIVE', name: 'CAGS Lead Gemmologist' } },
    { upsert: true }
  );
  console.log('Admin password updated successfully');
  process.exit(0);
}
run();
