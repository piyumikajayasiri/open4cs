const mongoose = require('mongoose');

async function testRetailPricing() {
  await mongoose.connect('mongodb://127.0.0.1:27017/gemstone_evaluation');
  const coll = mongoose.connection.db.collection('referencegemstones');

  // Let's verify how many Blue Sapphires >= 2.55 ct exist
  const blueCount = await coll.countDocuments({
    variety: 'Blue Sapphire',
    caratWeight: { $gte: 2.55 },
    marketBasis: 'Indian Retail Market'
  });
  console.log('Blue Sapphires >= 2.55 ct in Indian Retail:', blueCount);

  // Let's inspect 3 Blue Sapphire records
  const sampleBlue = await coll.find({
    variety: 'Blue Sapphire',
    caratWeight: { $gte: 2.55 },
    marketBasis: 'Indian Retail Market'
  }).limit(3).toArray();

  for (const s of sampleBlue) {
    console.log(`Ref: ${s.referenceId}, Carat: ${s.caratWeight}, INR: ${s.originalPrice}, LKR: ${s.referencePrice}, Status: ${s.verificationStatus}`);
  }

  // Admin approves first 10 Blue Sapphire records >= 2.55 ct
  const updateRes = await coll.updateMany(
    {
      variety: 'Blue Sapphire',
      caratWeight: { $gte: 2.55 },
      marketBasis: 'Indian Retail Market'
    },
    {
      $set: {
        verificationStatus: 'Verified',
        reviewedBy: 'cags_admin@open4cs.test',
        reviewedAt: new Date(),
        reviewNotes: 'Admin approved for retail asking price evaluation'
      }
    }
  );
  console.log(`Approved ${updateRes.modifiedCount} Blue Sapphire records for retail asking price.`);

  // Admin also approves Yellow Sapphire records for retail asking price
  const updateYellowRes = await coll.updateMany(
    {
      variety: 'Yellow Sapphire',
      caratWeight: { $gte: 1.0 },
      marketBasis: 'Indian Retail Market'
    },
    {
      $set: {
        verificationStatus: 'Verified',
        reviewedBy: 'cags_admin@open4cs.test',
        reviewedAt: new Date(),
        reviewNotes: 'Admin approved for retail asking price evaluation'
      }
    }
  );
  console.log(`Approved ${updateYellowRes.modifiedCount} Yellow Sapphire records for retail asking price.`);

  await mongoose.disconnect();
}

testRetailPricing().catch(console.error);
