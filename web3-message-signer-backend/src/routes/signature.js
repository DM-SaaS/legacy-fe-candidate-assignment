const express = require('express');
const { body } = require('express-validator');
const SignatureController = require('../controllers/signatureController');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

router.post('/verify', [
  body('message')
    .isString()
    .withMessage('Message must be a string')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ min: 1, max: 10000 })
    .withMessage('Message must be between 1 and 10000 characters'),
  
  body('signature')
    .trim()
    .notEmpty()
    .withMessage('Signature is required')
    .matches(/^0x[a-fA-F0-9]{130}$/)
    .withMessage('Signature must be a valid Ethereum signature (0x + 130 hex characters)'),
  
  body('expectedSigner')
    .custom((value) => {
      if (!value || value === '') {
        throw new Error('Expected signer address is required');
      }
      if (typeof value !== 'string') {
        throw new Error('Expected signer must be a string');
      }
      const trimmed = value.trim();
      if (trimmed === '') {
        throw new Error('Expected signer address cannot be empty');
      }
      if (!/^0x[a-fA-F0-9]{40}$/.test(trimmed)) {
        throw new Error('Expected signer must be a valid Ethereum address (0x + 40 hex characters)');
      }
      return true;
    }),
  
  validateRequest
], SignatureController.verifySignature);

router.get('/stats', SignatureController.getStats);

module.exports = router; 