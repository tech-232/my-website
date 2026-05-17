import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { config } from '../config';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const comparePasswords = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const generateToken = (userId: string, email: string, accountType: string): string => {
  return jwt.sign(
    { id: userId, email, accountType },
    config.JWT_SECRET,
    { expiresIn: config.JWT_EXPIRY }
  );
};

export const generateReferralCode = (email: string): string => {
  const hash = crypto
    .createHash('sha256')
    .update(email + Date.now())
    .digest('hex')
    .substring(0, 8)
    .toUpperCase();
  return `TECHROD${hash}`;
};

export const generateTrackingCode = (): string => {
  return `TR-${Date.now()}-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateIMEI = (imei: string): boolean => {
  // IMEI should be 15 digits
  const imeiRegex = /^\d{15}$/;
  return imeiRegex.test(imei.replace(/\s/g, ''));
};
