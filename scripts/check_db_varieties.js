const mongoose = require('mongoose');

async function checkVarieties() {
  await mongoose.connect('mongodb://127.0.0.1:27017/gemstone_evaluation');
  const db = mongoose.connection.db;
  const list = await db.collection('gemstonevarieties').find({}).toArray();
  console.log('Gemstone varieties in DB:', list.map(v => ({ name: v.name, species: v.species, status: v.status || v.isActive })));
  await mongoose.disconnect();
}
checkVarieties();
