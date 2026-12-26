$ErrorActionPreference = 'Stop'
$node = (Get-Command node -ErrorAction Stop).Source
$exportScript = Join-Path $PSScriptRoot '../backend/scripts/export-quotes.mjs'
& $node $exportScript
exit $LASTEXITCODE
