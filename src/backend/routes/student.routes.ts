import { Router } from 'express';
import { StudentController } from '../controllers/student.controller';
import { authenticateJWT, authorizeRoles } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { createStudentSchema, updateStudentSchema } from '../validators/resource.validator';

const router = Router();

router.get('/', authenticateJWT, StudentController.getAllStudents);
router.post('/', authenticateJWT, authorizeRoles('Admin'), validateRequest(createStudentSchema), StudentController.createStudent);
router.put('/:id', authenticateJWT, authorizeRoles('Admin'), validateRequest(updateStudentSchema), StudentController.updateStudent);
router.delete('/:id', authenticateJWT, authorizeRoles('Admin'), StudentController.deleteStudent);

export default router;
