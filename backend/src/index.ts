import express, { Request, Response } from "express";
import cors from "cors";

import signatureRouter from "@/routes/signature";

const app = express();
const PORT = process.env.PORT || 5000;


// Enable CORS for all routes
app.use(cors());

// Enable parsing JSON
app.use(express.json());

// Routes
app.use("/signature", signatureRouter);

// Health check
app.get("/", (req: Request, res: Response) => {
  res.send("API is running!");
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
