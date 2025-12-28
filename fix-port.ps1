# Fix Port 5000 Already in Use
Write-Host "Checking port 5000..." -ForegroundColor Yellow

$port = 5000
$connections = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue

if ($connections) {
    $pids = $connections | Select-Object -ExpandProperty OwningProcess -Unique
    foreach ($pid in $pids) {
        try {
            $process = Get-Process -Id $pid -ErrorAction Stop
            Write-Host "Found process: $($process.ProcessName) (PID: $pid)" -ForegroundColor Yellow
            Stop-Process -Id $pid -Force
            Write-Host "✓ Killed process $pid" -ForegroundColor Green
        } catch {
            Write-Host "Could not kill process $pid" -ForegroundColor Red
        }
    }
    Write-Host ""
    Write-Host "Port 5000 is now free!" -ForegroundColor Green
    Write-Host "You can now start the server:" -ForegroundColor Cyan
    Write-Host "  cd backend" -ForegroundColor White
    Write-Host "  npm.cmd run dev" -ForegroundColor White
} else {
    Write-Host "Port 5000 is already free!" -ForegroundColor Green
}

