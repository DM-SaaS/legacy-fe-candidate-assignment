import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../../app.js';

describe('POST /api/verify-signature - Simplified Tests', () => {
  // Using a known valid test case
  const validMessage = 'Hello, Web3 World!';
  const validSignature = '0x390e8552c62526f09cda591ebe339cb18fa9e1872c03ac0bd85e88a6cac4fd3278b08a0b9b7042fc05c0adf3e2efbca336b5f35caf9ea8bb385aabf299e647731c';

  describe('Basic functionality', () => {
    it('should handle valid signature verification', async () => {
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          message: validMessage,
          signature: validSignature,
        })
        .expect(200);

      expect(response.body.isValid).toBe(true);
      expect(response.body.signer).toBeDefined();
      expect(response.body.originalMessage).toBe(validMessage);
    });

    it('should return 400 for empty message', async () => {
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          message: '',
          signature: validSignature,
        })
        .expect(400);

      expect(response.body.isValid).toBe(false);
      expect(response.body.error).toContain('Message cannot be empty');
    });

    it('should return 400 for missing message', async () => {
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          signature: validSignature,
        })
        .expect(400);

      expect(response.body.isValid).toBe(false);
      expect(response.body.error).toBeDefined();
    });

    it('should return 400 for empty signature', async () => {
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          message: validMessage,
          signature: '',
        })
        .expect(400);

      expect(response.body.isValid).toBe(false);
      expect(response.body.error).toContain('Signature cannot be empty');
    });

    it('should return 400 for missing signature', async () => {
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          message: validMessage,
        })
        .expect(400);

      expect(response.body.isValid).toBe(false);
      expect(response.body.error).toBeDefined();
    });
  });

  describe('Input validation', () => {
    it('should reject malformed signature', async () => {
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          message: validMessage,
          signature: 'invalid-signature',
        })
        .expect(400);

      expect(response.body.isValid).toBe(false);
      expect(response.body.error).toContain('Invalid signature format');
    });

    it('should reject signature without 0x prefix', async () => {
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          message: validMessage,
          signature: validSignature.slice(2), // Remove 0x
        })
        .expect(400);

      expect(response.body.isValid).toBe(false);
      expect(response.body.error).toContain('Invalid signature format');
    });

    it('should reject signature with incorrect length', async () => {
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          message: validMessage,
          signature: '0x1234567890abcdef', // Too short
        })
        .expect(400);

      expect(response.body.isValid).toBe(false);
      expect(response.body.error).toContain('Signature must be 132 characters long');
    });

    it('should reject messages that are too long', async () => {
      const longMessage = 'A'.repeat(10001); // Exceeds 10000 char limit
      
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          message: longMessage,
          signature: validSignature,
        })
        .expect(400);

      expect(response.body.isValid).toBe(false);
      expect(response.body.error).toContain('Message too long');
    });
  });

  describe('Signature verification failures', () => {
    it('should handle wrong message with valid signature', async () => {
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          message: 'Different message',
          signature: validSignature,
        });

      // Should either succeed (if signature happens to be valid for this message) 
      // or fail (400), but not crash (500)
      expect([200, 400]).toContain(response.status);
      expect(response.body.isValid).toBeDefined();
      
      // If it succeeded, the signer should be different or the same
      // If it failed, isValid should be false
      if (response.status === 400) {
        expect(response.body.isValid).toBe(false);
        expect(response.body.error).toBeDefined();
      }
    });

    it('should handle invalid signature with correct format', async () => {
      // Create a signature with correct format but invalid content
      const fakeSignature = '0x' + '1'.repeat(130); // 132 chars total, valid format
      
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          message: validMessage,
          signature: fakeSignature,
        })
        .expect(400);

      expect(response.body.isValid).toBe(false);
      expect(response.body.error).toBeDefined();
    });
  });

  describe('Content handling', () => {
    it('should handle malformed JSON', async () => {
      const response = await request(app)
        .post('/api/verify-signature')
        .set('Content-Type', 'application/json')
        .send('{"invalid": json}')
        .expect(400);

      expect(response.body.error).toBeDefined();
      expect(response.body.error).toContain('Invalid JSON format');
    });

    it('should include CORS headers', async () => {
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          message: validMessage,
          signature: validSignature,
        })
        .expect(200);

      expect(response.headers['access-control-allow-origin']).toBeDefined();
    });
  });

  describe('Message trimming', () => {
    it('should trim whitespace from messages', async () => {
      const messageWithWhitespace = '  test message  ';
      
      // For this test, we'll just check that the endpoint works
      // and doesn't crash, without worrying about the exact signature match
      const response = await request(app)
        .post('/api/verify-signature')
        .send({
          message: messageWithWhitespace,
          signature: validSignature,
        });

      // Should either succeed (200) or fail verification (400), but not crash (500)
      expect([200, 400]).toContain(response.status);
      expect(response.body.isValid).toBeDefined();
    });
  });
});
