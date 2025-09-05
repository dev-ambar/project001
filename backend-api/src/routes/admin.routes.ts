import { Router } from 'express';
import { getDashboard } from '../controllers/admin.controller';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';

const router = Router();

router.get('/dashboard', authenticate, requireRole('admin'), getDashboard);

export const adminRoutes = router;
