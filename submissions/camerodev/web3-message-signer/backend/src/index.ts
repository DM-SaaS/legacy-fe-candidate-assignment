import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import verifyRoute from './routes/verify.js';

dotenv.config();

const app = express();
app.use(express.json());

const origin = process.env.CORS_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin }));

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api', verifyRoute);

const PORT = Number(process.env.PORT || 4000);
app.listen(PORT, () => {
  console.log(`Verifier API listening on http://localhost:${PORT}`);
});