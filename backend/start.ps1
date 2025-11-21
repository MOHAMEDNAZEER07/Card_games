# Backend Start Script
# Run this script from the backend directory

Write-Host "🐉 Starting DragonBall Battle Game Backend..." -ForegroundColor Cyan

# Check if virtual environment exists
if (-not (Test-Path ".venv")) {
    Write-Host "Creating virtual environment..." -ForegroundColor Yellow
    python -m venv .venv
}

# Activate virtual environment
Write-Host "Activating virtual environment..." -ForegroundColor Yellow
& .venv\Scripts\Activate.ps1

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Yellow
pip install -r requirements.txt

# Start the server
Write-Host "Starting FastAPI server on http://localhost:8000" -ForegroundColor Green
python -m uvicorn main:socket_app --reload --port 8000 --host 0.0.0.0
