import { Request, Response, NextFunction } from 'express';

/**
 * 404 Not Found handler middleware
 * Handles all unmatched routes with a standard 404 response
 */
export const notFoundHandler = (_req: Request, res: Response) => {
  res.status(404).json({ 
    error: 'Not Found',
    message: 'The requested resource was not found on this server.'
  });
};

/**
 * Global error handler middleware
 * Catches all unhandled errors and returns appropriate responses
 */
export const globalErrorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
};
