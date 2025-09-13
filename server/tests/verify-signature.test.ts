import request from 'supertest';
import app from '../app.js';
import { Wallet } from 'ethers';
import { describe, it, expect } from 'vitest';

// Helper to sign a message using a random wallet
async function signMessage(message: string) {
  const wallet = Wallet.createRandom();
  const signature = await wallet.signMessage(message);
  return { signature, address: wallet.address };
}

describe('GET /api/hello', () => {
  it('responds with hello message', async () => {
    const res = await request(app).get('/api/hello');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: 'Hello from the server!' });
  });
});

describe('POST /api/verify-signature', () => {
  it('returns isValid true and signer for a valid signature', async () => {
    const message = 'Test message';
    const { signature, address } = await signMessage(message);

    const res = await request(app)
      .post('/api/verify-signature')
      .send({ message, signature })
      .set('Content-Type', 'application/json');

    expect(res.status).toBe(200);
    expect(res.body.isValid).toBe(true);
    expect(res.body.signer).toEqual(address);
    expect(res.body.originalMessage).toEqual(message);
  });

  it('400 when missing fields', async () => {
    const res = await request(app)
      .post('/api/verify-signature')
      .send({})
      .set('Content-Type', 'application/json');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Missing message or signature' });
  });

  it('400 when invalid signature format', async () => {
    const res = await request(app)
      .post('/api/verify-signature')
      .send({ message: 'Hello', signature: '0x1234' })
      .set('Content-Type', 'application/json');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Invalid signature format' });
  });
});
