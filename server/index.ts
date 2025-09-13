import express, { Request, Response } from 'express';
import cors from 'cors';
import { verifyMessage, getAddress } from 'ethers';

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

app.post('/api/verify-signature', async (req: Request<unknown, unknown, VerifyBody>, res: Response) => {
  try {
    const { message, signature } = req.body || {};
    if (!message || !signature) {
      return res.status(400).json({ error: 'Missing message or signature' });
    }
    let recovered: string;
    try {
      recovered = await verifyMessage(message, signature);
    } catch (err) {
      return res.status(400).json({ error: 'Invalid signature format' });
    }
    // Normalize checksum address
    let signer: string;
    try {
      signer = getAddress(recovered);
    } catch {
      signer = recovered;
    }
    return res.json({ isValid: true, signer, originalMessage: message });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Verification error', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on port ${PORT}`);
});