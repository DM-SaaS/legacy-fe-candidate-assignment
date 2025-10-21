import { verifySignature } from "../services/verificationService.js";
import {
  VerifySignatureRequestSchema,
  type VerifySignatureResponse,
} from "../types/index.js";

export function verifySignatureUseCase(
  input: unknown
): VerifySignatureResponse {
  const { message, signature } = VerifySignatureRequestSchema.parse(input);

  const domainResult = verifySignature(message, signature);

  return {
    isValid: true,
    signer: domainResult.signer,
    originalMessage: domainResult.message,
  };
}
