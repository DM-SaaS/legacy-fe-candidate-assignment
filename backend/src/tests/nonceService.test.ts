import { describe, it, expect, beforeEach, vi } from "vitest";
import { nonceService } from "../domain/services/nonceService";

describe("nonceService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("generate", () => {
    it("should generate a unique nonce", () => {
      const nonce = nonceService.generate();
      expect(nonce).toBeTruthy();
      expect(typeof nonce).toBe("string");
    });

    it("should generate different nonces each time", () => {
      const nonce1 = nonceService.generate();
      const nonce2 = nonceService.generate();
      expect(nonce1).not.toBe(nonce2);
    });
  });

  describe("validate", () => {
    it("should validate a fresh nonce", () => {
      const nonce = nonceService.generate();
      expect(() => {
        nonceService.validate(nonce);
      }).not.toThrow();
    });

    it("should throw error for non-existent nonce", () => {
      expect(() => {
        nonceService.validate("non-existent-nonce");
      }).toThrow("Invalid nonce");
    });

    it("should throw error when nonce is reused", () => {
      const nonce = nonceService.generate();
      nonceService.validate(nonce);

      expect(() => {
        nonceService.validate(nonce);
      }).toThrow("Nonce already used");
    });

    it("should throw error for expired nonce", () => {
      const nonce = nonceService.generate();

      const originalNow = Date.now;
      const startTime = Date.now();
      Date.now = vi.fn(() => startTime + 6 * 60 * 1000);

      expect(() => {
        nonceService.validate(nonce);
      }).toThrow("Nonce expired");

      Date.now = originalNow;
    });
  });

  describe("extract", () => {
    it("should extract nonce from message", () => {
      const message = "Hello World [nonce:abc-123][ts:1234567890]";
      const nonce = nonceService.extract(message);
      expect(nonce).toBe("abc-123");
    });

    it("should extract UUID nonce from message", () => {
      const testNonce = "550e8400-e29b-41d4-a716-446655440000";
      const message = `Test message [nonce:${testNonce}][ts:1234567890]`;
      const extracted = nonceService.extract(message);
      expect(extracted).toBe(testNonce);
    });

    it("should throw error when no nonce in message", () => {
      const message = "Hello World";
      expect(() => {
        nonceService.extract(message);
      }).toThrow("No nonce found in message");
    });
  });

  describe("expiry", () => {
    it("should reject expired nonces on validation", () => {
      const nonce = nonceService.generate();

      const originalNow = Date.now;
      const startTime = Date.now();
      Date.now = vi.fn(() => startTime + 6 * 60 * 1000);

      expect(() => {
        nonceService.validate(nonce);
      }).toThrow("Nonce expired");

      Date.now = originalNow;
    });
  });
});
