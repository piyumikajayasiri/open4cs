const fs = require('fs');
const content = fs.readFileSync('scripts/kaif-all-comments.txt', 'utf8');
const blocks = content.split('----------------------------------------------------');
blocks.forEach((b, i) => {
  const trimmed = b.trim();
  if (trimmed) {
    console.log(`\n================== COMMENT #${i + 1} ==================`);
    console.log(trimmed);
  }
});
