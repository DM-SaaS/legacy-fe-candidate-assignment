const { signatureService } = require('../services/signatureService');

const verifySignature = async (req, res) => {
    try {
        const { message, signature } = req.body;

        console.log('Verifying signature for message:', message.substring(0, 50) + '...');

        const result = await signatureService.verifySignature(message, signature);

        const response = {
            isValid: result.isValid,
            signer: result.signer,
            originalMessage: message,
            timestamp: new Date().toISOString(),
            ...(result.error && { error: result.error }),
            ...(result.messageHash && { messageHash: result.messageHash })
        };

        // Log successful verifications
        if (result.isValid) {
            console.log(`Valid signature from ${result.signer}`);
        } else {
            console.log(`Invalid signature: ${result.error}`);
        }

        res.json(response);
    } catch (error) {
        console.error('Unexpected error in /verify-signature:', error);
        res.status(500).json({
            error: 'Internal server error during signature verification',
            timestamp: new Date().toISOString()
        });
    }
};

module.exports = {
    verifySignature,
};
