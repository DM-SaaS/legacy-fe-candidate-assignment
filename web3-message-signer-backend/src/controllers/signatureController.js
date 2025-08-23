const SignatureService = require('../services/signatureService');
const { validationResult } = require('express-validator');

class SignatureController {
  static async verifySignature(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          error: 'Validation failed',
          details: errors.array()
        });
      }

      const { message, signature, expectedSigner } = req.body;

      console.log('Received request:', {
        message: message,
        signature: signature ? signature.substring(0, 20) + '...' : 'undefined',
        expectedSigner: expectedSigner,
        expectedSignerType: typeof expectedSigner,
        expectedSignerLength: expectedSigner ? expectedSigner.length : 'undefined'
      });

      if (!expectedSigner) {
        return res.status(400).json({
          success: false,
          error: 'Expected signer is required for signature verification',
          details: {
            isValid: false,
            signer: null,
            originalMessage: message,
            error: 'Please provide the expected signer address'
          }
        });
      }

      const result = SignatureService.verifyPersonalSignature(message, signature, expectedSigner);

      if (result.isValid) {
        const checksummedAddress = SignatureService.getChecksumAddress(result.signer);
        
        return res.status(200).json({
          success: true,
          data: {
            isValid: true,
            signer: checksummedAddress,
            originalMessage: result.originalMessage,
            verifiedAt: new Date().toISOString()
          }
        });
      } else {
        return res.status(400).json({
          success: false,
          error: 'Invalid signature',
          details: {
            isValid: false,
            signer: null,
            originalMessage: result.originalMessage,
            error: result.error
          }
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: 'Internal server error',
        message: 'An unexpected error occurred while verifying the signature'
      });
    }
  }

  static async getStats(req, res) {
    try {
      return res.status(200).json({
        success: true,
        data: {
          service: 'Web3 Message Signer & Verifier',
          version: '1.0.0',
          status: 'operational',
          timestamp: new Date().toISOString()
        }
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: 'Internal server error',
        message: 'An unexpected error occurred while retrieving statistics'
      });
    }
  }
}

module.exports = SignatureController; 