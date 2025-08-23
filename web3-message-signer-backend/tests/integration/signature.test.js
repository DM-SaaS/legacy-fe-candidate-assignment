const request = require('supertest');
const app = require('../../src/app');
const { ethers } = require('ethers');

describe('Signature API Integration Tests', () => {
  let wallet;
  let message;
  let signature;

  beforeEach(() => {
    wallet = ethers.Wallet.createRandom();
    message = 'Hello, Web3 World!';
    signature = null;
  });

  describe('POST /api/signature/verify', () => {
    it('should verify a valid signature', async () => {
      signature = await wallet.signMessage(message);
      
      const response = await request(app)
        .post('/api/signature/verify')
        .send({
          message,
          signature,
          expectedSigner: wallet.address
        })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.isValid).toBe(true);
      expect(response.body.data.signer).toBe(wallet.address);
      expect(response.body.data.originalMessage).toBe(message);
      expect(response.body.data.verifiedAt).toBeDefined();
    });

    it('should reject request without message', async () => {
      const response = await request(app)
        .post('/api/signature/verify')
        .send({
          signature: '0x' + 'a'.repeat(130),
          expectedSigner: '0x742d35cc6634c0532925a3b8d4c9db96c4b4d8b6'
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details).toBeDefined();
    });

    it('should reject request without signature', async () => {
      const response = await request(app)
        .post('/api/signature/verify')
        .send({
          message: 'Hello World',
          expectedSigner: '0x742d35cc6634c0532925a3b8d4c9db96c4b4d8b6'
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details).toBeDefined();
    });

    it('should reject request without expected signer', async () => {
      const response = await request(app)
        .post('/api/signature/verify')
        .send({
          message: 'Hello World',
          signature: '0x' + 'a'.repeat(130)
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details).toBeDefined();
    });

    it('should reject invalid signature format', async () => {
      const response = await request(app)
        .post('/api/signature/verify')
        .send({
          message: 'Hello World',
          signature: 'invalid-signature',
          expectedSigner: '0x742d35cc6634c0532925a3b8d4c9db96c4b4d8b6'
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details).toBeDefined();
    });

    it('should reject signature with wrong message', async () => {
      signature = await wallet.signMessage(message);
      
      const differentMessage = 'Different message';
      
      const response = await request(app)
        .post('/api/signature/verify')
        .send({
          message: differentMessage,
          signature,
          expectedSigner: wallet.address
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Invalid signature');
      expect(response.body.details.isValid).toBe(false);
    });

    it('should reject signature when expected signer does not match', async () => {
      signature = await wallet.signMessage(message);
      
      const wrongSigner = '0x742d35cc6634c0532925a3b8d4c9db96c4b4d8b6';
      
      const response = await request(app)
        .post('/api/signature/verify')
        .send({
          message,
          signature,
          expectedSigner: wrongSigner
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Invalid signature');
      expect(response.body.details.isValid).toBe(false);
    });

    it('should reject empty message', async () => {
      const response = await request(app)
        .post('/api/signature/verify')
        .send({
          message: '',
          signature: '0x' + 'a'.repeat(130),
          expectedSigner: '0x742d35cc6634c0532925a3b8d4c9db96c4b4d8b6'
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Validation failed');
    });

    it('should reject message that is too long', async () => {
      const longMessage = 'a'.repeat(10001);
      
      const response = await request(app)
        .post('/api/signature/verify')
        .send({
          message: longMessage,
          signature: '0x' + 'a'.repeat(130),
          expectedSigner: '0x742d35cc6634c0532925a3b8d4c9db96c4b4d8b6'
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Validation failed');
    });

    it('should handle non-string message', async () => {
      const response = await request(app)
        .post('/api/signature/verify')
        .send({
          message: 123,
          signature: '0x' + 'a'.repeat(130),
          expectedSigner: '0x742d35cc6634c0532925a3b8d4c9db96c4b4d8b6'
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details).toBeDefined();
    });

    it('should reject invalid expected signer format', async () => {
      const response = await request(app)
        .post('/api/signature/verify')
        .send({
          message: 'Hello World',
          signature: '0x' + 'a'.repeat(130),
          expectedSigner: 'invalid-address'
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Validation failed');
    });
  });

  describe('GET /api/signature/stats', () => {
    it('should return service statistics', async () => {
      const response = await request(app)
        .get('/api/signature/stats')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.service).toBe('Web3 Message Signer & Verifier');
      expect(response.body.data.version).toBe('1.0.0');
      expect(response.body.data.status).toBe('operational');
      expect(response.body.data.timestamp).toBeDefined();
    });
  });

  describe('Health Check', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body.status).toBe('OK');
      expect(response.body.timestamp).toBeDefined();
      expect(response.body.uptime).toBeDefined();
    });
  });

  describe('404 Handler', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app)
        .get('/api/nonexistent')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Not Found');
      expect(response.body.availableEndpoints).toBeDefined();
    });
  });
}); 