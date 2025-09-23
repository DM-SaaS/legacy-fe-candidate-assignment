import express from 'express';
import cors from 'cors';
import { z } from 'zod';
import { ethers } from 'ethers';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const VerifyPayload = z.object({
  message: z.string().min(1),
  signature: z.string().min(1),
});

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/verify-signature', async (req, res) => {
  const parse = VerifyPayload.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ error: 'Invalid payload', details: parse.error.flatten() });
  }
  const { message, signature } = parse.data;
  try {
    const recoveredAddress = ethers.verifyMessage(message, signature);
    // Minimal validation: ensure signature matches recovered address by re-signing is not possible here; verifyMessage is sufficient
    return res.json({ isValid: true, signer: recoveredAddress, originalMessage: message });
  } catch (error) {
    return res.json({ isValid: false, signer: null, originalMessage: message });
  }
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Backend listening on http://localhost:${port}`);
  });
}

export default app;



