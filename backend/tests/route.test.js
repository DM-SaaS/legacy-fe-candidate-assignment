"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const vitest_1 = require("vitest");
const app_1 = require("../src/app");
const accounts_1 = require("viem/accounts");
(0, vitest_1.describe)('POST /verify-signature', () => {
    (0, vitest_1.it)('verifies a real signature', async () => {
        const account = (0, accounts_1.privateKeyToAccount)('0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa');
        const message = 'test message';
        const signature = await account.signMessage({ message });
        const res = await (0, supertest_1.default)(app_1.app).post('/verify-signature').send({ message, signature, address: account.address });
        (0, vitest_1.expect)(res.status).toBe(200);
        (0, vitest_1.expect)(res.body.isValid).toBe(true);
        (0, vitest_1.expect)(res.body.signer.toLowerCase()).toBe(account.address.toLowerCase());
        (0, vitest_1.expect)(res.body.originalMessage).toBe(message);
    });
});
