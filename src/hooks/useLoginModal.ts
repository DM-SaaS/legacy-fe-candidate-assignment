import { useState } from 'react';

export interface LoginModalState {
  isOtpStep: boolean;
  isMfaStep: boolean;
  mfaMethod: 'totp' | 'passkey' | null;
  email: string;
  isLoading: boolean;
  error: string;
}

export interface LoginModalActions {
  setIsOtpStep: (value: boolean) => void;
  setIsMfaStep: (value: boolean) => void;
  setMfaMethod: (method: 'totp' | 'passkey' | null) => void;
  setEmail: (email: string) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string) => void;
  resetState: () => void;
  handleBackToEmail: () => void;
}

export const useLoginModal = (): LoginModalState & LoginModalActions => {
  const [isOtpStep, setIsOtpStep] = useState(false);
  const [isMfaStep, setIsMfaStep] = useState(false);
  const [mfaMethod, setMfaMethod] = useState<'totp' | 'passkey' | null>(null);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const resetState = () => {
    setIsOtpStep(false);
    setIsMfaStep(false);
    setMfaMethod(null);
    setEmail('');
    setError('');
  };

  const handleBackToEmail = () => {
    setIsOtpStep(false);
    setIsMfaStep(false);
    setMfaMethod(null);
    setError('');
  };

  return {
    // State
    isOtpStep,
    isMfaStep,
    mfaMethod,
    email,
    isLoading,
    error,
    // Actions
    setIsOtpStep,
    setIsMfaStep,
    setMfaMethod,
    setEmail,
    setIsLoading,
    setError,
    resetState,
    handleBackToEmail,
  };
};
