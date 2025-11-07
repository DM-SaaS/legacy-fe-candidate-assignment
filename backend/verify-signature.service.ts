import { Service } from "typedi";
import { getAddress, hashMessage, recoverAddress, verifyMessage } from "ethers";

interface VerifySignatureResponse {
  isValid: boolean;
  signer: string;
  originalMessage: string;
}

@Service()
export class VerifySignatureService {
  /**
   * Checks if the signature is valid for the original message
   * @param message - The original message that was signed
   * @param signature - The signature to verify
   * @returns The result of the verification
   */
  verifySignature(message: string, signature: string): VerifySignatureResponse {
    let isValid = false;
    let signer = "";

    try {
      const verifiedMessage = verifyMessage(message, signature);
      const verifiedSigner = getAddress(verifiedMessage);
      const digest = hashMessage(message);
      const recoveredSigner = recoverAddress(digest, signature);

      isValid = verifiedSigner === recoveredSigner;
      signer = recoveredSigner;

    } catch (error) {
      console.error(error);
      isValid = false;
      signer = "";
    }

    return {
      isValid,
      signer,
      originalMessage: message,
    };
  }
}
