# Start Both Servers Script
# Run this from the root cards_games directory

Write-Host "🐉 Starting DragonBall Multiplayer Battle Game..." -ForegroundColor Cyan
Write-Host ""

# Start Backend in new window
Write-Host "Starting Backend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; if (Test-Path '.venv') { .venv\Scripts\Activate.ps1 } else { python -m venv .venv; .venv\Scripts\Activate.ps1; pip install -r requirements.txt }; Write-Host 'Backend running at http://localhost:8000' -ForegroundColor Green; python -m uvicorn main:socket_app --reload --port 8000 --host 0.0.0.0"

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start Frontend in new window  
Write-Host "Starting Frontend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; if (-not (Test-Path 'node_modules')) { npm install }; Write-Host 'Frontend running at http://localhost:3000' -ForegroundColor Green; npm run dev"

Write-Host ""
Write-Host "✅ Both servers are starting!" -ForegroundColor Green
Write-Host ""
Write-Host "Backend:  http://localhost:8000" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Open http://localhost:3000 in TWO browser windows to play!" -ForegroundColor Yellow
Write-Host "Press Ctrl+C in each terminal window to stop the servers." -ForegroundColor Gray
