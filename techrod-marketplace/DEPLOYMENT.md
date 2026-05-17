# Deployment Guide

## Prerequisites

- PostgreSQL database
- Node.js 16+ runtime
- Redis instance
- SSL certificate
- Email service (Gmail SMTP or SendGrid)
- Payment gateway accounts (Binance, Stripe, etc.)

## Environment Setup

### Database Setup (PostgreSQL)

1. **Create Database**
   ```bash
   createdb techrod_db
   ```

2. **Run Schema**
   ```bash
   psql techrod_db -f backend/database.sql
   ```

3. **Verify Tables**
   ```bash
   psql techrod_db -c "\dt"
   ```

### Backend Environment

Create `.env` file in backend directory:
```env
NODE_ENV=production
PORT=5000

# Database
DB_HOST=your-db-host.com
DB_PORT=5432
DB_NAME=techrod_db
DB_USER=postgres
DB_PASSWORD=secure_password

# Redis
REDIS_HOST=your-redis-host.com
REDIS_PORT=6379

# JWT
JWT_SECRET=your-very-long-secure-secret-key
JWT_EXPIRY=7d

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=app-specific-password

# Payment
BINANCE_UID=1243530962
STRIPE_SECRET_KEY=sk_live_xxx

# Admin
ADMIN_PASSWORD=change-this-immediately
```

### Frontend Environment

Create `.env.local` in frontend directory:
```env
NEXT_PUBLIC_API_URL=https://api.techrod.com/api/v1
```

## Deployment Steps

### Backend Deployment (Heroku Example)

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create App**
   ```bash
   heroku create techrod-api
   ```

4. **Add PostgreSQL Add-on**
   ```bash
   heroku addons:create heroku-postgresql:standard-0 -a techrod-api
   ```

5. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production -a techrod-api
   heroku config:set JWT_SECRET="your-secret" -a techrod-api
   # Set other variables...
   ```

6. **Deploy**
   ```bash
   git push heroku main
   ```

7. **Run Migrations**
   ```bash
   heroku run node backend/dist/index.js -a techrod-api
   ```

### Frontend Deployment (Vercel)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Deploy to Vercel"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import GitHub repository
   - Set build command: `npm run build:frontend`
   - Set output: `frontend/.next`

3. **Set Environment Variables**
   - Add `NEXT_PUBLIC_API_URL` in Vercel dashboard

4. **Deploy**
   - Vercel auto-deploys on push

### Docker Deployment

1. **Create Dockerfile (Backend)**
   ```dockerfile
   FROM node:16
   WORKDIR /app
   COPY backend .
   RUN npm install
   RUN npm run build
   EXPOSE 5000
   CMD ["npm", "start"]
   ```

2. **Build and Run**
   ```bash
   docker build -t techrod-api .
   docker run -p 5000:5000 techrod-api
   ```

## SSL/HTTPS Setup

### Let's Encrypt (Free)

1. **Install Certbot**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   ```

2. **Generate Certificate**
   ```bash
   sudo certbot certonly --nginx -d yourdomain.com
   ```

3. **Configure Nginx**
   ```nginx
   server {
       listen 443 ssl;
       server_name yourdomain.com;
       
       ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
       
       location / {
           proxy_pass http://localhost:5000;
       }
   }
   ```

4. **Auto Renewal**
   ```bash
   sudo certbot renew --dry-run
   ```

## Database Backups

### Automated Backups (PostgreSQL)

```bash
# Daily backup script
#!/bin/bash
BACKUP_DIR="/backups/postgresql"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
pg_dump techrod_db | gzip > "$BACKUP_DIR/backup_$TIMESTAMP.sql.gz"

# Keep only last 7 days
find $BACKUP_DIR -type f -mtime +7 -delete
```

### Schedule with Cron
```bash
# Backup daily at 2 AM
0 2 * * * /path/to/backup-script.sh
```

## Monitoring

### Application Monitoring

1. **PM2 (Process Manager)**
   ```bash
   npm install -g pm2
   pm2 start "npm start" --name "techrod-api"
   pm2 startup
   pm2 save
   ```

2. **Logging**
   ```bash
   pm2 logs techrod-api
   pm2 monit
   ```

### Health Checks

```bash
# Check backend health
curl https://api.techrod.com/health

# Check frontend
curl https://techrod.com
```

### Performance Monitoring

- Set up New Relic or Datadog
- Monitor API response times
- Track database query performance
- Monitor server resources (CPU, Memory)

## Security Checklist

- [ ] Change default admin credentials
- [ ] Enable 2FA for admin panel
- [ ] Set up SSL certificates
- [ ] Configure firewall rules
- [ ] Enable rate limiting
- [ ] Set up IP whitelisting for admin panel
- [ ] Enable database backups
- [ ] Configure email notifications
- [ ] Set strong JWT secret
- [ ] Enable CORS for allowed domains only
- [ ] Set up WAF (Web Application Firewall)
- [ ] Regular security audits

## Maintenance

### Database Maintenance

```bash
# Analyze tables
ANALYZE;

# Vacuum (cleanup)
VACUUM ANALYZE;

# Check for unused indexes
SELECT * FROM pg_stat_user_indexes WHERE idx_scan = 0;
```

### Log Rotation

```bash
# nginx logs
/var/log/nginx/*.log {
    daily
    rotate 14
    compress
    delaycompress
    notifempty
}
```

## Troubleshooting

### Database Connection Issues
```bash
# Test connection
psql -h hostname -U username -d database_name

# Check connection limits
SELECT * FROM pg_stat_activity;
```

### API Not Responding
```bash
# Check backend process
ps aux | grep node

# Check port usage
lsof -i :5000

# Check logs
tail -f /var/log/app.log
```

### Frontend Issues
```bash
# Check build
npm run build:frontend

# Clear cache
rm -rf .next

# Rebuild
npm run build:frontend
```

## Scaling

### Horizontal Scaling

1. **Load Balancer**
   - Use Nginx or HAProxy
   - Configure round-robin
   - Set up health checks

2. **Database Replication**
   - Set up read replicas
   - Configure connection pooling

3. **Caching**
   - Use Redis for session management
   - Cache frequently accessed data

## Disaster Recovery

### Backup and Restore

```bash
# Backup
pg_dump techrod_db > backup.sql

# Restore
psql techrod_db < backup.sql
```

### Failover Procedure

1. Verify backup integrity
2. Restore to new database
3. Update connection strings
4. Test all endpoints
5. Notify users if needed

---

**For additional support, contact:** jameskalokoh0@gmail.com
