export interface SignatureVerification {
  isValid: boolean
  signer: string
  originalMessage: string
}

export interface BackendSignVerify extends SignatureVerification {
  signature: string
}

export interface MessageHistory {
  id: string
  message: string
  signature: string
  timestamp: number
  verification?: SignatureVerification
}

export interface AuthState {
  isAuthenticated: boolean
  walletAddress?: string
  isLoading: boolean
  error?: string
}
