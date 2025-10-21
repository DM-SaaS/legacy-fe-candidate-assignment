import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import verifySignatureRoutes from "./routes/verifySignature.js";
import { getNonceRouter } from "./routes/getNonce.js";
import { errorHandler } from "./routes/middleware/errorHandler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

app.use("/", getNonceRouter);
app.use("/", verifySignatureRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`GET /nonce - Get signing nonce`);
  console.log(`POST /verify-signature - Verify message signatures`);
});

export default app;
