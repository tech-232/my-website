export interface User {
  id: string;
  email: string;
  fullName: string;
  phoneNumber?: string;
  walletBalance: number;
  accountType: 'client' | 'reseller' | 'technician';
  isVerified: boolean;
  is2FAEnabled: boolean;
  referralCode?: string;
  createdAt: string;
}

export interface Service {
  id: string;
  categoryId: string;
  name: string;
  description?: string;
  price: number;
  basePrice: number;
  serviceType: 'unlock' | 'repair' | 'credit' | 'tool' | 'support';
  deliveryTime?: string;
  isActive: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
}

export interface Order {
  id: string;
  userId: string;
  serviceId: string;
  deviceType?: string;
  deviceModel?: string;
  imei?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  amount: number;
  paymentMethod?: string;
  paymentStatus: 'pending' | 'completed' | 'failed';
  notes?: string;
  trackingCode: string;
  completedAt?: string;
  createdAt: string;
}

export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  totalDeposited: number;
  totalSpent: number;
}

export interface WalletTransaction {
  id: string;
  walletId: string;
  type: 'deposit' | 'withdrawal' | 'purchase' | 'refund';
  amount: number;
  description?: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
}

export interface Ticket {
  id: string;
  userId: string;
  orderId?: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  userId: string;
  orderId?: string;
  amount: number;
  currency: string;
  method: 'crypto' | 'bank_transfer' | 'mobile_money' | 'wallet';
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  transactionId?: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
