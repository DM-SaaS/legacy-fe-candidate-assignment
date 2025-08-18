const express = require('express');
const {
    verifySignature,
} = require('../controllers/signatureController');
const {
    validateSignatureRequest,
} = require('../middleware');

const router = express.Router();

router.post('/verify-signature', validateSignatureRequest, verifySignature);

module.exports = router;
