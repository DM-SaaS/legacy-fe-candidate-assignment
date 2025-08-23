import express, { Request, Response, Application } from 'express';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app: Application = express();

// Import middleware
import {
  securityMiddleware,
  corsMiddleware,
  loggingMiddleware,
  bodyParsingMiddleware,
  jsonErrorHandler,
  notFoundHandler,
  globalErrorHandler,
  generalLimiter
} from './middlewares/index.js';

// Apply common middleware
app.use(securityMiddleware);
app.use(corsMiddleware);
app.use(loggingMiddleware);
app.use(...bodyParsingMiddleware);
app.use(jsonErrorHandler);

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Routes
import signatureRoutes from './routes/signature.js';

// Apply general rate limiting to all API routes
app.use('/api', generalLimiter);
app.use('/api', signatureRoutes);

// Error handling middleware (must be last)
app.use('*', notFoundHandler);
app.use(globalErrorHandler);

export default app;
