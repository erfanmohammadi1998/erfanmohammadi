param([ValidateSet('dev','build','preview','typecheck','check','browser')][string]$Task='dev')
$ErrorActionPreference='Stop'
$projectRoot=Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $projectRoot
$portableNode=Join-Path $projectRoot '.tools/node/package/bin/node.exe'
$portableNpm=Join-Path $projectRoot '.tools/npm/package/bin/npm-cli.js'
if ((Test-Path -LiteralPath $portableNode) -and (Test-Path -LiteralPath $portableNpm)) {
  $env:PATH=(Split-Path -Parent $portableNode)+';'+(Split-Path -Parent $portableNpm)+';'+$env:PATH
  if ($Task -eq 'check') {
    & $portableNode node_modules/typescript/bin/tsc --noEmit
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    & $portableNode $portableNpm run build
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    & $portableNode scripts/check.mjs
  } elseif ($Task -eq 'browser') { & $portableNode scripts/browser-check.mjs }
  else { & $portableNode $portableNpm run $Task }
} else {
  if ($Task -eq 'browser') { & node scripts/browser-check.mjs }
  else { & npm run $Task }
}
exit $LASTEXITCODE
