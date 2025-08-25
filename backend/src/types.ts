import { z as zod } from 'zod';

export const VerifyPayload = zod.object({
  message: zod.string().min(1),
  signature: zod.string().min(1),
});

export type VerifyPayload = zod.infer<typeof VerifyPayload>;
