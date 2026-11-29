const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/gemstone_evaluation';

async function backup() {
  console.log('Connecting to:', MONGODB_URI);
  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;
  
  const collections = await db.listCollections().toArray();
  console.log('Collections in database:');
  const counts = {};
  for (const c of collections) {
    const count = await db.collection(c.name).countDocuments();
    counts[c.name] = count;
    console.log(`- ${c.name}: ${count} documents`);
  }

  const backupDir = path.join(process.cwd(), 'backups');
  if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupFile = path.join(backupDir, `pre-1908-import-backup-${timestamp}.json`);

  const backupData = {
    timestamp: new Date().toISOString(),
    collections: {}
  };

  for (const c of collections) {
    backupData.collections[c.name] = await db.collection(c.name).find({}).toArray();
  }

  fs.writeFileSync(backupFile, JSON.stringify(backupData, null, 2), 'utf8');
  console.log(`Backup saved to ${backupFile} (${(fs.statSync(backupFile).size / 1024).toFixed(1)} KB)`);

  await mongoose.disconnect();
}

backup().catch(err => {
  console.error('Backup failed:', err);
  process.exit(1);
});
