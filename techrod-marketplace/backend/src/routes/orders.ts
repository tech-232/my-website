import { Router, Request, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import * as orderController from '../controllers/orderController';

const router = Router();

// Create order
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  await orderController.createOrder(req, res);
});

// Get user orders
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  await orderController.getUserOrders(req, res);
});

// Get order by ID
router.get('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  await orderController.getOrderById(req, res);
});

// Cancel order
router.post('/:id/cancel', authMiddleware, async (req: AuthRequest, res: Response) => {
  await orderController.cancelOrder(req, res);
});

// Track order
router.get('/:id/track', authMiddleware, async (req: AuthRequest, res: Response) => {
  await orderController.trackOrder(req, res);
});

export default router;
