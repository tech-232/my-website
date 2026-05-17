import dotenv from 'dotenv';

dotenv.config();

export const config = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '5000', 10),
  JWT_SECRET: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  JWT_EXPIRY: process.env.JWT_EXPIRY || '7d',
  
  // Database
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: parseInt(process.env.DB_PORT || '5432', 10),
  DB_NAME: process.env.DB_NAME || 'techrod_db',
  DB_USER: process.env.DB_USER || 'postgres',
  DB_PASSWORD: process.env.DB_PASSWORD || 'password',
  
  // Redis
  REDIS_HOST: process.env.REDIS_HOST || 'localhost',
  REDIS_PORT: parseInt(process.env.REDIS_PORT || '6379', 10),
  REDIS_PASSWORD: process.env.REDIS_PASSWORD,
  
  // Email
  SMTP_HOST: process.env.SMTP_HOST || 'smtp.gmail.com',
  SMTP_PORT: parseInt(process.env.SMTP_PORT || '587', 10),
  SMTP_USER: process.env.SMTP_USER || 'your-email@gmail.com',
  SMTP_PASSWORD: process.env.SMTP_PASSWORD || 'your-password',
  FROM_EMAIL: process.env.FROM_EMAIL || 'noreply@techrod.com',
  
  // Payment
  BINANCE_UID: process.env.BINANCE_UID || '1243530962',
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  STRIPE_PUBLISHABLE_KEY: process.env.STRIPE_PUBLISHABLE_KEY,
  
  // Support
  SUPPORT_EMAIL: process.env.SUPPORT_EMAIL || 'jameskalokoh0@gmail.com',
  SUPPORT_WHATSAPP: process.env.SUPPORT_WHATSAPP || '+23280661898',
  
  // Admin
  ADMIN_USERNAME: process.env.ADMIN_USERNAME || 'Techrod',
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'James2002',
  ADMIN_PATH: process.env.ADMIN_PATH || 'hidden/admin-panel-secure-123',
  
  // File Storage
  MAX_FILE_SIZE: 50 * 1024 * 1024, // 50MB
  UPLOAD_DIR: process.env.UPLOAD_DIR || 'uploads',
  
  // Security
  RATE_LIMIT_WINDOW: 15 * 60 * 1000, // 15 minutes
  RATE_LIMIT_MAX_REQUESTS: 100,
};
