import { useState } from 'react'
import { SignatureVerification } from '../types'

const API_URL = import.meta.env.VITE_API_URL

export const useSignatureVerification = () => {
  const [isVerifying, setIsVerifying] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const verifySignature = async (
    message: string,
    signature: string
  ): Promise<SignatureVerification | null> => {
    setIsVerifying(true)
    setError(null)

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message, signature }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result: SignatureVerification = await response.json()
      return result
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to verify signature'
      setError(errorMessage)
      return null
    } finally {
      setIsVerifying(false)
    }
  }

  return {
    verifySignature,
    isVerifying,
    error,
  }
}
