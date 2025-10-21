import { nonceService } from "../services/nonceService.js";

export function generateNonceUseCase(): { nonce: string; expiresAt: number } {
  const nonce = nonceService.generate();
  return {
    nonce,
    expiresAt: Date.now() + 5 * 60 * 1000,
  };
}
