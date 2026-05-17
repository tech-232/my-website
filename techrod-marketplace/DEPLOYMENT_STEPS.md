# TechRod Deployment to Heroku - Complete Walkthrough

## Prerequisites Checklist

Before starting, ensure you have:
- [ ] GitHub account (for version control)
- [ ] Heroku account (free or paid)
- [ ] Node.js 16+ installed
- [ ] Git installed
- [ ] PostgreSQL credentials (database URL)
- [ ] Heroku CLI installed

---

## Step 1: Install Required Tools (Windows)

### 1.1 Install Node.js
1. Go to https://nodejs.org/
2. Download LTS version
3. Run installer
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### 1.2 Install Git
1. Go to https://git-scm.com/download/win
2. Download and run installer
3. Verify installation:
   ```bash
   git --version
   ```

### 1.3 Install Heroku CLI
1. Go to https://devcenter.heroku.com/articles/heroku-cli
2. Download Windows installer
3. Run installer
4. Verify installation:
   ```bash
   heroku --version
   ```

---

## Step 2: Prepare Project for Deployment

### 2.1 Initialize Git Repository
```bash
cd e:\Tech Solutions\techrod-marketplace
git init
git add .
git commit -m "Initial commit: TechRod marketplace platform"
```

### 2.2 Create .gitignore (if not exists)
Already exists in project ✅

### 2.3 Setup Environment Files

**Backend .env:**
```bash
# Backend Environment Variables
NODE_ENV=production
PORT=5000
LOG_LEVEL=info

# Database
DB_HOST=your-postgresql-host
DB_PORT=5432
DB_NAME=techrod_db
DB_USER=your_db_user
DB_PASSWORD=your_db_password

# JWT
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRY=7d

# Email Service
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=jameskalokoh0@gmail.com
SMTP_PASSWORD=your-app-password

# Binance
BINANCE_UID=1243530962
BINANCE_API_KEY=your-binance-api-key
BINANCE_SECRET_KEY=your-binance-secret-key

# Frontend URL
FRONTEND_URL=https://your-app.herokuapp.com
CORS_ORIGIN=https://your-app.herokuapp.com

# Admin Credentials (CHANGE IMMEDIATELY!)
ADMIN_USERNAME=Techrod
ADMIN_PASSWORD=James2002
```

**Frontend .env.local:**
```
NEXT_PUBLIC_API_URL=https://your-backend.herokuapp.com/api/v1
```

---

## Step 3: Create Heroku Apps

### 3.1 Login to Heroku
```bash
heroku login
# Opens browser to authenticate
```

### 3.2 Create Backend App
```bash
heroku create techrod-backend --buildpack heroku/nodejs
# Note the app URL (e.g., https://techrod-backend.herokuapp.com)
```

### 3.3 Create Frontend App
```bash
heroku create techrod-frontend --buildpack heroku/nodejs
# Note the app URL (e.g., https://techrod-frontend.herokuapp.com)
```

---

## Step 4: Configure Backend

### 4.1 Add Environment Variables to Heroku
```bash
heroku config:set NODE_ENV=production --app techrod-backend
heroku config:set DB_HOST=your-database-host --app techrod-backend
heroku config:set DB_PORT=5432 --app techrod-backend
heroku config:set DB_NAME=techrod_db --app techrod-backend
heroku config:set DB_USER=postgres --app techrod-backend
heroku config:set DB_PASSWORD=your-password --app techrod-backend
heroku config:set JWT_SECRET=your-super-secret-jwt-key-change-this --app techrod-backend
heroku config:set SMTP_HOST=smtp.gmail.com --app techrod-backend
heroku config:set SMTP_PORT=587 --app techrod-backend
heroku config:set SMTP_USER=jameskalokoh0@gmail.com --app techrod-backend
heroku config:set SMTP_PASSWORD=your-app-password --app techrod-backend
heroku config:set BINANCE_UID=1243530962 --app techrod-backend
heroku config:set FRONTEND_URL=https://techrod-frontend.herokuapp.com --app techrod-backend
heroku config:set CORS_ORIGIN=https://techrod-frontend.herokuapp.com --app techrod-backend
```

