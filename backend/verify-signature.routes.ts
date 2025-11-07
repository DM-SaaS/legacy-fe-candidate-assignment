import "reflect-metadata";
import { Express } from "express";
import { Container } from "typedi";

import { VerifySignatureController } from "./verify-signature.controller";

/**
 * Registers the verify signature routes.
 * @param app - The express app
 */
export const verifySignatureRoutes = (app: Express): void => {
  const verifySignatureController = Container.get(VerifySignatureController);

  /* Routes */
  app.post("/verify-signature", verifySignatureController.verifySignature.bind(verifySignatureController));
};
