"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const zod_1 = require("zod");
const ethers_1 = require("ethers");
const app = (0, express_1.default)();
const port = process.env.PORT || 4000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
const VerifyPayload = zod_1.z.object({
    message: zod_1.z.string().min(1),
    signature: zod_1.z.string().min(1),
});
app.get('/health', (_req, res) => {
    res.json({ ok: true });
});
app.post('/verify-signature', async (req, res) => {
    const parse = VerifyPayload.safeParse(req.body);
    if (!parse.success) {
        return res.status(400).json({ error: 'Invalid payload', details: parse.error.flatten() });
    }
    const { message, signature } = parse.data;
    try {
        const recoveredAddress = ethers_1.ethers.verifyMessage(message, signature);
        // Minimal validation: ensure signature matches recovered address by re-signing is not possible here; verifyMessage is sufficient
        return res.json({ isValid: true, signer: recoveredAddress, originalMessage: message });
    }
    catch (error) {
        return res.json({ isValid: false, signer: null, originalMessage: message });
    }
});
if (require.main === module) {
    app.listen(port, () => {
        console.log(`Backend listening on http://localhost:${port}`);
    });
}
exports.default = app;
//# sourceMappingURL=index.js.map