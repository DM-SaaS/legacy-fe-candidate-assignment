import { z } from "zod";

export const VerifySignatureRequestSchema = z.object({
  message: z.string(),
  signature: z.string(),
});

export const VerifySignatureResponseSchema = z.object({
  isValid: z.boolean(),
  signer: z.string().nullable(),
  originalMessage: z.string(),
});

export const ErrorResponseSchema = z.object({
  error: z.string(),
  details: z.string().optional(),
});

export type VerifySignatureResponse = z.infer<
  typeof VerifySignatureResponseSchema
>;
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
