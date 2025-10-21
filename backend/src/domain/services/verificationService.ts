import { ethers } from "ethers";
import { nonceService } from "./nonceService.js";
import { InvalidSignatureError } from "../errors/InvalidSignatureError.js";

export interface SignatureVerificationResult {
  signer: string;
  message: string;
}

export function verifySignature(
  message: string,
  signature: string
): SignatureVerificationResult {
  try {
    const nonce = nonceService.extract(message);
    nonceService.validate(nonce);

    const signerAddress = ethers.verifyMessage(message, signature);
    return {
      signer: signerAddress,
      message,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw new InvalidSignatureError(error.message);
    }
    throw new InvalidSignatureError("Invalid signature format");
  }
}
