import { Router, Request, Response, NextFunction } from "express";
import { verifySignatureUseCase } from "../domain/usecases/verifySignatureUseCase.js";

const router = Router();

router.post(
  "/verify-signature",
  (req: Request, res: Response, next: NextFunction): void => {
    try {
      const apiResponse = verifySignatureUseCase(req.body);
      res.status(200).json(apiResponse);
    } catch (error) {
      next(error);
    }
  }
);

export default router;
