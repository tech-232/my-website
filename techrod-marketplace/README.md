# TechRod Marketplace - Professional Mobile Unlocking Platform

## 📱 Project Overview

TechRod is a comprehensive GSM/mobile service marketplace platform offering premium mobile unlocking, IMEI services, server credits, and technical support.

**Tagline:** Professional Mobile Unlocking, IMEI, Server & Remote GSM Services

### Key Features

- ✅ Mobile service ordering and tracking
- ✅ Multiple payment methods (Crypto, Bank Transfer, Mobile Money)
- ✅ Real-time order status tracking
- ✅ Secure wallet system
- ✅ Support ticket system
- ✅ Reseller API
- ✅ Admin dashboard with full control
- ✅ 2FA security
- ✅ Referral system
- ✅ Analytics and fraud detection

## 🏗️ Architecture

### Technology Stack

**Frontend:**
- Next.js 14 with TypeScript
- React 18
- Tailwind CSS
- Zustand for state management
- Axios for API calls

**Backend:**
- Node.js with Express
- PostgreSQL database
- Redis for caching
- JWT authentication
- Sequelize ORM

**Security:**
- SSL/HTTPS
- JWT tokens
- 2FA (TOTP)
- Rate limiting
- IP logging
- Encrypted passwords (bcryptjs)

## 📁 Project Structure

```
techrod-marketplace/
├── backend/
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Auth and validation
│   │   ├── services/       # Business logic
│   │   ├── utils/          # Helper functions
│   │   ├── app.ts         # Express app setup
│   │   └── index.ts       # Server entry point
│   ├── database.sql        # Database schema
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── app/           # Next.js pages
│   │   ├── components/    # React components
│   │   ├── store/         # Zustand stores
│   │   ├── services/      # API services
│   │   ├── types/         # TypeScript types
│   │   ├── hooks/         # Custom hooks
│   │   ├── utils/         # Helper functions
│   │   └── styles/        # CSS files
│   ├── package.json
│   └── tsconfig.json
│
└── package.json            # Monorepo root
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- PostgreSQL 12+
- Redis 6+
- npm or yarn

### Backend Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Database Setup**
   ```bash
   # Create database
   psql -U postgres -f database.sql
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with API URL
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

   Frontend runs on `http://localhost:3000`

### Running Both Together

From root directory:
```bash
npm run dev
```

This starts both frontend and backend concurrently.

## 🔐 Admin Panel

**Access URL:** `https://yourdomain.com/hidden/admin-panel-secure-123`

**Default Credentials:**
- Username: `Techrod`
- Password: `James2002`

⚠️ **IMPORTANT:** Change these credentials immediately after first login!

### Admin Features

- User management
- Order management
- Payment verification and approval
- Service inventory management
- Tool/file upload
- Pricing control
- Fraud detection alerts
- Audit logs
- Analytics dashboard

## 💳 Payment Integration

### Supported Payment Methods

1. **Cryptocurrency (Binance)**
   - UID: 1243530962
   - Direct crypto payment integration

2. **Bank Transfer**
   - Manual verification
   - Email confirmation

3. **Mobile Money**
   - Supported in multiple regions
   - Instant verification

## 📊 Service Categories

- Samsung Unlock
- Xiaomi Auth Services
- Oppo / Vivo Services
- iPhone Services
- FRP Removal
- Bootloader Unlock
- Firmware Files
- IMEI Repair
- Server Credits
- Remote Technician Support
- Tool Rentals
- Premium Membership Plans

## 🔗 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/logout` - Logout

### Services
- `GET /api/v1/services` - List services
- `GET /api/v1/services/:id` - Get service details
- `GET /api/v1/services/categories/all` - Get all categories

### Orders
- `POST /api/v1/orders` - Create order
- `GET /api/v1/orders` - Get user orders
- `GET /api/v1/orders/:id` - Get order details
- `GET /api/v1/orders/:id/track` - Track order

### Wallet
- `GET /api/v1/wallet/balance` - Get balance
- `POST /api/v1/wallet/deposit` - Add funds
- `GET /api/v1/wallet/transactions` - Get transactions

### Payments
- `POST /api/v1/payments/initiate` - Initiate payment
- `POST /api/v1/payments/crypto/binance` - Crypto payment
- `POST /api/v1/payments/bank/initiate` - Bank transfer
- `POST /api/v1/payments/mobile-money/initiate` - Mobile money

### Support Tickets
- `POST /api/v1/tickets` - Create ticket
- `GET /api/v1/tickets` - Get user tickets
- `POST /api/v1/tickets/:id/response` - Add response

### Admin
- `POST /api/v1/admin/login` - Admin login
- `GET /api/v1/admin/dashboard/stats` - Dashboard stats
- `GET /api/v1/admin/users` - Manage users
- `GET /api/v1/admin/orders` - Manage orders
- `POST /api/v1/admin/payments/:id/approve` - Approve payment

## 📞 Support Channels

- **Email:** jameskalokoh0@gmail.com
- **WhatsApp:** +23280661898
- **In-app:** Live chat widget
- **Telegram:** Integration available

## 🔒 Security Features

- **SSL/HTTPS:** Encrypted data transmission
- **2FA:** Two-factor authentication for admin
- **JWT:** Secure token-based authentication
- **Rate Limiting:** Prevent brute force attacks
- **IP Logging:** Track and log all access
- **Password Hashing:** bcryptjs encryption
- **CORS:** Cross-origin request handling
- **Helmet:** Security headers

## 📈 Scalability Features

- **Redis Caching:** Improved performance
- **Database Indexing:** Optimized queries
- **Rate Limiting:** Prevent abuse
- **Connection Pooling:** Efficient database usage
- **CDN Ready:** Static file optimization

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm run test
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## 📝 Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=techrod_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your-secret-key
BINANCE_UID=1243530962
SUPPORT_EMAIL=jameskalokoh0@gmail.com
SUPPORT_WHATSAPP=+23280661898
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

## 🚢 Deployment

### Backend Deployment (Heroku/Railway)
1. Push to Git repository
2. Configure environment variables
3. Deploy using platform CLI

### Frontend Deployment (Vercel)
1. Connect GitHub repository
2. Configure build settings
3. Deploy automatically

## 📚 Documentation

- [API Documentation](./docs/API.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Contributing Guidelines](./CONTRIBUTING.md)

## 📄 License

This project is proprietary and confidential.

## 👨‍💼 Support

For support, reach out to:
- Email: jameskalokoh0@gmail.com
- WhatsApp: +23280661898

---

**Made with ❤️ by TechRod Team**

v1.0.0 - May 2026
