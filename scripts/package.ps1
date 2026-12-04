$root = "C:\Users\DELL\Documents\GitHub\open4cs"
$zipPath = "$root\open4cs-deliverable-source.zip"
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

$tempDir = "$root\temp_package"
if (Test-Path $tempDir) { Remove-Item $tempDir -Recurse -Force }
New-Item -ItemType Directory -Path $tempDir | Out-Null

robocopy $root $tempDir /E /XD node_modules .next .git backups temp_package /XF *.zip *.log *.tsbuildinfo *>&1 | Out-Null

Compress-Archive -Path "$tempDir\*" -DestinationPath $zipPath -CompressionLevel Optimal
Remove-Item $tempDir -Recurse -Force

Write-Host "Created $zipPath successfully"
$file = Get-Item $zipPath
Write-Host "File size: $([math]::Round($file.Length / 1MB, 2)) MB"
