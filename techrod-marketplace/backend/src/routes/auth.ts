import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import * as authController from '../controllers/authController';

const router = Router();

// Register
router.post(
  '/register',
  [
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('fullName').notEmpty(),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    await authController.register(req, res);
  }
);

// Login
router.post(
  '/login',
  [
    body('email').isEmail(),
    body('password').notEmpty(),
  ],
  async (req: Request, res: Response) => {
    await authController.login(req, res);
  }
);

// Logout
router.post('/logout', authMiddleware, (req: AuthRequest, res: Response) => {
  authController.logout(req, res);
});

// Verify Email
router.get('/verify/:token', async (req: Request, res: Response) => {
  try {
    // TODO: Implement email verification
    res.json({ message: 'Email verified successfully' });
  } catch (error) {
    res.status(400).json({ error: 'Verification failed' });
  }
});

export default router;
