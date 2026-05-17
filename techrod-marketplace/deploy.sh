#!/bin/bash

# TechRod Heroku Deployment Script
# This script automates the deployment process to Heroku

echo "🚀 TechRod Marketplace - Heroku Deployment Script"
echo "=================================================="

# Check prerequisites
echo ""
echo "📋 Checking prerequisites..."

if ! command -v heroku &> /dev/null; then
    echo "❌ Heroku CLI not found. Install from: https://devcenter.heroku.com/articles/heroku-cli"
    exit 1
fi

if ! command -v git &> /dev/null; then
    echo "❌ Git not found. Please install Git."
    exit 1
fi

echo "✅ Prerequisites OK"

# Get user input
echo ""
echo "📝 Deployment Configuration"
read -p "Enter backend app name (e.g., techrod-backend): " BACKEND_APP
read -p "Enter frontend app name (e.g., techrod-frontend): " FRONTEND_APP
read -p "Enter your PostgreSQL database URL: " DATABASE_URL

# Initialize Git if needed
if [ ! -d ".git" ]; then
    echo ""
    echo "🔧 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: TechRod marketplace"
fi

# Create backend app
echo ""
echo "🌐 Creating backend app on Heroku..."
if heroku apps:info "$BACKEND_APP" 2>/dev/null; then
    echo "✅ Backend app already exists"
else
    heroku create "$BACKEND_APP" --buildpack heroku/nodejs
fi

# Create frontend app
echo ""
echo "🌐 Creating frontend app on Heroku..."
if heroku apps:info "$FRONTEND_APP" 2>/dev/null; then
    echo "✅ Frontend app already exists"
else
    heroku create "$FRONTEND_APP" --buildpack heroku/nodejs
fi

# Configure backend environment variables
echo ""
echo "⚙️  Configuring backend environment variables..."

heroku config:set \
  NODE_ENV=production \
  DATABASE_URL="$DATABASE_URL" \
  JWT_SECRET="$(openssl rand -base64 32)" \
  BINANCE_UID=1243530962 \
  FRONTEND_URL="https://$FRONTEND_APP.herokuapp.com" \
  CORS_ORIGIN="https://$FRONTEND_APP.herokuapp.com" \
  --app "$BACKEND_APP"

echo "✅ Backend configuration complete"

# Configure frontend environment variables
echo ""
echo "⚙️  Configuring frontend environment variables..."

BACKEND_URL="https://$BACKEND_APP.herokuapp.com/api/v1"
echo "NEXT_PUBLIC_API_URL=$BACKEND_URL" > frontend/.env.local

echo "✅ Frontend configuration complete"

# Deploy backend
echo ""
echo "📤 Deploying backend..."
git remote add heroku-backend "https://git.heroku.com/$BACKEND_APP.git" 2>/dev/null || true
git push heroku-backend HEAD:main || git push heroku-backend main

# Deploy frontend
echo ""
echo "📤 Deploying frontend..."
git remote add heroku-frontend "https://git.heroku.com/$FRONTEND_APP.git" 2>/dev/null || true
git push heroku-frontend HEAD:main || git push heroku-frontend main

# Open apps
echo ""
echo "✅ Deployment complete!"
echo ""
echo "🎉 Your apps are live:"
echo "   Backend:  https://$BACKEND_APP.herokuapp.com/api/v1/health"
echo "   Frontend: https://$FRONTEND_APP.herokuapp.com"
echo ""
echo "📊 View logs:"
echo "   Backend:  heroku logs --tail --app $BACKEND_APP"
echo "   Frontend: heroku logs --tail --app $FRONTEND_APP"
echo ""
echo "🔐 IMPORTANT: Change default admin credentials immediately!"
echo "   Default: Username 'Techrod' / Password 'James2002'"
