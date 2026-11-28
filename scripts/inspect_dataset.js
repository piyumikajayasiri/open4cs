const fs = require('fs');
const path = require('path');

const dataDir = path.join(process.cwd(), 'data', 'market-data-1908', 'open4cs-market-data');
console.log('Reading files in:', dataDir);

const files = fs.readdirSync(dataDir);
console.log('Files found:', files);

const fullJsonPath = path.join(dataDir, 'market_observations.json');
if (fs.existsSync(fullJsonPath)) {
  const json = JSON.parse(fs.readFileSync(fullJsonPath, 'utf8'));
  console.log('Total records in market_observations.json:', json.length);
  console.log('Sample record 0:', JSON.stringify(json[0], null, 2));

  // Count by category
  const categories = {};
  json.forEach(r => {
    categories[r.category] = (categories[r.category] || 0) + 1;
  });
  console.log('\nCategories in JSON:');
  Object.entries(categories).sort((a,b) => b[1] - a[1]).slice(0, 15).forEach(([cat, count]) => {
    console.log(`  ${cat}: ${count}`);
  });
}

const corundumCsvPath = path.join(dataDir, 'corundum_observations.csv');
if (fs.existsSync(corundumCsvPath)) {
  const lines = fs.readFileSync(corundumCsvPath, 'utf8').trim().split('\n');
  console.log('\nTotal lines in corundum_observations.csv (including header):', lines.length);
  console.log('Header:', lines[0]);
  console.log('Row 1:', lines[1]);
}

const excludedCsvPath = path.join(dataDir, 'excluded_products.csv');
if (fs.existsSync(excludedCsvPath)) {
  const lines = fs.readFileSync(excludedCsvPath, 'utf8').trim().split('\n');
  console.log('\nTotal lines in excluded_products.csv (including header):', lines.length);
  lines.forEach(l => console.log('  ', l));
}
