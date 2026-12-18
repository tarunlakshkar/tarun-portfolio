import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import './config/firebaseAdmin.js';
import contactRoutes from './routes/contactRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import firebaseTestRoutes from './routes/firebaseTestRoutes.js';
import { getHealthStatus } from './controllers/contactController.js';
import { errorHandler } from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Explicitly load backend/.env with override
dotenv.config({
  path: path.resolve(__dirname, '.env'),
  override: true,
});

const app = express();
const PORT = process.env.PORT || 5000;

// Trust reverse proxy in production (Render, Railway, Heroku, Cloudflare, etc.)
app.set('trust proxy', 1);

// Determine allowed CORS origins
const allowedOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',').map((origin) => origin.trim())
  : ['http://localhost:3000', 'http://localhost:5173'];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, Postman) or matched origin
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        const err = new Error(`CORS blocked request from origin: ${origin}`);
        err.statusCode = 403;
        callback(err);
      }
    },
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    credentials: true,
  })
);

// Body parser with 10kb limit to prevent payload attacks
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Health check endpoint
app.get('/api/health', getHealthStatus);

// Contact endpoint routes
app.use('/api/contact', contactRoutes);

// Admin endpoint routes
app.use('/api/admin', adminRoutes);

// Temporary isolated Firebase ID token verification test route
app.use('/api/firebase-test', firebaseTestRoutes);

// 404 handler for unknown routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint '${req.originalUrl}' not found.`,
  });
});

// Global Error Handler
app.use(errorHandler);

const startServer = () => {
  try {
    const server = app.listen(PORT, () => {
      console.log(`🚀 Portfolio Backend running on http://localhost:${PORT}`);
      console.log(`📡 Health Check available at http://localhost:${PORT}/api/health`);
      console.log(`📬 Contact API active at http://localhost:${PORT}/api/contact`);
      console.log(`🔒 Admin API active at http://localhost:${PORT}/api/admin`);
      console.log('🔥 Firebase Admin SDK + Realtime Database active');
    });

    const gracefulShutdown = (signal) => {
      console.log(`\n🛑 Received ${signal}. Closing server gracefully...`);
      server.close(() => {
        console.log('HTTP server closed.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
  } catch (err) {
    console.error('❌ Fatal server startup error:', err);
    process.exit(1);
  }
};

if (!process.env.VERCEL) {
  startServer();
}

export default app;
