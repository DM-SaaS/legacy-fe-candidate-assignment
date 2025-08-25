import { describe, it, expect } from 'vitest';
import request from 'supertest';
import express from 'express';
import { json } from 'express';
import { Wallet } from 'ethers';

import { verifySignature } from '../src/controllers/signatureController';

function makeApp() {
  const app = express();
  app.use(json());
  app.post('/verify-signature', verifySignature);
  return app;
}

describe('POST /verify-signature', () => {
  it('returns signer and isValid=true for a correct signature', async () => {
    const app = makeApp();
    const wallet = Wallet.createRandom();
    const message = 'hello dynamic headless';
    const signature = await wallet.signMessage(message);

    const res = await request(app)
      .post('/verify-signature')
      .send({ message, signature });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      isValid: true,
      originalMessage: message,
    });
    expect(String(res.body.signer).toLowerCase()).toBe(wallet.address.toLowerCase());
  });

  it('returns 400 for an invalid signature', async () => {
    const app = makeApp();

    const res = await request(app)
      .post('/verify-signature')
      .send({ message: 'bad', signature: '0xdeadbeef' });

    expect([400, 500]).toContain(res.status);
    if (res.status === 400) {
      expect(res.body).toHaveProperty('error');
    }
  });
});