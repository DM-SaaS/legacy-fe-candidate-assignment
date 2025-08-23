import { z } from 'zod';

// Validation schemas for API requests
export const verifySignatureSchema = z.object({
  message: z.string()
    .min(1, 'Message cannot be empty')
    .max(10000, 'Message too long (max 10,000 characters)')
    .trim(),
  signature: z.string()
    .min(1, 'Signature cannot be empty')
    .regex(/^0x[a-fA-F0-9]+$/, 'Invalid signature format')
    .length(132, 'Signature must be 132 characters long')
});

export const healthCheckSchema = z.object({
  status: z.string(),
  timestamp: z.string(),
  uptime: z.number()
});

// Response schemas
export const verificationResponseSchema = z.object({
  isValid: z.boolean(),
  signer: z.string().nullable(),
  originalMessage: z.string(),
  error: z.string().optional()
});

// Types derived from schemas
export type VerifySignatureRequest = z.infer<typeof verifySignatureSchema>;
export type VerificationResponse = z.infer<typeof verificationResponseSchema>;
export type HealthCheckResponse = z.infer<typeof healthCheckSchema>;
