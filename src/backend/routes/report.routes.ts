import { Router } from 'express';
import { ReportController } from '../controllers/report.controller';
import { authenticateJWT } from '../middleware/auth.middleware';

const router = Router();

router.get('/pdf', authenticateJWT, ReportController.exportPdf);
router.get('/excel', authenticateJWT, ReportController.exportExcel);

export default router;
