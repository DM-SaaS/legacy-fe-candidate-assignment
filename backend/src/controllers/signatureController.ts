import { VerifyPayload } from '../types.js';
import { verifyMessage, getAddress, isAddress } from 'ethers';
import type { Request, Response } from 'express';

export async function verifySignature(req: Request, res: Response) {
    try {
        const parsed = VerifyPayload.parse(req.body);

        const recovered: string = verifyMessage(parsed.message, parsed.signature);

        const signer: string = isAddress(recovered) ? getAddress(recovered) : recovered;

        const isValid = !!signer

        return res.json({
            isValid,
            signer,
            originalMessage: parsed.message
        });
    } catch (err: any) {
        return res.status(400).json({
            error: err?.message ?? 'Bad Request'
        });
    }
}