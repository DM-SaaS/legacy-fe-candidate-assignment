import { describe, it, expect } from "vitest";
import { ethers } from "ethers";
import { nonceService } from "../domain/services/nonceService";
import { verifySignature } from "../domain/services/verificationService";
import { InvalidSignatureError } from "../domain/errors/InvalidSignatureError";

describe("verificationService", () => {
  describe("verifySignature", () => {
    it("should verify a valid signature with nonce and return the signer address", () => {
      const wallet = ethers.Wallet.createRandom();
      const nonce = nonceService.generate();
      const message = `Hello, Web3! [nonce:${nonce}][ts:${Date.now()}]`;
      const signature = wallet.signMessageSync(message);

      const result = verifySignature(message, signature);

      expect(result.signer).toBe(wallet.address);
      expect(result.message).toBe(message);
    });

    it("should throw InvalidSignatureError for message without nonce", () => {
      const wallet = ethers.Wallet.createRandom();
      const message = "Hello, Web3!";
      const signature = wallet.signMessageSync(message);

      expect(() => verifySignature(message, signature)).toThrow(
        InvalidSignatureError
      );
      expect(() => verifySignature(message, signature)).toThrow(
        "No nonce found in message"
      );
    });

    it("should throw InvalidSignatureError for a malformed signature", () => {
      const nonce = nonceService.generate();
      const message = `Hello, Web3! [nonce:${nonce}][ts:${Date.now()}]`;
      const invalidSignature = "invalidSignature";

      expect(() => verifySignature(message, invalidSignature)).toThrow(
        InvalidSignatureError
      );
    });

    it("should throw InvalidSignatureError for reused nonce", () => {
      const wallet = ethers.Wallet.createRandom();
      const nonce = nonceService.generate();
      const message = `Hello, Web3! [nonce:${nonce}][ts:${Date.now()}]`;
      const signature = wallet.signMessageSync(message);

      const result1 = verifySignature(message, signature);
      expect(result1.signer).toBe(wallet.address);

      expect(() => verifySignature(message, signature)).toThrow(
        InvalidSignatureError
      );
      expect(() => verifySignature(message, signature)).toThrow(
        "Nonce already used"
      );
    });
  });
});
