"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const accounts_1 = require("viem/accounts");
const viem_1 = require("viem");
(0, vitest_1.describe)('recoverMessageAddress', () => {
    (0, vitest_1.it)('recovers the signer for a signed message', async () => {
        const account = (0, accounts_1.privateKeyToAccount)('0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');
        const message = 'hello world';
        const signature = await account.signMessage({ message });
        const recovered = await (0, viem_1.recoverMessageAddress)({ message, signature });
        (0, vitest_1.expect)(recovered.toLowerCase()).toBe(account.address.toLowerCase());
    });
});
