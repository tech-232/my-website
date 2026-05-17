# Getting Started Guide

## Quick Start (Development)

### Prerequisites

- Node.js 16+ (https://nodejs.org/)
- PostgreSQL 12+ (https://www.postgresql.org/)
- Git (https://git-scm.com/)
- Postman (optional, for API testing)

### Installation

1. **Clone Repository**
   ```bash
   git clone https://github.com/yourusername/techrod-marketplace.git
   cd techrod-marketplace
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Setup Database**
   ```bash
   # Create database
   createdb techrod_db

   # Run migrations
   psql techrod_db -f backend/database.sql
   ```

4. **Configure Environment**

   **Backend (.env)**
   ```bash
   cd backend
   cp .env.example .env
   # Edit .env with your configuration
   ```

   **Frontend (.env.local)**
   ```bash
   cd ../frontend
   echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1" > .env.local
   ```

5. **Start Development Servers**
   ```bash
   # From root directory
   npm run dev
   ```

   - Backend: http://localhost:5000
   - Frontend: http://localhost:3000

## User Types

### Client
- Browse and order services
- Track orders
- Manage wallet
- Submit support tickets
- View invoice history

### Reseller
- All client features
- API access
- Bulk order management
- Referral program
- Commission dashboard

### Technician
- All client features
- Direct support to users
- Service delivery management
- Performance metrics

## First Steps

### 1. Create an Account

1. Go to http://localhost:3000/register
2. Fill in your details
3. Choose account type (Client/Reseller/Technician)
4. Click "Create Account"

### 2. Add Wallet Funds

1. Go to Dashboard → Wallet
2. Click "Add Funds"
3. Choose payment method:
   - Crypto (Binance)
   - Bank Transfer
   - Mobile Money
4. Complete payment

### 3. Browse Services

1. Go to Dashboard → Services
2. Browse available service categories
3. Click on desired service
4. Fill in device details
5. Place order

### 4. Track Your Order

1. Go to Dashboard → Orders
2. Click on order to view details
3. Track progress in real-time
4. Download result files when ready

## Admin Access

### Default Credentials
- **URL:** http://localhost:3000/admin
- **Username:** Techrod
- **Password:** James2002

⚠️ **IMPORTANT:** Change these immediately after first login!

### Admin Tasks

1. **Manage Services**
   - Add/edit/delete service categories
   - Update pricing
   - Set delivery times

2. **Approve Payments**
   - View pending payments
   - Verify transactions
   - Credit user wallets

3. **Manage Orders**
   - Update order status
   - Add notes/files
   - Handle refunds

4. **User Management**
   - View all users
   - Manage accounts
   - Handle disputes

5. **View Analytics**
   - Revenue reports
   - User statistics
   - Payment breakdown

## API Integration

### Example: Create Order

```bash
# 1. Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }' > response.json

# Extract token from response
TOKEN=$(jq -r '.token' response.json)

# 2. Get Services
curl -X GET http://localhost:5000/api/v1/services \
  -H "Authorization: Bearer $TOKEN"

# 3. Create Order
curl -X POST http://localhost:5000/api/v1/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "serviceId": "service-uuid",
    "deviceType": "Samsung Galaxy S21",
    "deviceModel": "SM-G991B",
    "imei": "123456789012345",
    "notes": "Additional notes"
  }'
```

## Support Channels

- **Email:** jameskalokoh0@gmail.com
- **WhatsApp:** +23280661898
- **In-app:** Support ticket system

## Troubleshooting

### Backend won't start
```bash
# Check port 5000 is free
lsof -i :5000

# Check database connection
psql -U postgres -d techrod_db -c "SELECT 1"

# Check .env configuration
cat backend/.env
```

### Frontend won't load
```bash
# Clear cache
rm -rf frontend/.next

# Rebuild
cd frontend && npm run build

# Check API URL
cat frontend/.env.local
```

### Database issues
```bash
# Reset database
dropdb techrod_db
createdb techrod_db
psql techrod_db -f backend/database.sql

# Seed data
npm run seed
```

## Next Steps

1. **Customize Branding**
   - Update logo in frontend
   - Change colors in Tailwind config
   - Update company info in footer

2. **Configure Payment Integration**
   - Set up Binance account
   - Get Stripe API keys
   - Configure email service

3. **Deploy to Production**
   - Follow [DEPLOYMENT.md](./DEPLOYMENT.md)
   - Set up SSL/HTTPS
   - Configure domain

4. **Add More Services**
   - Use admin panel to add categories
   - Create new service listings
   - Set competitive pricing

5. **Marketing Setup**
   - Enable referral program
   - Configure newsletter
   - Set up analytics

## Documentation

- [API Documentation](./API.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [Architecture Overview](./docs/ARCHITECTURE.md)
- [Security Guide](./docs/SECURITY.md)

---

**Happy coding! 🚀**

For issues or questions, reach out to:
- Email: jameskalokoh0@gmail.com
- WhatsApp: +23280661898
