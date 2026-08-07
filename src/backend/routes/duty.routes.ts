import { Router } from 'express';
import { DutyController } from '../controllers/duty.controller';
import { authenticateJWT, authorizeRoles } from '../middleware/auth.middleware';

const router = Router();

router.post(
  '/auto-distribute',
  authenticateJWT,
  authorizeRoles('Admin'),
  DutyController.autoDistribute
);

router.get('/', authenticateJWT, DutyController.getAllDuties);
router.get('/teacher/:teacherId', authenticateJWT, DutyController.getTeacherDutyRoster);

export default router;
