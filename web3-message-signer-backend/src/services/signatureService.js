const { ethers } = require('ethers');

class SignatureService {
  static verifySignature(message, signature) {
    try {
      if (typeof message !== 'string') {
        throw new Error('Message must be a string');
      }

      if (!ethers.isHexString(signature)) {
        throw new Error('Invalid signature format');
      }

      const recoveredAddress = ethers.verifyMessage(message, signature);
      
      if (!ethers.isAddress(recoveredAddress)) {
        throw new Error('Invalid recovered address');
      }

      return {
        isValid: true,
        signer: recoveredAddress,
        originalMessage: message
      };
    } catch (error) {
      return {
        isValid: false,
        signer: null,
        originalMessage: message,
        error: error.message
      };
    }
  }

  static verifyPersonalSignature(message, signature, expectedSigner = null) {
    try {
      if (typeof message !== 'string') {
        throw new Error('Message must be a string');
      }

      if (!ethers.isHexString(signature)) {
        throw new Error('Invalid signature format');
      }

      const recoveredAddress = ethers.verifyMessage(message, signature);
      
      if (!ethers.isAddress(recoveredAddress)) {
        throw new Error('Invalid recovered address');
      }

      if (expectedSigner && recoveredAddress.toLowerCase() !== expectedSigner.toLowerCase()) {
        return {
          isValid: false,
          signer: null,
          originalMessage: message,
          error: 'Signature does not match the expected signer'
        };
      }

      return {
        isValid: true,
        signer: recoveredAddress,
        originalMessage: message
      };
    } catch (error) {
      return {
        isValid: false,
        signer: null,
        originalMessage: message,
        error: error.message
      };
    }
  }

  static getChecksumAddress(address) {
    try {
      return ethers.getAddress(address);
    } catch (error) {
      throw new Error('Invalid address format');
    }
  }

  static isValidAddress(address) {
    return ethers.isAddress(address);
  }
}

module.exports = SignatureService; 