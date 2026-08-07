import { Router } from 'express';
import { AllocationController } from '../controllers/allocation.controller';
import { validateRequest } from '../middleware/validate.middleware';
import { allocationSchema } from '../validators/allocation.validator';
import { authenticateJWT, authorizeRoles } from '../middleware/auth.middleware';

const router = Router();

router.post(
  '/generate',
  authenticateJWT,
  authorizeRoles('Admin'),
  validateRequest(allocationSchema),
  AllocationController.generateAllocation
);

router.get('/seats', authenticateJWT, AllocationController.getSeatMap);
router.get('/student/:identifier', AllocationController.getStudentSeat);

export default router;
