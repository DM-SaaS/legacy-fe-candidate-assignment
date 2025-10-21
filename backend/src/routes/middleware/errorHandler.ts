import { ZodError } from "zod";
import type { Request, Response, NextFunction } from "express";
import { InvalidSignatureError } from "../../domain/errors/InvalidSignatureError.js";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  /* eslint-disable @typescript-eslint/no-unused-vars */
  _next: NextFunction
): void {
  if (err instanceof ZodError) {
    res.status(400).json({
      error: "Invalid data",
      details: err.issues?.[0]?.message ?? "Validation error",
    });
    return;
  }

  if (err instanceof InvalidSignatureError) {
    res.status(400).json({
      error: "Invalid signature",
      details: err.message || "The provided signature is invalid",
    });
    return;
  }

  console.error("Unhandled error:", err);
  res.status(500).json({
    error: "Internal server error",
    details: "An unexpected error occurred",
  });
}
