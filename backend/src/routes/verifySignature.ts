import { Router } from 'express';
import { verifySignature } from "../controllers/signatureController";

export const verifySignatureRouter = Router();

verifySignatureRouter.post('/', verifySignature);
