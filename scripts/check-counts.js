const mongoose = require('mongoose');

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/gemstone_evaluation');
  const coll = mongoose.connection.db.collection('referencegemstones');
  const counts = await coll.aggregate([
    { $group: { _id: { marketBasis: '$marketBasis', verificationStatus: '$verificationStatus', status: '$status' }, count: { $sum: 1 } } }
  ]).toArray();
  console.log('Breakdown:', JSON.stringify(counts, null, 2));
  
  const total = await coll.countDocuments();
  console.log('Total documents:', total);
  
  await mongoose.disconnect();
}

main().catch(console.error);
