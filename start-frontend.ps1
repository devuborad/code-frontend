# Start Frontend Server
# This script bypasses execution policy for this session only

Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process -Force
cd frontend
npm.cmd start

