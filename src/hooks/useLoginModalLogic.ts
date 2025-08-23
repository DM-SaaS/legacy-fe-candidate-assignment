import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoginModal } from './useLoginModal';
import { useEmailAuthentication } from './useEmailAuthentication';
import { useSocialAuthentication } from './useSocialAuthentication';
import { useWalletAuthentication } from './useWalletAuthentication';
import { useMfaAuthentication } from './useMfaAuthentication';

interface UseLoginModalLogicProps {
  onClose: () => void;
}

export const useLoginModalLogic = ({ onClose }: UseLoginModalLogicProps) => {
  const navigate = useNavigate();
  
  const {
    isOtpStep,
    isMfaStep,
    mfaMethod,
    email,
    isLoading,
    error,
    setIsOtpStep,
    setMfaMethod,
    setEmail,
    setIsLoading,
    setError,
    resetState,
    handleBackToEmail,
  } = useLoginModal();

  const handleSuccess = useCallback(() => {
    resetState();
    onClose();
    navigate('/dashboard');
  }, [resetState, onClose, navigate]);

  const handleClose = useCallback(() => {
    resetState();
    onClose();
  }, [resetState, onClose]);

  const emailAuth = useEmailAuthentication({
    setEmail,
    setIsLoading,
    setError,
    setIsOtpStep,
    onSuccess: handleSuccess,
  });

  const socialAuth = useSocialAuthentication({
    onSuccess: handleSuccess,
  });

  const walletAuth = useWalletAuthentication({
    onSuccess: handleSuccess,
  });

  const mfaAuth = useMfaAuthentication({
    setIsLoading,
    setError,
    onSuccess: handleSuccess,
  });

  return {
    // State
    isOtpStep,
    isMfaStep,
    mfaMethod,
    email,
    isLoading,
    error,
    
    // Actions
    setMfaMethod,
    handleBackToEmail,
    handleClose,
    
    // Authentication handlers
    ...emailAuth,
    ...socialAuth,
    ...walletAuth,
    ...mfaAuth,
  };
};
