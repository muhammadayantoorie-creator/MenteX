import dotenv from 'dotenv';
dotenv.config();

const nodeEnv = process.env.NODE_ENV || 'development';
const jwtSecret = process.env.JWT_SECRET || (nodeEnv === 'development' ? 'mentex-local-development-secret' : '');
if (!jwtSecret) {
  throw new Error('JWT_SECRET must be configured outside development.');
}

const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

export const CONFIG = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: nodeEnv,
  JWT_SECRET: jwtSecret,
  JWT_EXPIRES_IN: '7d',
  DATABASE_URL: process.env.DATABASE_URL || 'postgres://localhost:5432/mentex',
  MAX_FILE_SIZE_MB: 10,
  ALLOWED_ORIGINS: allowedOrigins,
};

export default CONFIG;
