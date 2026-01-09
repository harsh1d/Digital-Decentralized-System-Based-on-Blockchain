# Setup Script for Windows PowerShell
# Run this script to set up your project

Write-Host "`n🚀 Blockchain Certificate System - Setup Script" -ForegroundColor Cyan
Write-Host "=" * 60 -ForegroundColor Cyan

# Check Node.js installation
Write-Host "`n📦 Checking prerequisites..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed!" -ForegroundColor Red
    Write-Host "   Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check npm installation
try {
    $npmVersion = npm --version
    Write-Host "✅ npm installed: v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm is not installed!" -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host "`n📥 Installing dependencies..." -ForegroundColor Yellow
Write-Host "   This may take a few minutes..." -ForegroundColor Gray
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to install dependencies!" -ForegroundColor Red
    exit 1
}

# Create .env file if it doesn't exist
if (-not (Test-Path ".env")) {
    Write-Host "`n📝 Creating .env file..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✅ .env file created!" -ForegroundColor Green
    Write-Host "   ⚠️  IMPORTANT: Edit .env and add your API keys!" -ForegroundColor Yellow
} else {
    Write-Host "`n✅ .env file already exists" -ForegroundColor Green
}

# Display next steps
Write-Host "`n" + ("=" * 60) -ForegroundColor Cyan
Write-Host "🎉 Setup Complete!" -ForegroundColor Green
Write-Host ("=" * 60) -ForegroundColor Cyan

Write-Host "`n📋 NEXT STEPS:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1️⃣  Edit .env file with your credentials:" -ForegroundColor Yellow
Write-Host "   - Get Pinata API keys from https://pinata.cloud" -ForegroundColor Gray
Write-Host "   - Add your MetaMask private key" -ForegroundColor Gray
Write-Host "   - Get test MATIC from https://faucet.polygon.technology" -ForegroundColor Gray
Write-Host ""
Write-Host "2️⃣  Compile the smart contract:" -ForegroundColor Yellow
Write-Host "   npm run compile" -ForegroundColor White
Write-Host ""
Write-Host "3️⃣  Deploy to Polygon Amoy:" -ForegroundColor Yellow
Write-Host "   npm run deploy" -ForegroundColor White
Write-Host ""
Write-Host "4️⃣  Start the development server:" -ForegroundColor Yellow
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "📖 Need help? Check README.md or QUICKSTART.md" -ForegroundColor Cyan
Write-Host ""
