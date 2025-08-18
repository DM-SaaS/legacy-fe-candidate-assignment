import { Router, Request, Response } from "express";

import { verifySignature } from "@/services/signature";

const router = Router();

router.post("/verify-signature", async (req: Request, res: Response) => {
  try {
    const { message, signature } = req.body;

    if (!message || !signature) {
      return res
        .status(400)
        .json({ error: "message and signature are required" });
    }

    const result = verifySignature(message, signature);

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(400).json({ isValid: false, error: "Invalid signature" });
  }
});

export default router;
