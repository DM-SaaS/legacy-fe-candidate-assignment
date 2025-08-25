import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import { verifySignatureRouter } from './routes/verifySignature';

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(',') ?? ['http://localhost:5173'],
    credentials: true
  })
);

app.use('/verify-signature', verifySignatureRouter);

const port = process.env.PORT ?? 4000;

app.listen(port, () => {
  console.log(`Server is listening on http://localhost:${port}`);
});
