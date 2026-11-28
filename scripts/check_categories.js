const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'data', 'market-data-1908', 'open4cs-market-data');
const json = JSON.parse(fs.readFileSync(path.join(dataDir, 'market_observations.json'), 'utf8'));

const cats = {};
let corundumCount = 0;
json.forEach(r => {
  const cat = r.category_as_listed;
  cats[cat] = (cats[cat] || 0) + 1;
  if (r.corundum_candidate) corundumCount++;
});

console.log('Total JSON records:', json.length);
console.log('Corundum candidate true count in JSON:', corundumCount);
console.log('\nAll categories count:');
Object.entries(cats).sort((a,b) => b[1] - a[1]).forEach(([k,v]) => {
  console.log(`  ${k}: ${v}`);
});
