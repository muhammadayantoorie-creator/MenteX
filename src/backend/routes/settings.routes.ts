import { Router } from 'express';
import { SettingsController } from '../controllers/settings.controller';
import { authenticateJWT, authorizeRoles } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { updateSettingsSchema } from '../validators/resource.validator';

const router = Router();

router.get('/', authenticateJWT, SettingsController.getSettings);
router.put('/', authenticateJWT, authorizeRoles('Admin'), validateRequest(updateSettingsSchema), SettingsController.updateSettings);

export default router;
