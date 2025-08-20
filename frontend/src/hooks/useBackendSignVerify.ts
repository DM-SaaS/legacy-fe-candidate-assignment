import { useState } from 'react'
import { SignatureVerification } from '../types'

const API_URL = import.meta.env.VITE_API_URL

export interface BackendSignVerifyResult extends SignatureVerification {
  signature: string
}

export const useBackendSignVerify = () => {
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  /**
   * signAndVerify
   * @param message - The message to sign and verify
   * @param signature - The signature to send to the backend for verification
   */
  const signAndVerify = async (
    message: string,
    signature: string
  ): Promise<BackendSignVerifyResult | null> => {
    setIsProcessing(true)
    setError(null)

    try {
      const response = await fetch(`${API_URL}/verify-signature`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message, signature }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result: BackendSignVerifyResult = await response.json()
      return result
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to sign & verify'
      setError(errorMessage)
      return null
    } finally {
      setIsProcessing(false)
    }
  }

  return {
    signAndVerify,
    isProcessing,
    error,
  }
}
