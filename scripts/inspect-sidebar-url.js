const fs = require('fs');

async function main() {
  const res = await fetch('https://github.com/piyumikajayasiri/open4cs');
  const html = await res.text();
  const frags = html.match(/<include-fragment[^>]*>/g) || [];
  console.log('Include fragments:', frags);

  // Search for any mention of cursor or 5 contributors
  const lines = html.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('Contributors') || lines[i].includes('contributors')) {
      console.log(`Line ${i}:`, lines[i].trim());
    }
  }
}

main().catch(console.error);
