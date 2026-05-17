# TechRod Heroku Deployment Script (PowerShell)
# Run this script to deploy to Heroku

Write-Host "🚀 TechRod Marketplace - Heroku Deployment Script" -ForegroundColor Green
Write-Host "=================================================" -ForegroundColor Green

# Check prerequisites
Write-Host ""
Write-Host "📋 Checking prerequisites..." -ForegroundColor Cyan

$herokuExists = $null -ne (Get-Command heroku -ErrorAction SilentlyContinue)
if (-not $herokuExists) {
    Write-Host "❌ Heroku CLI not found. Install from: https://devcenter.heroku.com/articles/heroku-cli" -ForegroundColor Red
    exit 1
}

$gitExists = $null -ne (Get-Command git -ErrorAction SilentlyContinue)
if (-not $gitExists) {
    Write-Host "❌ Git not found. Please install Git." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Prerequisites OK" -ForegroundColor Green

# Get user input
Write-Host ""
Write-Host "📝 Deployment Configuration" -ForegroundColor Cyan
$backendApp = Read-Host "Enter backend app name (e.g., techrod-backend)"
$frontendApp = Read-Host "Enter frontend app name (e.g., techrod-frontend)"
$databaseUrl = Read-Host "Enter your PostgreSQL database URL"
$jwtSecret = Read-Host "Enter JWT secret (or press Enter for auto-generated)"

if ([string]::IsNullOrEmpty($jwtSecret)) {
    $jwtSecret = ([Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((New-Guid).ToString()))).Substring(0, 32)
}

# Initialize Git if needed
$gitExists = Test-Path ".git"
if (-not $gitExists) {
    Write-Host ""
    Write-Host "🔧 Initializing Git repository..." -ForegroundColor Cyan
    git init
    git add .
    git commit -m "Initial commit: TechRod marketplace"
}

# Create backend app
Write-Host ""
Write-Host "🌐 Creating backend app on Heroku..." -ForegroundColor Cyan
$backendExists = heroku apps:info $backendApp 2>&1 | Select-String "not-found" -Quiet
if ($backendExists) {
    heroku create $backendApp --buildpack heroku/nodejs
} else {
    Write-Host "✅ Backend app already exists" -ForegroundColor Green
}

# Create frontend app
Write-Host ""
Write-Host "🌐 Creating frontend app on Heroku..." -ForegroundColor Cyan
$frontendExists = heroku apps:info $frontendApp 2>&1 | Select-String "not-found" -Quiet
if ($frontendExists) {
    heroku create $frontendApp --buildpack heroku/nodejs
} else {
    Write-Host "✅ Frontend app already exists" -ForegroundColor Green
}

# Configure backend environment variables
Write-Host ""
Write-Host "⚙️  Configuring backend environment variables..." -ForegroundColor Cyan

$frontendUrl = "https://$frontendApp.herokuapp.com"
heroku config:set `
  NODE_ENV=production `
  "DATABASE_URL=$databaseUrl" `
  "JWT_SECRET=$jwtSecret" `
  BINANCE_UID=1243530962 `
  "FRONTEND_URL=$frontendUrl" `
  "CORS_ORIGIN=$frontendUrl" `
  --app $backendApp

Write-Host "✅ Backend configuration complete" -ForegroundColor Green

# Configure frontend environment variables
Write-Host ""
Write-Host "⚙️  Configuring frontend environment variables..." -ForegroundColor Cyan

$backendUrl = "https://$backendApp.herokuapp.com/api/v1"
"NEXT_PUBLIC_API_URL=$backendUrl" | Out-File -FilePath "frontend\.env.local" -Encoding UTF8

Write-Host "✅ Frontend configuration complete" -ForegroundColor Green

# Deploy backend
Write-Host ""
Write-Host "📤 Deploying backend..." -ForegroundColor Cyan
git remote add heroku-backend "https://git.heroku.com/$backendApp.git" -ErrorAction SilentlyContinue
git push heroku-backend HEAD:main -ErrorAction SilentlyContinue
if ($LASTEXITCODE -ne 0) {
    git push heroku-backend main
}

# Deploy frontend
Write-Host ""
Write-Host "📤 Deploying frontend..." -ForegroundColor Cyan
git remote add heroku-frontend "https://git.heroku.com/$frontendApp.git" -ErrorAction SilentlyContinue
git push heroku-frontend HEAD:main -ErrorAction SilentlyContinue
if ($LASTEXITCODE -ne 0) {
    git push heroku-frontend main
}

# Summary
Write-Host ""
Write-Host "✅ Deployment complete!" -ForegroundColor Green
Write-Host ""
Write-Host "🎉 Your apps are live:" -ForegroundColor Cyan
Write-Host "   Backend:  https://$backendApp.herokuapp.com/api/v1/health"
Write-Host "   Frontend: https://$frontendApp.herokuapp.com"
Write-Host ""
Write-Host "📊 View logs:" -ForegroundColor Cyan
Write-Host "   Backend:  heroku logs --tail --app $backendApp"
Write-Host "   Frontend: heroku logs --tail --app $frontendApp"
Write-Host ""
Write-Host "🔐 IMPORTANT: Change default admin credentials immediately!" -ForegroundColor Yellow
Write-Host "   Default: Username 'Techrod' / Password 'James2002'" -ForegroundColor Yellow
Write-Host ""
Write-Host "📚 Next steps:" -ForegroundColor Cyan
Write-Host "   1. Test the frontend at https://$frontendApp.herokuapp.com"
Write-Host "   2. Go to /admin to access the admin panel"
Write-Host "   3. Change admin password immediately"
Write-Host "   4. Setup custom domain (optional)"
Write-Host "   5. Configure email service and payment gateways"
Write-Host ""
Write-Host "For detailed instructions, see DEPLOYMENT_STEPS.md" -ForegroundColor Cyan
