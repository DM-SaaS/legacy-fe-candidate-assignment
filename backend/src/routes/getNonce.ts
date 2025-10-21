import express from "express";
import { generateNonceUseCase } from "../domain/usecases/generateNonceUseCase.js";

export const getNonceRouter = express.Router();

getNonceRouter.get("/nonce", (_req, res, next) => {
  try {
    const response = generateNonceUseCase();
    res.json(response);
  } catch (error) {
    next(error);
  }
});
