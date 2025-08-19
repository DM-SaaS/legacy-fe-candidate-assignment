import { ethers } from 'ethers'
import { SignatureVerificationRequest, SignatureVerificationResponse } from '../types'

export class SignatureVerificationService {
  /**
   * Verifies an EIP-191 message signature and recovers the signer address
   */
  static verifySignature(
    request: SignatureVerificationRequest
  ): SignatureVerificationResponse {
    try {
      const { message, signature } = request

      // Validate input
      if (!message || !signature) {
        throw new Error('Message and signature are required')
      }

      if (typeof message !== 'string' || typeof signature !== 'string') {
        throw new Error('Message and signature must be strings')
      }

      // Verify signature format
      if (!ethers.isHexString(signature, 65)) {
        throw new Error('Invalid signature format')
      }

      // Recover the signer address
      const recoveredAddress = ethers.verifyMessage(message, signature)

      // Verify the recovered address is valid
      if (!ethers.isAddress(recoveredAddress)) {
        throw new Error('Invalid recovered address')
      }

      return {
        isValid: true,
        signer: recoveredAddress,
        originalMessage: message,
      }
    } catch (error) {
      // If verification fails, return invalid result
      return {
        isValid: false,
        signer: '0x0000000000000000000000000000000000000000',
        originalMessage: request.message,
      }
    }
  }

  /**
   * Validates the signature format without performing verification
   */
  static validateSignatureFormat(signature: string): boolean {
    try {
      return ethers.isHexString(signature, 65)
    } catch {
      return false
    }
  }

  /**
   * Validates Ethereum address format
   */
  static validateAddress(address: string): boolean {
    try {
      return ethers.isAddress(address)
    } catch {
      return false
    }
  }
}
