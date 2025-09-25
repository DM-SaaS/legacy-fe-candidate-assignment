"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const index_1 = __importDefault(require("../src/index"));
const ethers_1 = require("ethers");
describe('POST /verify-signature', () => {
    it('returns isValid true and signer for a valid signature', async () => {
        const wallet = ethers_1.Wallet.createRandom();
        const message = 'hello world';
        const signature = await wallet.signMessage(message);
        const res = await (0, supertest_1.default)(index_1.default)
            .post('/verify-signature')
            .send({ message, signature })
            .expect(200);
        expect(res.body.isValid).toBe(true);
        expect(res.body.signer.toLowerCase()).toBe(wallet.address.toLowerCase());
        expect(res.body.originalMessage).toBe(message);
    });
    it('returns isValid false for an invalid signature', async () => {
        const wallet = ethers_1.Wallet.createRandom();
        const message = 'hello world';
        const signature = await wallet.signMessage('different message');
        const res = await (0, supertest_1.default)(index_1.default)
            .post('/verify-signature')
            .send({ message, signature })
            .expect(200);
        expect(res.body.isValid).toBe(false);
        expect(res.body.signer).toBeNull();
    });
    it('validates payload shape', async () => {
        const res = await (0, supertest_1.default)(index_1.default)
            .post('/verify-signature')
            .send({})
            .expect(400);
        expect(res.body.error).toBe('Invalid payload');
    });
});
//# sourceMappingURL=verifySignature.test.js.map