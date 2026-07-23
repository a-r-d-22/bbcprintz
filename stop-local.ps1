# Stops the PrintPress local stack (PHP server + MariaDB).
#   powershell -ExecutionPolicy Bypass -File .\stop-local.ps1

Write-Host "Stopping PrintPress local stack..." -ForegroundColor Cyan

# Stop the PHP built-in server (php.exe serving on 8080).
Get-CimInstance Win32_Process -Filter "Name = 'php.exe'" |
	Where-Object { $_.CommandLine -match "-S localhost:8080" } |
	ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }

# Stop MariaDB (our portable instance on port 3307).
Get-CimInstance Win32_Process -Filter "Name = 'mariadbd.exe'" |
	Where-Object { $_.CommandLine -match "port=3307" } |
	ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }

Write-Host "Stopped." -ForegroundColor Green
