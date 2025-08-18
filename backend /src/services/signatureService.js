const { ethers } = require('ethers');

class SignatureService {
    async verifySignature(message, signature) {
        try {
            // Create the message hash that was signed (with Ethereum prefix)
            const messageHash = ethers.utils.hashMessage(message);

            // Recover the address from the signature
            const recoveredAddress = ethers.utils.verifyMessage(message, signature);

            // Additional validation: ensure the recovered address is valid
            if (!ethers.utils.isAddress(recoveredAddress)) {
                throw new Error('Invalid recovered address');
            }

            return {
                isValid: true,
                signer: recoveredAddress.toLowerCase(),
                messageHash,
                recoveredAt: new Date().toISOString()
            };
        } catch (error) {
            console.error('Signature verification error:', error.message);
            return {
                isValid: false,
                error: error.message,
                signer: null,
                messageHash: null
            };
        }
    }
}

const signatureService = new SignatureService();

module.exports = {
    SignatureService,
    signatureService
};
