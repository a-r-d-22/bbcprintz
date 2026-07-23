# Starts the PrintPress local stack (portable MariaDB + PHP built-in server).
# No admin, no Docker. Run from the printpress-wp folder:
#   powershell -ExecutionPolicy Bypass -File .\run-local.ps1
#
# Open http://localhost:8080  (admin: http://localhost:8080/wp-admin  admin / admin12345)
# Press Ctrl+C in this window to stop the web server. MariaDB keeps running;
# use stop-local.ps1 to stop everything.

$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot

$base   = Join-Path $PSScriptRoot ".localstack"
$php    = Join-Path $base "php\php.exe"
$ini    = Join-Path $base "php\php.ini"
$site   = Join-Path $PSScriptRoot "site"
$mariad = Join-Path $base "mariadb-extract\mariadb-11.4.9-winx64\bin\mariadbd.exe"
$data   = Join-Path $base "data"
$tmp    = "C:\pptmp"

if (-not (Test-Path $tmp)) { New-Item -ItemType Directory -Force -Path $tmp | Out-Null }

# Start MariaDB if port 3307 is not already listening.
$dbUp = Test-NetConnection -ComputerName 127.0.0.1 -Port 3307 -WarningAction SilentlyContinue -InformationLevel Quiet
if (-not $dbUp) {
	Write-Host "Starting MariaDB on port 3307..." -ForegroundColor Cyan
	Start-Process -FilePath $mariad `
		-ArgumentList "--no-defaults", "--datadir=$data", "--port=3307", "--bind-address=127.0.0.1" `
		-WindowStyle Hidden
	Start-Sleep -Seconds 5
} else {
	Write-Host "MariaDB already running." -ForegroundColor DarkGray
}

Write-Host ""
Write-Host "PrintPress is starting at http://localhost:8080" -ForegroundColor Green
Write-Host "  Shop  : http://localhost:8080/shop"
Write-Host "  Admin : http://localhost:8080/wp-admin  (admin / admin12345)"
Write-Host "  Stop  : press Ctrl+C, then optionally run .\stop-local.ps1"
Write-Host ""

# Run the web server in the foreground (Ctrl+C stops it).
& $php -c $ini -d sys_temp_dir="$tmp" -S localhost:8080 -t "$site" (Join-Path $site "router.php")
