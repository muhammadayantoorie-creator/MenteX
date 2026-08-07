import { Router } from 'express';
import { RoomController } from '../controllers/room.controller';
import { authenticateJWT, authorizeRoles } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { createRoomSchema } from '../validators/resource.validator';

const router = Router();

router.get('/', authenticateJWT, RoomController.getAllRooms);
router.post('/', authenticateJWT, authorizeRoles('Admin'), validateRequest(createRoomSchema), RoomController.createRoom);
router.patch('/:id/toggle', authenticateJWT, authorizeRoles('Admin'), RoomController.toggleRoomStatus);

export default router;