Or use the Heroku Dashboard:
1. Go to https://dashboard.heroku.com/apps/techrod-backend
2. Click "Settings"
3. Click "Reveal Config Vars"
4. Add all variables

### 4.2 Setup Backend Procfile

The Procfile should exist. Verify:
```bash
cat Procfile
# Should output: web: npm start
```

---

## Step 5: Configure Database

### 5.1 Option A: Use External PostgreSQL

If using external database (AWS RDS, Railway, etc.):
1. Create PostgreSQL database
2. Get connection string
3. Set DB_HOST, DB_USER, DB_PASSWORD in Heroku config

### 5.2 Option B: Use Heroku PostgreSQL Add-on

```bash
# Add PostgreSQL to backend app
heroku addons:create heroku-postgresql:hobby-dev --app techrod-backend

# Get database URL
heroku config:get DATABASE_URL --app techrod-backend
```

### 5.3 Initialize Database Schema

```bash
# Connect to your PostgreSQL database
psql "postgresql://user:password@host:port/dbname"

# Run schema
\i backend/database.sql

# Seed data (optional)
SELECT * FROM services LIMIT 1;
```

---

## Step 6: Deploy Backend

### 6.1 Add Remote
```bash
git remote add heroku-backend https://git.heroku.com/techrod-backend.git
```

### 6.2 Deploy
```bash
cd backend
git subtree push --prefix backend heroku-backend main
# Or: git push heroku-backend main (if full repo)
```

### 6.3 Check Logs
```bash
heroku logs --tail --app techrod-backend
```

### 6.4 Verify Backend
```bash
# Test health endpoint
curl https://techrod-backend.herokuapp.com/api/v1/health
```

---

## Step 7: Configure Frontend

### 7.1 Update Environment Variables
```bash
# Update .env.local with backend URL
echo "NEXT_PUBLIC_API_URL=https://techrod-backend.herokuapp.com/api/v1" > frontend/.env.local
```

### 7.2 Create Frontend Procfile
Create `frontend/Procfile`:
```
web: npm start
```

### 7.3 Update Frontend package.json
Ensure scripts include:
```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start -p $PORT",
  "lint": "next lint"
}
```

---

## Step 8: Deploy Frontend

### 8.1 Add Remote
```bash
git remote add heroku-frontend https://git.heroku.com/techrod-frontend.git
```

### 8.2 Deploy
```bash
cd frontend
git subtree push --prefix frontend heroku-frontend main
# Or: git push heroku-frontend main
```

### 8.3 Check Logs
```bash
heroku logs --tail --app techrod-frontend
```

### 8.4 Verify Frontend
```bash
# Open in browser
heroku open --app techrod-frontend
```

---

## Step 9: Post-Deployment Setup

### 9.1 Enable SSL/HTTPS
```bash
# Heroku automatically provides SSL
# Force HTTPS in code (already configured)
```

### 9.2 Setup Custom Domain (Optional)
```bash
# Add domain to Heroku
heroku domains:add www.techrod.com --app techrod-frontend
heroku domains:add api.techrod.com --app techrod-backend

# Update DNS records at domain provider:
# www.techrod.com -> frontend-dns-target
# api.techrod.com -> backend-dns-target
```

### 9.3 Configure Admin Panel

1. Access frontend: https://techrod-frontend.herokuapp.com
2. Go to Admin: /admin
3. Default credentials: `Techrod` / `James2002`
4. **IMMEDIATELY CHANGE THE PASSWORD!**

Steps:
1. Login with default credentials
2. Go to Settings
3. Change admin password
4. Update in Heroku config:
   ```bash
   heroku config:set ADMIN_PASSWORD=new-secure-password --app techrod-backend
   ```

