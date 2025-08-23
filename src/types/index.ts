import { UserProfile } from '@dynamic-labs/sdk-react-core';

export interface SignedMessage {
  id: string;
  message: string;
  signature: string;
  timestamp: number;
  signer?: string;
  isValid?: boolean;
}

export interface VerificationRequest {
  message: string;
  signature: string;
}

export interface VerificationResponse {
  isValid: boolean;
  signer: string;
  originalMessage: string;
}

export interface WalletInfo {
  address: string;
  isConnected: boolean;
}

// Component Props Types
export interface WalletData {
  user: UserProfile | undefined;
  isAuthenticated: boolean;
  address: string | undefined;
  isConnected: boolean;
  isLoading: boolean;
  formattedAddress: string;
  signMessage: (message: string) => Promise<{ signature: string; messageId: string } | null>;
  isSigningMessage: boolean;
  signedMessages: SignedMessage[];
  updateMessageVerification: (messageId: string, isValid: boolean, verifiedBy?: string) => void;
  clearHistory: () => void;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error?: Error }>;
}

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  text?: string;
  className?: string;
}

export interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface MessageHistoryProps {
  walletData: WalletData;
}

export interface MessageSigningFormProps {
  walletData: WalletData;
}

// Enums
export enum VerificationStatus {
  PENDING = 'pending',
  VALID = 'valid',
  INVALID = 'invalid'
}
