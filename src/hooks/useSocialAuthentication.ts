import { useCallback } from 'react';
import { useSocialAccounts } from '@dynamic-labs/sdk-react-core';
import { ProviderEnum } from '@dynamic-labs/types';

interface UseSocialAuthenticationProps {
  onSuccess: () => void;
}

export const useSocialAuthentication = ({ onSuccess }: UseSocialAuthenticationProps) => {
  const { signInWithSocialAccount, isProcessing: socialProcessing, error: socialError } = useSocialAccounts();

  const handleSocialSignIn = useCallback(
    async (provider: ProviderEnum) => {
      try {
        if (!signInWithSocialAccount) {
          return;
        }
        
        await signInWithSocialAccount(provider);
        onSuccess();
      } catch (err: any) {
        // If the error is "User is already logged in", we should redirect to dashboard
        if (err.message && err.message.includes('User is already logged in')) {
          onSuccess();
        }
      }
    },
    [signInWithSocialAccount, onSuccess]
  );

  return {
    handleSocialSignIn,
    socialProcessing,
    socialError,
  };
};
