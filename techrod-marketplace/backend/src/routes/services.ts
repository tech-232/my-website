import { Router, Request, Response } from 'express';
import { optionalAuthMiddleware } from '../middleware/auth';
import * as serviceController from '../controllers/serviceController';

const router = Router();

// Get all services
router.get('/', optionalAuthMiddleware, async (req: Request, res: Response) => {
  await serviceController.getAllServices(req, res);
});

// Get service by ID
router.get('/:id', async (req: Request, res: Response) => {
  await serviceController.getServiceById(req, res);
});

// Get categories
router.get('/categories/all', async (req: Request, res: Response) => {
  await serviceController.getCategories(req, res);
});

export default router;