---

## Step 10: Monitoring & Maintenance

### 10.1 Setup Monitoring
```bash
# Monitor logs
heroku logs --tail --app techrod-backend

# Check app status
heroku ps --app techrod-backend

# Monitor performance
heroku metrics --app techrod-backend
```

### 10.2 Automatic Restarts
```bash
# Enable automatic restarts
heroku features:enable preboot --app techrod-backend
```

### 10.3 Scaling (If Needed)
```bash
# Scale dynos (default is 1 free dyno)
heroku ps:scale web=1 --app techrod-backend

# For production, use paid dynos
heroku dyno:resize standard-1x --app techrod-backend
```

---

## Step 11: Testing Deployment

### 11.1 Test Backend Endpoints
```bash
# Health check
curl https://techrod-backend.herokuapp.com/api/v1/health

# Get services
curl https://techrod-backend.herokuapp.com/api/v1/services

# Test auth
curl -X POST https://techrod-backend.herokuapp.com/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123",
    "fullName": "Test User",
    "phoneNumber": "+1234567890"
  }'
```

### 11.2 Test Frontend
1. Go to https://techrod-frontend.herokuapp.com
2. Register new account
3. Login
4. Browse services
5. Create order
6. Check tracking

---

## Troubleshooting

### Backend Won't Start
```bash
# Check logs
heroku logs --tail --app techrod-backend

# Common issues:
# - Database connection: Check DB_HOST, DB_USER, DB_PASSWORD
# - Port: Heroku assigns PORT env variable automatically
# - Dependencies: npm install executed during build
```

### Frontend Shows 502 Error
```bash
# Check frontend logs
heroku logs --tail --app techrod-frontend

# Check build output
heroku builds --app techrod-frontend

# Try rebuild
git push heroku-frontend main
```

### Database Connection Failed
```bash
# Verify connection string
heroku config:get DATABASE_URL --app techrod-backend

# Test connection
psql your-connection-string -c "SELECT 1"

# Run schema again if needed
psql your-connection-string -f backend/database.sql
```

### Admin Login Not Working
```bash
# Check config vars
heroku config --app techrod-backend

# Verify credentials in code
heroku config:get ADMIN_USERNAME --app techrod-backend
heroku config:get ADMIN_PASSWORD --app techrod-backend
```

---

## Production Checklist

Before going live:

- [ ] Database is configured and schema loaded
- [ ] All environment variables set
- [ ] Admin credentials changed
- [ ] SSL/HTTPS enabled
- [ ] Email service configured
- [ ] Binance integration tested
- [ ] Backend API responds
- [ ] Frontend loads
- [ ] Login/Register works
- [ ] Order creation works
- [ ] Payment endpoints working
- [ ] Monitoring enabled
- [ ] Backups configured
- [ ] Error tracking enabled
- [ ] Analytics setup

---

## Quick Commands Reference

```bash
# Heroku basics
heroku login
heroku apps
heroku open --app techrod-frontend

# Configuration
heroku config --app techrod-backend
heroku config:set KEY=value --app techrod-backend
heroku config:unset KEY --app techrod-backend

# Logs
heroku logs --tail --app techrod-backend
heroku logs --num 100 --app techrod-backend

# Scaling
heroku ps --app techrod-backend
heroku ps:scale web=2 --app techrod-backend

# Database
heroku pg:info --app techrod-backend
heroku pg:backups --app techrod-backend

# Deployment
git push heroku-backend main
git push heroku-frontend main

# Cleanup
heroku apps:destroy --app techrod-backend
```

---

## Support

- **Heroku Docs:** https://devcenter.heroku.com/
- **TechRod Docs:** See DEPLOYMENT.md
- **Email:** jameskalokoh0@gmail.com
- **WhatsApp:** +23280661898

---

**Deployment Ready! 🚀**

Follow these steps and your TechRod marketplace will be live!
