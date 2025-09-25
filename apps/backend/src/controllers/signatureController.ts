import { Request, Response } from 'express';
import { ethers } from 'ethers';
import { VerifyPayload } from '../validators/verifyPayload';

export async function verifySignature(req: Request, res: Response) {
  const parse = VerifyPayload.safeParse(req.body);

  if (!parse.success) {
    return res.status(400).json({ error: 'Invalid payload', details: parse.error.flatten() });
  }

  const { message, signature } = parse.data;

  try {
    const recoveredAddress = ethers.verifyMessage(message, signature);
    return res.json({ isValid: true, signer: recoveredAddress, originalMessage: message });
  } catch (error) {
    return res.json({ isValid: false, signer: null, originalMessage: message });
  }
}
