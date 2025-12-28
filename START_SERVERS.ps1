# Code Vimarsh - Start Both Servers with Clear Output
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Code Vimarsh - Starting Servers" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$projectRoot = "C:\Users\PC\Desktop\codevimrash"

# Check Node.js
Write-Host "[1/4] Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = & "C:\Program Files\nodejs\node.exe" --version
    $npmVersion = & "C:\Program Files\nodejs\npm.cmd" --version
    Write-Host "  ✓ Node.js: $nodeVersion" -ForegroundColor Green
    Write-Host "  ✓ npm: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "  ✗ Node.js not found!" -ForegroundColor Red
    exit 1
}

# Check Backend
Write-Host "[2/4] Checking Backend..." -ForegroundColor Yellow
Set-Location "$projectRoot\backend"

if (-not (Test-Path "node_modules")) {
    Write-Host "  ⚠  Installing backend dependencies..." -ForegroundColor Yellow
    & "C:\Program Files\nodejs\npm.cmd" install
}

if (-not (Test-Path ".env")) {
    Write-Host "  ⚠  .env file not found!" -ForegroundColor Yellow
}

Write-Host "  ✓ Backend ready" -ForegroundColor Green

# Check Frontend
Write-Host "[3/4] Checking Frontend..." -ForegroundColor Yellow
Set-Location "$projectRoot\frontend"

if (-not (Test-Path "node_modules")) {
    Write-Host "  ⚠  Installing frontend dependencies..." -ForegroundColor Yellow
    & "C:\Program Files\nodejs\npm.cmd" install
}

Write-Host "  ✓ Frontend ready" -ForegroundColor Green

# Start Servers
Write-Host "[4/4] Starting Servers..." -ForegroundColor Yellow
Write-Host ""

Write-Host "Starting Backend Server..." -ForegroundColor Green
Write-Host "  → http://localhost:5000" -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectRoot\backend'; Write-Host '=== BACKEND SERVER ===' -ForegroundColor Cyan; Write-Host 'Starting on http://localhost:5000' -ForegroundColor Yellow; Write-Host 'Check this window for errors!' -ForegroundColor Gray; Write-Host ''; & 'C:\Program Files\nodejs\npm.cmd' run dev"

Start-Sleep -Seconds 3

Write-Host "Starting Frontend Server..." -ForegroundColor Green
Write-Host "  → http://localhost:3000" -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectRoot\frontend'; Write-Host '=== FRONTEND SERVER ===' -ForegroundColor Cyan; Write-Host 'Starting on http://localhost:3000' -ForegroundColor Yellow; Write-Host 'This may take 30-60 seconds...' -ForegroundColor Gray; Write-Host ''; & 'C:\Program Files\nodejs\npm.cmd' start"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Servers Starting!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Two PowerShell windows opened:" -ForegroundColor White
Write-Host "  1. Backend:  http://localhost:5000" -ForegroundColor Yellow
Write-Host "  2. Frontend: http://localhost:3000" -ForegroundColor Yellow
Write-Host ""
Write-Host "📊 TO SEE OUTPUT:" -ForegroundColor Cyan
Write-Host "  • Check the two PowerShell windows that opened" -ForegroundColor White
Write-Host "  • Backend window shows: Server logs and errors" -ForegroundColor White
Write-Host "  • Frontend window shows: Compilation status" -ForegroundColor White
Write-Host ""
Write-Host "🌐 Open browser: http://localhost:3000" -ForegroundColor Green
Write-Host ""

