import { describe, it, expect } from 'vitest';
import request from 'supertest';
import express from 'express';
import verifyRoute from '../src/routes/verify.js';
import { Wallet } from 'ethers';

const app = express();
app.use(express.json());
app.use('/api', verifyRoute);

describe('POST /api/verify-signature', () => {
  it('verifies a valid signature', async () => {
    const w = Wallet.createRandom();
    const message = 'hello world';
    const signature = await w.signMessage(message);

    const res = await request(app)
      .post('/api/verify-signature')
      .send({ message, signature });

    expect(res.status).toBe(200);
    expect(res.body.isValid).toBe(true);
    expect(res.body.signer.toLowerCase()).toBe(w.address.toLowerCase());
  });

  it('rejects an invalid signature', async () => {
    const message = 'hello world';
    const signature = '0xdeadbeef';

    const res = await request(app)
      .post('/api/verify-signature')
      .send({ message, signature });

    expect(res.status).toBe(200);
    expect(res.body.isValid).toBe(false);
    expect(res.body.signer).toBe(null);
  });
});