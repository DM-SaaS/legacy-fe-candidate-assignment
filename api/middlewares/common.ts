import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import express, { RequestHandler } from 'express';

/**
 * Security middleware configuration
 * Applies helmet for security headers
 */
export const securityMiddleware = helmet();

/**
 * CORS middleware configuration
 * Configures Cross-Origin Resource Sharing
 */
export const corsMiddleware = cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
});

/**
 * Request logging middleware configuration
 * Uses morgan for HTTP request logging
 */
export const loggingMiddleware = morgan('combined');

/**
 * Body parsing middleware configuration
 * Parses JSON and URL-encoded request bodies
 */
export const bodyParsingMiddleware: RequestHandler[] = [
  express.json({ limit: '10mb' }),
  express.urlencoded({ extended: true })
];
