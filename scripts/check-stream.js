const fs = require('fs');

async function main() {
  const res = await fetch('https://github.com/piyumikajayasiri/open4cs');
  const html = await res.text();
  fs.writeFileSync('scripts/page.html', html);
  
  // Find all $RC or $RS or similar react streaming replacement blocks
  const rcMatches = [...html.matchAll(/\$RC\("([^"]+)",\s*"([^"]+)"\)/g)];
  console.log('RC matches count:', rcMatches.length);

  // Look for any mention of cursoragent or 5 in contributor contexts
  const cursorIdx = html.indexOf('cursoragent');
  console.log('cursoragent index:', cursorIdx);
  
  const copilotIdx = html.indexOf('copilot');
  console.log('copilot index:', copilotIdx);

  // Check all matches of "Contributors"
  let pos = 0;
  while ((pos = html.indexOf('Contributors', pos)) !== -1) {
    console.log('--- Contributors found at', pos, '---');
    console.log(html.slice(pos - 100, pos + 500));
    pos += 12;
  }
}

main().catch(console.error);
