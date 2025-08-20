import { useState } from 'react'
import { useDynamicContext } from '@dynamic-labs/sdk-react-core'

export const useMessageSigning = () => {
  const { primaryWallet } = useDynamicContext()
  const [isSigning, setIsSigning] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const signMessage = async (message: string): Promise<string | null> => {
    if (!primaryWallet) {
      setError('No wallet connected')
      return null
    }

    setIsSigning(true)
    setError(null)

    try {
      // Try to use the signMessage method directly on the wallet if available
      if (typeof primaryWallet.signMessage === 'function') {
        const signature = await primaryWallet.signMessage(message)
        return signature
      }
      // Fallback: try connector.signMessage if available
      if (
        primaryWallet.connector &&
        typeof primaryWallet.connector.signMessage === 'function'
      ) {
        const signature = await primaryWallet.connector.signMessage(message)
        return signature
      }
      // If neither method exists, throw an error
      setError('signMessage method not available on wallet')
      return null
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to sign message'
      setError(errorMessage)
      return null
    } finally {
      setIsSigning(false)
    }
  }

  return {
    signMessage,
    isSigning,
    error,
  }
}
