import { useState, useEffect } from 'react'
import { useDynamicContext } from '@dynamic-labs/sdk-react-core'
import { AuthState } from '../types'

export const useAuth = (): AuthState & { logout: () => Promise<void> } => {
  const { user, handleLogOut } = useDynamicContext()
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    isLoading: true,
  })

  useEffect(() => {
    if (user) {
      const walletAddress = user.verifiedCredentials?.[0]?.address
      setAuthState({
        isAuthenticated: true,
        walletAddress,
        isLoading: false,
      })
    } else {
      setAuthState({
        isAuthenticated: false,
        isLoading: false,
      })
    }
  }, [user])

  const logout = async () => {
    try {
      await handleLogOut()
      setAuthState({
        isAuthenticated: false,
        isLoading: false,
      })
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        error: 'Failed to logout',
      }))
    }
  }

  return {
    ...authState,
    logout,
  }
}
