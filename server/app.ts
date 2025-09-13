import express, { Request, Response } from 'express';
import cors from 'cors';
import { verifySignature, SignatureVerificationError } from './services/signatureService.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/hello', (_req: Request, res: Response) => {
  res.json({ message: 'Hello from the server!' });
});

interface VerifyBody {
  message?: string;
  signature?: string;
}

app.post(
  '/api/verify-signature',
  async (req: Request<unknown, unknown, VerifyBody>, res: Response) => {
    try {
      const { message, signature } = req.body || {};
      const result = await verifySignature(message!, signature!);
      return res.json(result);
    } catch (err: any) {
      if (err instanceof SignatureVerificationError) {
        return res.status(err.status).json({ error: err.message });
      }
      // eslint-disable-next-line no-console
      console.error('Verification error', err);
      return res.status(500).json({ error: 'Internal server error' });
    }
  },
);

export default app;
