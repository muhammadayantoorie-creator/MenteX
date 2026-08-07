import { Router } from 'express';
import { ExamController } from '../controllers/exam.controller';
import { authenticateJWT, authorizeRoles } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { createExamSchema, updateExamStatusSchema } from '../validators/resource.validator';

const router = Router();

router.get('/', authenticateJWT, ExamController.getAllExams);
router.post('/', authenticateJWT, authorizeRoles('Admin'), validateRequest(createExamSchema), ExamController.createExam);
router.patch('/:id/status', authenticateJWT, authorizeRoles('Admin'), validateRequest(updateExamStatusSchema), ExamController.updateExamStatus);

export default router;
