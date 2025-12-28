# Complete Fix and Start Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Code Vimarsh - Diagnostic & Start" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$projectRoot = "C:\Users\PC\Desktop\codevimrash"
Set-Location $projectRoot

# Step 1: Check Node.js
Write-Host "[1/5] Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = & "C:\Program Files\nodejs\node.exe" --version
    $npmVersion = & "C:\Program Files\nodejs\npm.cmd" --version
    Write-Host "  ✓ Node.js: $nodeVersion" -ForegroundColor Green
    Write-Host "  ✓ npm: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "  ✗ Node.js not found!" -ForegroundColor Red
    exit 1
}

# Step 2: Check Backend
Write-Host "[2/5] Checking Backend..." -ForegroundColor Yellow
$backendOk = $true

if (-not (Test-Path "backend\package.json")) {
    Write-Host "  ✗ backend\package.json not found!" -ForegroundColor Red
    $backendOk = $false
} else {
    Write-Host "  ✓ package.json exists" -ForegroundColor Green
}

if (-not (Test-Path "backend\.env")) {
    Write-Host "  ⚠  .env file not found! Creating default..." -ForegroundColor Yellow
    @"
PORT=5000
JWT_SECRET=codevimrash_super_secret_jwt_key_change_in_production_2024
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=codevimrash_db
"@ | Out-File -FilePath "backend\.env" -Encoding utf8
    Write-Host "  ✓ Created .env file (update DB_PASSWORD!)" -ForegroundColor Green
} else {
    Write-Host "  ✓ .env file exists" -ForegroundColor Green
}

if (-not (Test-Path "backend\node_modules")) {
    Write-Host "  ⚠  Dependencies not installed! Installing..." -ForegroundColor Yellow
    Set-Location backend
    & "C:\Program Files\nodejs\npm.cmd" install
    Set-Location ..
    Write-Host "  ✓ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "  ✓ Dependencies installed" -ForegroundColor Green
}

# Step 3: Check Frontend
Write-Host "[3/5] Checking Frontend..." -ForegroundColor Yellow
if (-not (Test-Path "frontend\package.json")) {
    Write-Host "  ✗ frontend\package.json not found!" -ForegroundColor Red
} else {
    Write-Host "  ✓ package.json exists" -ForegroundColor Green
}

if (-not (Test-Path "frontend\node_modules")) {
    Write-Host "  ⚠  Dependencies not installed! Installing..." -ForegroundColor Yellow
    Set-Location frontend
    & "C:\Program Files\nodejs\npm.cmd" install
    Set-Location ..
    Write-Host "  ✓ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "  ✓ Dependencies installed" -ForegroundColor Green
}

# Step 4: Check Ports
Write-Host "[4/5] Checking Ports..." -ForegroundColor Yellow
$port5000 = netstat -ano | Select-String ":5000" | Select-Object -First 1
$port3000 = netstat -ano | Select-String ":3000" | Select-Object -First 1

if ($port5000) {
    Write-Host "  ⚠  Port 5000 is in use" -ForegroundColor Yellow
} else {
    Write-Host "  ✓ Port 5000 is available" -ForegroundColor Green
}

if ($port3000) {
    Write-Host "  ⚠  Port 3000 is in use" -ForegroundColor Yellow
} else {
    Write-Host "  ✓ Port 3000 is available" -ForegroundColor Green
}

# Step 5: Start Servers
Write-Host "[5/5] Starting Servers..." -ForegroundColor Yellow
Write-Host ""

Write-Host "Starting Backend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectRoot\backend'; Write-Host '=== BACKEND SERVER ===' -ForegroundColor Cyan; Write-Host 'Starting on http://localhost:5000' -ForegroundColor Yellow; Write-Host ''; & 'C:\Program Files\nodejs\npm.cmd' run dev"

Start-Sleep -Seconds 3

Write-Host "Starting Frontend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$projectRoot\frontend'; Write-Host '=== FRONTEND SERVER ===' -ForegroundColor Cyan; Write-Host 'Starting on http://localhost:3000' -ForegroundColor Yellow; Write-Host 'Compiling... (this may take 30-60 seconds)' -ForegroundColor Yellow; Write-Host ''; & 'C:\Program Files\nodejs\npm.cmd' start"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Servers Starting!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Two PowerShell windows will open:" -ForegroundColor White
Write-Host "  1. Backend:  http://localhost:5000" -ForegroundColor Yellow
Write-Host "  2. Frontend: http://localhost:3000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Wait 30-60 seconds for frontend to compile," -ForegroundColor Cyan
Write-Host "then open: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "If you see errors, check the server windows!" -ForegroundColor Gray
Write-Host ""

