import { Router } from 'express';
import { z } from 'zod';
import { verifyMessage } from 'ethers';

const router = Router();

const bodySchema = z.object({
  message: z.string().min(1),
  signature: z.string().regex(/^0x[0-9a-fA-F]+$/)
});

router.post('/verify-signature', async (req, res) => {
  try {
    const { message, signature } = bodySchema.parse(req.body);

    let signer: string | null = null;
    let isValid = false;
    try {
      signer = verifyMessage(message, signature);
      isValid = !!signer;
    } catch (err) {
      isValid = false;
      signer = null;
    }

    return res.json({ isValid, signer, originalMessage: message });
  } catch (e: any) {
    return res.status(400).json({ error: e.message ?? 'Invalid request' });
  }
});

export default router;