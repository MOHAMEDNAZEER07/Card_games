# Frontend Start Script
# Run this script from the frontend directory

Write-Host "⚡ Starting DragonBall Battle Game Frontend..." -ForegroundColor Cyan

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing npm packages..." -ForegroundColor Yellow
    npm install
}

# Start the development server
Write-Host "Starting Next.js development server on http://localhost:3000" -ForegroundColor Green
npm run dev
