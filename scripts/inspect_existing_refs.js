const mongoose = require('mongoose');

async function inspect() {
  await mongoose.connect('mongodb://127.0.0.1:27017/gemstone_evaluation');
  const db = mongoose.connection.db;
  const docs = await db.collection('referencegemstones').find({}).limit(3).toArray();
  console.log('Sample reference gemstones:', JSON.stringify(docs, null, 2));
  await mongoose.disconnect();
}
inspect();
