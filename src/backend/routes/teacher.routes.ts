import { Router } from 'express';
import { TeacherController } from '../controllers/teacher.controller';
import { authenticateJWT, authorizeRoles } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { createTeacherSchema } from '../validators/resource.validator';

const router = Router();

router.get('/', authenticateJWT, TeacherController.getAllTeachers);
router.post('/', authenticateJWT, authorizeRoles('Admin'), validateRequest(createTeacherSchema), TeacherController.createTeacher);
router.delete('/:id', authenticateJWT, authorizeRoles('Admin'), TeacherController.deleteTeacher);

export default router;
