import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { CONFIG } from './src/backend/config/config';
import { logger } from './src/backend/logger/logger';
import apiRouter from './src/backend/routes';
import { errorHandler } from './src/backend/middleware/error.middleware';
import { AppError } from './src/backend/middleware/error.middleware';

async function startServer() {
  const app = express();
  const PORT = Number(CONFIG.PORT) || 3000;

  // Ensure upload directory exists
  const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  // Security Headers & CSRF Protection Headers
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-ExamFlow-Security', 'AES-256-Strict');
    next();
  });

  // Cross-Origin & Security Body Parsers
  app.use(cors({ origin: CONFIG.ALLOWED_ORIGINS, credentials: true }));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // HTTP Request Logging Middleware
  app.use((req, res, next) => {
    logger.http(`${req.method} ${req.url}`);
    next();
  });

  // Serve uploaded public files
  app.use('/uploads', express.static(uploadsDir));

  // Mount API Endpoints
  app.use('/api/v1', apiRouter);

  // Healthcheck endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      system: 'ExamFlow Backend',
      time: new Date().toISOString(),
    });
  });

  app.use('/api', (req, res, next) => {
    next(new AppError(`API route ${req.method} ${req.originalUrl} was not found.`, 404));
  });

  // Global Error Handler Middleware
  app.use(errorHandler);

  // Integrated Vite Development / Production Middleware
  if (process.env.NODE_ENV !== 'production') {
    logger.info('Initializing Vite middleware mode for live development...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    logger.info('Serving static production build bundle...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    logger.info(`ExamFlow Enterprise Backend server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup failure:', err);
  process.exit(1);
});
