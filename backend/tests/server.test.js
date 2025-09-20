import request from 'supertest';
import app from '../server.js';
import { ethers } from 'ethers';

describe('Web3 Message Signer Backend', () => {
  describe('Health Check', () => {
    it('should return health status', async () => {
      const res = await request(app)
        .get('/health')
        .expect(200);
      
      expect(res.body.status).toBe('OK');
      expect(res.body.timestamp).toBeDefined();
    });
  });

  describe('POST /verify-signature', () => {
    let testWallet;
    let testMessage;
    let testSignature;

    beforeAll(async () => {
      // Create a test wallet
      testWallet = ethers.Wallet.createRandom();
      testMessage = 'Hello, Web3 World!';
      testSignature = await testWallet.signMessage(testMessage);
    });

    it('should verify a valid signature', async () => {
      const res = await request(app)
        .post('/verify-signature')
        .send({
          message: testMessage,
          signature: testSignature
        })
        .expect(200);

      expect(res.body.isValid).toBe(true);
      expect(res.body.signer.toLowerCase()).toBe(testWallet.address.toLowerCase());
      expect(res.body.originalMessage).toBe(testMessage);
      expect(res.body.error).toBeUndefined();
    });

    it('should reject an invalid signature', async () => {
      const res = await request(app)
        .post('/verify-signature')
        .send({
          message: 'Different message',
          signature: testSignature
        })
        .expect(200);

      expect(res.body.isValid).toBe(false);
      expect(res.body.signer).toBeDefined();
      expect(res.body.originalMessage).toBe('Different message');
    });

    it('should reject malformed signature', async () => {
      const res = await request(app)
        .post('/verify-signature')
        .send({
          message: testMessage,
          signature: 'invalid-signature'
        })
        .expect(200);

      expect(res.body.isValid).toBe(false);
      expect(res.body.error).toBeDefined();
    });

    it('should return 400 for missing message', async () => {
      const res = await request(app)
        .post('/verify-signature')
        .send({
          signature: testSignature
        })
        .expect(400);

      expect(res.body.error).toContain('Missing required fields');
    });

    it('should return 400 for missing signature', async () => {
      const res = await request(app)
        .post('/verify-signature')
        .send({
          message: testMessage
        })
        .expect(400);

      expect(res.body.error).toContain('Missing required fields');
    });

    it('should return 400 for invalid input types', async () => {
      const res = await request(app)
        .post('/verify-signature')
        .send({
          message: 123,
          signature: testSignature
        })
        .expect(400);

      expect(res.body.error).toContain('Invalid input types');
    });
  });

  describe('GET /history', () => {
    it('should return message history', async () => {
      const res = await request(app)
        .get('/history')
        .expect(200);

      expect(res.body.messages).toBeDefined();
      expect(Array.isArray(res.body.messages)).toBe(true);
      expect(res.body.count).toBeDefined();
    });
  });

  describe('DELETE /history', () => {
    it('should clear message history', async () => {
      const res = await request(app)
        .delete('/history')
        .expect(200);

      expect(res.body.message).toBe('History cleared');
    });
  });

  describe('404 handler', () => {
    it('should return 404 for unknown routes', async () => {
      const res = await request(app)
        .get('/unknown-route')
        .expect(404);

      expect(res.body.error).toBe('Not found');
    });
  });
});
