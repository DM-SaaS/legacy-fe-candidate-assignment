import { Router, type Request, type Response } from 'express';
import { verifySignature } from '../controllers/signatureController';

const router: Router = Router();

router.post('/', verifySignature);

export default router;
