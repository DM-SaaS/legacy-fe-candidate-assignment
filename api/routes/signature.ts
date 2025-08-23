import { Router, type Router as ExpressRouter } from 'express';
import { verifySignature } from '../controllers/signatureController.js';
import { signatureVerificationLimiter } from '../middlewares/rateLimiter.js';

const router: ExpressRouter = Router();

// POST /api/verify-signature - with specific rate limiting
router.post('/verify-signature', signatureVerificationLimiter, verifySignature);

export default router;
