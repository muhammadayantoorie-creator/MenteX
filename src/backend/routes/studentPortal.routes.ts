import { Router } from 'express';
import { StudentPortalController } from '../controllers/studentPortal.controller';

const router = Router();

// Student Portal Core REST Endpoints
router.get('/profile/:identifier', StudentPortalController.getProfile);
router.get('/schedule/:identifier', StudentPortalController.getSchedule);
router.get('/admit-card/:identifier', StudentPortalController.getAdmitCard);
router.get('/admit-card/:identifier/pdf', StudentPortalController.downloadAdmitCardPdf);
router.get('/appeals/:identifier', StudentPortalController.getAppeals);
router.post('/appeals', StudentPortalController.submitAppeal);
router.get('/announcements', StudentPortalController.getAnnouncements);
router.post('/verify-gate-qr', StudentPortalController.verifyGateQr);

export default router;
