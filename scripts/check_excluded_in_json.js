const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'data', 'market-data-1908', 'open4cs-market-data');
const json = JSON.parse(fs.readFileSync(path.join(dataDir, 'market_observations.json'), 'utf8'));

const excludedCsv = fs.readFileSync(path.join(dataDir, 'excluded_products.csv'), 'utf8');
const excludedIds = excludedCsv.split('\n').slice(1).map(l => l.split(',')[0].trim()).filter(Boolean);

console.log('Excluded IDs to check:', excludedIds);
const foundInJson = json.filter(r => excludedIds.includes(r.source_product_id));
console.log('Found in JSON:', foundInJson.length);
