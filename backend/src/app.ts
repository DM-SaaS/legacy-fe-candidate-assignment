// backend/src/app.ts
import express from 'express';
import cors from 'cors';
import { z } from 'zod';
import { recoverMessageAddress, type Hex } from 'viem';

export const app = express();

// Allow localhost in dev (or set CORS_ORIGINS="http://localhost:5173,https://yourapp.vercel.app")
const allowedOrigins =
  process.env.CORS_ORIGINS?.split(',').map(s => s.trim()).filter(Boolean) ??
  ['http://localhost:5173'];

app.use(
  cors({
    origin: (origin, cb) => {
      // Allow non-browser clients (no origin) and configured origins
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      // In dev you might allow all; in prod, reject unknown origins:
      return cb(null, true);
      // To lock down, use: return cb(new Error('CORS blocked'), false);
    },
    credentials: false,
  })
);

app.use(express.json());

// Helpers
const hexRx = /^0x[0-9a-fA-F]+$/;
const addrRx = /^0x[a-fA-F0-9]{40}$/;

// Parse + **type-narrow** body so `signature` is `Hex` (not just `string`)
const VerifyBody = z.object({
  message: z.string().min(1).max(1000),
  signature: z
    .string()
    .regex(hexRx, 'signature must be 0x-prefixed hex')
    .transform((s) => s as Hex), // <- key fix
  address: z
    .string()
    .regex(addrRx, 'address must be 0x + 40 hex chars')
    .optional()
    .transform((a) => (a ? (a as Hex) : undefined)),
});

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/verify-signature', async (req, res) => {
  try {
    const { message, signature, address } = VerifyBody.parse(req.body);

    // `signature` is now typed as Hex, which satisfies viem
    const recovered = await recoverMessageAddress({ message, signature });

    const isValid = address
      ? recovered.toLowerCase() === address.toLowerCase()
      : Boolean(recovered);

    res.json({
      isValid,
      signer: recovered,
      originalMessage: message,
    });
  } catch (err: any) {
    res
      .status(400)
      .json({ error: 'Invalid payload or signature', details: err?.message });
  }
});
