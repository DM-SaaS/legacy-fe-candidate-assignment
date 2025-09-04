import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { router as signatureRouter } from './routes/verifySignature.js';

const app = express();
app.use(express.json());

const allowedOrigin = process.env.CORS_ORIGIN || 'http://localhost:3000';
app.use(cors({ origin: allowedOrigin }));

app.get('/health', (_, res) => res.json({ ok: true }));
app.use('/', signatureRouter);

const PORT = Number(process.env.PORT || 4000);
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));