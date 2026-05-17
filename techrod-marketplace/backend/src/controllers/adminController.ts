import { Request, Response } from 'express';
import User from '../models/User';
import AdminUser from '../models/AdminUser';
import Order from '../models/Order';
import Payment from '../models/Payment';
import { hashPassword, comparePasswords, generateToken } from '../utils/auth';
import { config } from '../config';

export const adminLogin = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    const clientIp = req.ip;

    // Check hardcoded admin credentials
    if (username !== config.ADMIN_USERNAME || password !== config.ADMIN_PASSWORD) {
      console.warn(`Failed admin login attempt from ${clientIp}`);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Find or create admin user
    let adminUser = await AdminUser.findOne({
      include: [{ model: User, where: { email: 'admin@techrod.com' }, required: false }],
    });

    if (!adminUser) {
      // Create admin user if doesn't exist
      const adminPassword = await hashPassword(config.ADMIN_PASSWORD);
      const user = await User.create({
        email: 'admin@techrod.com',
        password: adminPassword,
        fullName: 'TechRod Admin',
        accountType: 'admin',
        isVerified: true,
      });

      adminUser = await AdminUser.create({
        userId: user.id,
        role: 'superadmin',
        permissions: ['all'],
        ipAddress: clientIp,
        lastLogin: new Date(),
      });
    } else {
      // Update last login
      await adminUser.update({
        lastLogin: new Date(),
        ipAddress: clientIp,
      });
    }

    const token = generateToken(adminUser.userId, 'admin@techrod.com', 'admin');

    res.json({ token, admin: { id: adminUser.id, role: adminUser.role } });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
};

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const totalUsers = await User.count();
    const totalOrders = await Order.count();
    const totalRevenue = await Order.sum('amount', { where: { status: 'completed' } });
    const pendingPayments = await Payment.count({ where: { status: 'pending' } });

    res.json({
      stats: {
        totalUsers,
        totalOrders,
        totalRevenue: totalRevenue || 0,
        pendingPayments,
      },
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] },
      order: [['createdAt', 'DESC']],
    });

    res.json({ users });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

export const getAllOrders = async (req: Request, res: Response) => {
  try {
    const orders = await Order.findAll({
      include: [{ model: User, attributes: ['email', 'fullName'] }],
      order: [['createdAt', 'DESC']],
    });

    res.json({ orders });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

export const approvePayment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const payment = await Payment.findByPk(id);
    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    // Update payment and order
    await payment.update({
      status: 'completed',
      verifiedAt: new Date(),
    });

    // Update user wallet
    const user = await User.findByPk(payment.userId);
    if (user) {
      await user.update({
        walletBalance: parseFloat(user.walletBalance.toString()) + parseFloat(payment.amount.toString()),
      });
    }

    res.json({ message: 'Payment approved', payment });
  } catch (error) {
    console.error('Error approving payment:', error);
    res.status(500).json({ error: 'Failed to approve payment' });
  }
};

export const getFraudAlerts = async (req: Request, res: Response) => {
  try {
    // Get suspicious orders
    const suspiciousOrders = await Order.findAll({
      where: { amount: { [require('sequelize').Op.gt]: 1000 } },
      limit: 20,
    });

    res.json({ alerts: suspiciousOrders });
  } catch (error) {
    console.error('Error fetching fraud alerts:', error);
    res.status(500).json({ error: 'Failed to fetch fraud alerts' });
  }
};

export const getAuditLogs = async (req: Request, res: Response) => {
  try {
    // In production, query actual audit log table
    res.json({
      logs: [
        {
          id: 1,
          action: 'admin_login',
          timestamp: new Date(),
          admin: 'Techrod',
        },
      ],
    });
  } catch (error) {
    console.error('Error fetching audit logs:', error);
    res.status(500).json({ error: 'Failed to fetch audit logs' });
  }
};
