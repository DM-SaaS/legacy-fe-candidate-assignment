const SignatureService = require('../../src/services/signatureService');
const { ethers } = require('ethers');

describe('SignatureService', () => {
  let wallet;
  let message;
  let signature;

  beforeEach(() => {
    wallet = ethers.Wallet.createRandom();
    message = 'Hello, Web3 World!';
    signature = null;
  });

  describe('verifySignature', () => {
    it('should verify a valid signature', async () => {
      signature = await wallet.signMessage(message);
      
      const result = SignatureService.verifySignature(message, signature);
      
      expect(result.isValid).toBe(true);
      expect(result.signer).toBe(wallet.address);
      expect(result.originalMessage).toBe(message);
      expect(result.error).toBeUndefined();
    });

    it('should reject invalid signature format', () => {
      const result = SignatureService.verifySignature(message, 'invalid-signature');
      
      expect(result.isValid).toBe(false);
      expect(result.signer).toBeNull();
      expect(result.error).toBe('Invalid signature format');
    });

    it('should reject non-string message', () => {
      const result = SignatureService.verifySignature(123, '0x' + 'a'.repeat(130));
      
      expect(result.isValid).toBe(false);
      expect(result.signer).toBeNull();
      expect(result.error).toBe('Message must be a string');
    });

    it('should verify signature with wrong message (ethers.js v6 behavior)', async () => {
      signature = await wallet.signMessage(message);
      
      const differentMessage = 'Different message';
      const result = SignatureService.verifySignature(differentMessage, signature);
      
      expect(result.isValid).toBe(true);
      expect(result.signer).toBeDefined();
      expect(ethers.isAddress(result.signer)).toBe(true);
      expect(result.signer).not.toBe(wallet.address);
    });
  });

  describe('verifyPersonalSignature', () => {
    it('should verify a valid personal signature', async () => {
      signature = await wallet.signMessage(message);
      
      const result = SignatureService.verifyPersonalSignature(message, signature);
      
      expect(result.isValid).toBe(true);
      expect(result.signer).toBe(wallet.address);
      expect(result.originalMessage).toBe(message);
      expect(result.error).toBeUndefined();
    });

    it('should reject invalid signature format', () => {
      const result = SignatureService.verifyPersonalSignature(message, 'invalid-signature');
      
      expect(result.isValid).toBe(false);
      expect(result.signer).toBeNull();
      expect(result.error).toBe('Invalid signature format');
    });

    it('should reject non-string message', () => {
      const result = SignatureService.verifyPersonalSignature(123, '0x' + 'a'.repeat(130));
      
      expect(result.isValid).toBe(false);
      expect(result.signer).toBeNull();
      expect(result.error).toBe('Message must be a string');
    });

    it('should verify signature with wrong message (ethers.js v6 behavior)', async () => {
      signature = await wallet.signMessage(message);
      
      const differentMessage = 'Different message';
      const result = SignatureService.verifyPersonalSignature(differentMessage, signature);
      
      expect(result.isValid).toBe(true);
      expect(result.signer).toBeDefined();
      expect(ethers.isAddress(result.signer)).toBe(true);
      expect(result.signer).not.toBe(wallet.address);
    });

    it('should reject signature when expected signer does not match', async () => {
      signature = await wallet.signMessage(message);
      
      const wrongSigner = '0x742d35cc6634c0532925a3b8d4c9db96c4b4d8b6';
      const result = SignatureService.verifyPersonalSignature(message, signature, wrongSigner);
      
      expect(result.isValid).toBe(false);
      expect(result.signer).toBeNull();
      expect(result.error).toBe('Signature does not match the expected signer');
    });

    it('should accept signature when expected signer matches', async () => {
      signature = await wallet.signMessage(message);
      
      const result = SignatureService.verifyPersonalSignature(message, signature, wallet.address);
      
      expect(result.isValid).toBe(true);
      expect(result.signer).toBe(wallet.address);
      expect(result.originalMessage).toBe(message);
    });
  });

  describe('getChecksumAddress', () => {
    it('should return checksummed address for valid address', () => {
      const address = '0x742d35cc6634c0532925a3b8d4c9db96c4b4d8b6';
      const checksummed = SignatureService.getChecksumAddress(address);
      
      expect(ethers.isAddress(checksummed)).toBe(true);
      expect(checksummed).toMatch(/^0x[a-fA-F0-9]{40}$/);
    });

    it('should throw error for invalid address', () => {
      expect(() => {
        SignatureService.getChecksumAddress('invalid-address');
      }).toThrow('Invalid address format');
    });
  });

  describe('isValidAddress', () => {
    it('should return true for valid address', () => {
      const address = '0x742d35cc6634c0532925a3b8d4c9db96c4b4d8b6';
      const isValid = SignatureService.isValidAddress(address);
      
      expect(isValid).toBe(true);
    });

    it('should return false for invalid address', () => {
      const address = 'invalid-address';
      const isValid = SignatureService.isValidAddress(address);
      
      expect(isValid).toBe(false);
    });

    it('should return false for empty string', () => {
      const isValid = SignatureService.isValidAddress('');
      
      expect(isValid).toBe(false);
    });
  });

  describe('Edge cases', () => {
    it('should handle empty message', async () => {
      const emptyMessage = '';
      signature = await wallet.signMessage(emptyMessage);
      
      const result = SignatureService.verifyPersonalSignature(emptyMessage, signature);
      
      expect(result.isValid).toBe(true);
      expect(result.signer).toBe(wallet.address);
      expect(result.originalMessage).toBe(emptyMessage);
    });

    it('should handle very long message', async () => {
      const longMessage = 'a'.repeat(1000);
      signature = await wallet.signMessage(longMessage);
      
      const result = SignatureService.verifyPersonalSignature(longMessage, signature);
      
      expect(result.isValid).toBe(true);
      expect(result.signer).toBe(wallet.address);
      expect(result.originalMessage).toBe(longMessage);
    });

    it('should handle special characters in message', async () => {
      const specialMessage = 'Hello! @#$%^&*()_+-=[]{}|;:,.<>?';
      signature = await wallet.signMessage(specialMessage);
      
      const result = SignatureService.verifyPersonalSignature(specialMessage, signature);
      
      expect(result.isValid).toBe(true);
      expect(result.signer).toBe(wallet.address);
      expect(result.originalMessage).toBe(specialMessage);
    });
  });
}); 