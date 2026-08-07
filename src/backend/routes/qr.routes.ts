import { Router } from 'express';
import { QRController } from '../controllers/qr.controller';

const router = Router();

router.post('/generate', QRController.generateQR);
router.post('/verify', QRController.verifyQR);
router.get('/attendance', QRController.getAttendance);

export default router;
