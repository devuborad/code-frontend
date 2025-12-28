# Restart Backend Server
Write-Host "Stopping server on port 5000..." -ForegroundColor Yellow

$port = 5000
$connections = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue

if ($connections) {
    $pids = $connections | Select-Object -ExpandProperty OwningProcess -Unique
    foreach ($pid in $pids) {
        try {
            $process = Get-Process -Id $pid -ErrorAction Stop
            Write-Host "  Stopping process: $($process.ProcessName) (PID: $pid)" -ForegroundColor Gray
            Stop-Process -Id $pid -Force
            Write-Host "  ✓ Stopped" -ForegroundColor Green
        } catch {
            Write-Host "  Could not stop process $pid" -ForegroundColor Red
        }
    }
    Write-Host ""
} else {
    Write-Host "  No process found on port 5000" -ForegroundColor Gray
    Write-Host ""
}

Write-Host "Waiting 2 seconds..." -ForegroundColor Gray
Start-Sleep -Seconds 2

Write-Host "Starting backend server..." -ForegroundColor Cyan
Write-Host ""

Set-Location backend
& "C:\Program Files\nodejs\npm.cmd" run dev







