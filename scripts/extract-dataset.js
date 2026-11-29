const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

let zipPath = 'D:\\Downloads\\Open4Cs_Market_Data_1908_Records.zip';
if (!fs.existsSync(zipPath)) {
  zipPath = 'C:\\Users\\DELL\\.gemini\\antigravity\\brain\\cbddecf0-aaae-4926-9139-93a3e4a0c8f3\\.user_uploaded\\media_1795789417723_bbedef58.zip';
}

console.log('Found zip at:', zipPath, 'Size:', fs.statSync(zipPath).size);

const destDir = path.join(process.cwd(), 'data', 'market-data-1908');
if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

console.log('Extracting to:', destDir);
// Use tar or powershell
try {
  execSync(`tar -xf "${zipPath}" -C "${destDir}"`, { stdio: 'inherit' });
} catch (e) {
  console.log('tar failed, falling back to powershell Expand-Archive');
  execSync(`powershell -NoProfile -Command "Expand-Archive -LiteralPath '${zipPath}' -DestinationPath '${destDir}' -Force"`, { stdio: 'inherit' });
}

console.log('Extraction complete! Files:');
function listFiles(dir) {
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      listFiles(full);
    } else {
      console.log(path.relative(destDir, full), stat.size, 'bytes');
    }
  }
}
listFiles(destDir);
