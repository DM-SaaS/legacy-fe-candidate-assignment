import { verifyMessage, getAddress } from 'ethers';

export interface VerificationResult {
  isValid: boolean;
  signer: string;
  originalMessage: string;
}

export class SignatureVerificationError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

/**
 * verifySignature
 * Verifies an EOA message signature and returns normalized signer address.
 * Throws SignatureVerificationError with appropriate status codes for expected failures.
 */
export async function verifySignature(
  message: string,
  signature: string,
): Promise<VerificationResult> {
  if (!message || !signature) {
    throw new SignatureVerificationError('Missing message or signature', 400);
  }
  let recovered: string;
  try {
    recovered = await verifyMessage(message, signature);
  } catch (e: any) {
    throw new SignatureVerificationError('Invalid signature format', 400);
  }
  let signer: string;
  try {
    signer = getAddress(recovered);
  } catch {
    signer = recovered;
  }
  return { isValid: true, signer, originalMessage: message };
}
