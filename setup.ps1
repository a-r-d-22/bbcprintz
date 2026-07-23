# PrintPress WordPress + WooCommerce — one-command setup for Windows.
#
# Usage (from this folder):
#   powershell -ExecutionPolicy Bypass -File .\setup.ps1
#
# Requires Docker Desktop to be installed and running.

$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot

Write-Host "==> Checking Docker..." -ForegroundColor Cyan
try {
	docker version | Out-Null
} catch {
	Write-Host "Docker is not available. Please install Docker Desktop and make sure it is running." -ForegroundColor Red
	Write-Host "Download: https://www.docker.com/products/docker-desktop/"
	exit 1
}

if (-not (Test-Path -LiteralPath ".env")) {
	Write-Host "==> Creating .env from .env.example" -ForegroundColor Cyan
	Copy-Item ".env.example" ".env"
}

Write-Host "==> Starting database and WordPress..." -ForegroundColor Cyan
docker compose up -d db wordpress

Write-Host "==> Waiting for WordPress to respond..." -ForegroundColor Cyan
$port = (Select-String -Path ".env" -Pattern "^WP_PORT=(.*)$").Matches.Groups[1].Value
if (-not $port) { $port = "8080" }
$ready = $false
for ($i = 0; $i -lt 60; $i++) {
	try {
		$r = Invoke-WebRequest -Uri "http://localhost:$port" -UseBasicParsing -TimeoutSec 3
		$ready = $true
		break
	} catch {
		Start-Sleep -Seconds 2
	}
}
if (-not $ready) {
	Write-Host "WordPress did not respond yet, continuing anyway (setup waits internally)..." -ForegroundColor Yellow
}

Write-Host "==> Provisioning store (WooCommerce, products, delivery, gateway)..." -ForegroundColor Cyan
docker compose --profile tools run --rm --entrypoint sh wpcli /scripts/setup.sh

Write-Host ""
Write-Host "Done! Open your store:" -ForegroundColor Green
Write-Host "  Store : http://localhost:$port"
Write-Host "  Shop  : http://localhost:$port/shop"
Write-Host "  Admin : http://localhost:$port/wp-admin"
Write-Host ""
Write-Host "To stop:  docker compose down"
Write-Host "To reset: docker compose down -v   (deletes all data)"
