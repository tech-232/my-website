import { Router, Request, Response } from 'express';
import { authMiddleware, adminMiddleware, AuthRequest } from '../middleware/auth';
import * as adminController from '../controllers/adminController';

const router = Router();

// Admin login
router.post('/login', async (req: Request, res: Response) => {
  await adminController.adminLogin(req, res);
});

// Get dashboard stats
router.get('/dashboard/stats', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  await adminController.getDashboardStats(req, res);
});

// Manage users
router.get('/users', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  await adminController.getAllUsers(req, res);
});

// Manage orders
router.get('/orders', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  await adminController.getAllOrders(req, res);
});

// Approve payments
router.post('/payments/:id/approve', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  await adminController.approvePayment(req, res);
});

// Upload tools/files
router.post('/tools/upload', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    // TODO: Implement tool upload
    res.json({ tool: {} });
  } catch (error) {
    res.status(500).json({ error: 'Failed to upload tool' });
  }
});

// Manage services
router.post('/services', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    // TODO: Implement create service
    res.status(201).json({ service: {} });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create service' });
  }
});

// Manage pricing
router.put('/services/:id/pricing', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    // TODO: Implement update pricing
    res.json({ service: {} });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update pricing' });
  }
});

// Fraud detection
router.get('/fraud-alerts', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  await adminController.getFraudAlerts(req, res);
});

// Audit logs
router.get('/audit-logs', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
  await adminController.getAuditLogs(req, res);
});

export default router;
