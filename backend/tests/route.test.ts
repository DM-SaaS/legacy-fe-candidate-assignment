import request from 'supertest';
import { describe, it, expect } from 'vitest';
import { app } from '../src/app';
import { privateKeyToAccount } from 'viem/accounts';

describe('POST /verify-signature', () => {
  it('verifies a real signature', async () => {
    const account = privateKeyToAccount('0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');
    const message = 'test message';
    const signature = await account.signMessage({ message });

    const res = await request(app).post('/verify-signature').send({ message, signature, address: account.address });

    expect(res.status).toBe(200);
    expect(res.body.isValid).toBe(true);
    expect(res.body.signer.toLowerCase()).toBe(account.address.toLowerCase());
    expect(res.body.originalMessage).toBe(message);
  });
});
