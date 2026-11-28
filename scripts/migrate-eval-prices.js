const mongoose = require('mongoose');

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/gemstone_evaluation');
  const coll = mongoose.connection.db.collection('evaluations');
  const evals = await coll.find({ priceSuggestion: { $ne: null } }).toArray();
  console.log(`Found ${evals.length} evaluations with priceSuggestion.`);

  let updatedCount = 0;
  for (const ev of evals) {
    const ps = ev.priceSuggestion;
    if (!ps) continue;

    const minLkr = ps.priceRangeLkr?.minimum ?? ps.priceRange?.minimum ?? ps.minimumPrice ?? (ps.suggestedPrice ? Math.round(ps.suggestedPrice * 0.9) : null);
    const maxLkr = ps.priceRangeLkr?.maximum ?? ps.priceRange?.maximum ?? ps.maximumPrice ?? (ps.suggestedPrice ? Math.round(ps.suggestedPrice * 1.1) : null);

    let formatted = ps.formattedPriceRange;
    if (!formatted && minLkr && maxLkr) {
      if (minLkr >= 1000000) {
        formatted = `LKR ${(minLkr / 1000000).toFixed(2)}M – ${(maxLkr / 1000000).toFixed(2)}M`;
      } else {
        formatted = `LKR ${(minLkr / 1000).toFixed(0)}K – ${(maxLkr / 1000).toFixed(0)}K`;
      }
    }

    await coll.updateOne(
      { _id: ev._id },
      {
        $set: {
          'priceSuggestion.minimumPrice': minLkr,
          'priceSuggestion.maximumPrice': maxLkr,
          'priceSuggestion.formattedPriceRange': formatted,
        }
      }
    );
    updatedCount++;
  }

  console.log(`Updated ${updatedCount} evaluation records with minimumPrice, maximumPrice, and formattedPriceRange.`);
  await mongoose.disconnect();
}

main().catch(console.error);
