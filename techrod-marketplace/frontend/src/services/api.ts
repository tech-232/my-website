import axios, { AxiosInstance } from 'axios';
import { useAuthStore } from '@/store';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth Services
export const authService = {
  register: (data: any) => api.post('/auth/register', data),
  login: (email: string, password: string) => api.post('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout'),
  verifyEmail: (token: string) => api.get(`/auth/verify/${token}`),
};

// User Services
export const userService = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data: any) => api.put('/users/profile', data),
  getOrders: () => api.get('/users/orders'),
  enable2FA: () => api.post('/users/2fa/enable'),
  verify2FA: (code: string) => api.post('/users/2fa/verify', { code }),
};

// Service Services
export const serviceService = {
  getAll: (categoryId?: string) => api.get('/services', { params: { categoryId } }),
  getById: (id: string) => api.get(`/services/${id}`),
  getCategories: () => api.get('/services/categories/all'),
};

// Order Services
export const orderService = {
  create: (data: any) => api.post('/orders', data),
  getAll: () => api.get('/orders'),
  getById: (id: string) => api.get(`/orders/${id}`),
  cancel: (id: string) => api.post(`/orders/${id}/cancel`),
  track: (id: string) => api.get(`/orders/${id}/track`),
};

// Wallet Services
export const walletService = {
  getBalance: () => api.get('/wallet/balance'),
  deposit: (data: any) => api.post('/wallet/deposit', data),
  getTransactions: () => api.get('/wallet/transactions'),
  withdraw: (data: any) => api.post('/wallet/withdraw', data),
};

// Payment Services
export const paymentService = {
  initiate: (data: any) => api.post('/payments/initiate', data),
  verify: (paymentId: string) => api.post('/payments/verify', { paymentId }),
  getHistory: () => api.get('/payments/history'),
  cryptoPayment: (data: any) => api.post('/payments/crypto/binance', data),
  bankTransfer: (data: any) => api.post('/payments/bank/initiate', data),
  mobileMoney: (data: any) => api.post('/payments/mobile-money/initiate', data),
};

// Ticket Services
export const ticketService = {
  create: (data: any) => api.post('/tickets', data),
  getAll: () => api.get('/tickets'),
  getById: (id: string) => api.get(`/tickets/${id}`),
  addResponse: (id: string, message: string) => api.post(`/tickets/${id}/response`, { message }),
  close: (id: string) => api.post(`/tickets/${id}/close`),
};

// Admin Services
export const adminService = {
  login: (username: string, password: string) => api.post('/admin/login', { username, password }),
  getDashboardStats: () => api.get('/admin/dashboard/stats'),
  getUsers: () => api.get('/admin/users'),
  getOrders: () => api.get('/admin/orders'),
  approvePayment: (id: string) => api.post(`/admin/payments/${id}/approve`),
  uploadTool: (data: FormData) => api.post('/admin/tools/upload', data),
  createService: (data: any) => api.post('/admin/services', data),
  updatePricing: (id: string, data: any) => api.put(`/admin/services/${id}/pricing`, data),
  getFraudAlerts: () => api.get('/admin/fraud-alerts'),
  getAuditLogs: () => api.get('/admin/audit-logs'),
};

export default api;
