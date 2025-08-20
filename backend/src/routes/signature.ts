import { Router, Request, Response } from 'express'
import { SignatureVerificationService } from '../services/signatureVerification'
import { validateSignatureRequest, validateContentType, validateSignMessageRequest } from '../middleware/validation'
import { SignatureVerificationRequest } from '../types'
import { signMessageOnServer } from '../services/serverSigner'

const router = Router()

/**
 * POST /verify-signature
 * Verifies an EIP-191 message signature and returns the recovered signer
 */
router.post(
  '/verify-signature',
  validateContentType,
  validateSignatureRequest,
  (req: Request, res: Response) => {
    try {
      const request: SignatureVerificationRequest = req.body
      const result = SignatureVerificationService.verifySignature(request)

      res.status(200).json(result)
    } catch (error) {
      console.error('Signature verification error:', error)
      res.status(500).json({
        error: 'Internal Server Error',
        message: 'Failed to verify signature',
      })
    }
  }
)

/**
 * GET /health
 * Health check endpoint
 */
router.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Web3 Message Verifier API',
  })
})

export default router
