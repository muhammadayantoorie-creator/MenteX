import { Router } from 'express';
import authRoutes from './auth.routes';
import studentRoutes from './student.routes';
import teacherRoutes from './teacher.routes';
import roomRoutes from './room.routes';
import examRoutes from './exam.routes';
import allocationRoutes from './allocation.routes';
import dutyRoutes from './duty.routes';
import reportRoutes from './report.routes';
import activityRoutes from './activity.routes';
import settingsRoutes from './settings.routes';
import qrRoutes from './qr.routes';
import studentPortalRoutes from './studentPortal.routes';
import aiRoutes from './ai.routes';
import feedbackRoutes from './feedback.routes';

const apiRouter = Router();

apiRouter.use('/auth', authRoutes);
apiRouter.use('/students', studentRoutes);
apiRouter.use('/student-portal', studentPortalRoutes);
apiRouter.use('/teachers', teacherRoutes);
apiRouter.use('/rooms', roomRoutes);
apiRouter.use('/exams', examRoutes);
apiRouter.use('/allocation', allocationRoutes);
apiRouter.use('/duties', dutyRoutes);
apiRouter.use('/reports', reportRoutes);
apiRouter.use('/activities', activityRoutes);
apiRouter.use('/settings', settingsRoutes);
apiRouter.use('/qr', qrRoutes);
apiRouter.use('/ai', aiRoutes);
apiRouter.use('/feedback', feedbackRoutes);

apiRouter.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'MenteX Backend System',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

export default apiRouter;
