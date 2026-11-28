const mongoose = require('mongoose');

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/gemstone_evaluation');
  const coll = mongoose.connection.db.collection('evaluations');
  
  // Look for any evaluation containing 8AD0A76F or 8ad0a76f
  const list = await coll.find().sort({ createdAt: -1 }).limit(20).toArray();
  for (const e of list) {
    const idStr = e._id.toString();
    const stoneId = e.gemstone?.stoneId || e.stoneId || '';
    console.log(`ID: ${idStr} | StoneId: ${stoneId} | Variety: ${e.gemstone?.variety || e.variety} | Carat: ${e.gemstone?.caratWeight || e.caratWeight} | State: ${e.priceSuggestion?.activeEstimateState || e.priceSuggestion?.estimateState}`);
    if (idStr.toLowerCase().includes('8ad0a76f') || stoneId.toLowerCase().includes('8ad0a76f')) {
      console.log('--- FOUND MATCH ---');
      console.log(JSON.stringify(e, null, 2));
    }
  }

  await mongoose.disconnect();
}

main().catch(console.error);
