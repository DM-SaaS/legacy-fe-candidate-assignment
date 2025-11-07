import { Request, Response } from "express";
import { Container, Service } from "typedi";

import { VerifySignatureService } from "./verify-signature.service";

@Service()
export class VerifySignatureController {
  private readonly verifySignatureService: VerifySignatureService;

  constructor() {
    this.verifySignatureService = Container.get(VerifySignatureService);
  }

  /**
   * Verifies the signature for the original message.
   * @param request - The request object
   * @param response - The response object
   */
  verifySignature(request: Request, response: Response) {
    const { message, signature } = request.body;
    const result = this.verifySignatureService.verifySignature(message, signature);
    response.json(result);
  }
}
