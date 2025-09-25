import request from 'supertest';
import app from '../src/index';
import { Wallet } from 'ethers';

describe('POST /verify-signature', () => {
  it('returns isValid true and signer for a valid signature', async () => {
    const wallet = Wallet.createRandom();
    const message = 'hello world';
    const signature = await wallet.signMessage(message);

    const res = await request(app)
      .post('/verify-signature')
      .send({ message, signature })
      .expect(200);

    expect(res.body.isValid).toBe(true);
    expect(res.body.signer.toLowerCase()).toBe(wallet.address.toLowerCase());
    expect(res.body.originalMessage).toBe(message);
  });

  it('returns isValid false for a tampered signature', async () => {
    const wallet = Wallet.createRandom();
    const message = 'hello world';
    const validSig = await wallet.signMessage(message);
    // Tamper the signature by flipping the last hex nibble
    const tamperedSig =
      validSig.slice(0, -1) + (validSig.slice(-1) === 'a' ? 'b' : 'a');

    const res = await request(app)
      .post('/verify-signature')
      .send({ message, signature: tamperedSig })
      .expect(200);

    expect(res.body.isValid).toBe(false);
    expect(res.body.signer).toBeNull();
  });

  it('validates payload shape', async () => {
    const res = await request(app)
      .post('/verify-signature')
      .send({})
      .expect(400);

    expect(res.body.error).toBe('Invalid payload');
  });
});


