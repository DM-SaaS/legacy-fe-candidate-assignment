import { Request, Response } from 'express';
import { ethers } from 'ethers';
import { verifySignatureSchema, VerificationResponse } from '../types/validation.js';

export const verifySignature = async (req: Request, res: Response) => {
  try {
    // Validate request body using Zod schema
    const validationResult = verifySignatureSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return res.status(400).json({
        isValid: false,
        signer: null,
        originalMessage: req.body.message || '',
        error: `Validation error: ${validationResult.error.errors.map(e => e.message).join(', ')}`
      } satisfies VerificationResponse);
    }

    const { message, signature } = validationResult.data;

    // Verify the signature using ethers.js and recover the signer
    const signer = ethers.verifyMessage(message, signature);
    
    // Signature is valid if we can recover the signer
    const response: VerificationResponse = {
      isValid: true,
      signer,
      originalMessage: message
    };

    return res.json(response);

  } catch (error) {
    console.error('Signature verification error:', error);
    
    const errorResponse: VerificationResponse = {
      isValid: false,
      signer: null,
      originalMessage: req.body.message || '',
      error: error instanceof Error ? error.message : 'Invalid signature'
    };

    return res.status(400).json(errorResponse);
  }
};
