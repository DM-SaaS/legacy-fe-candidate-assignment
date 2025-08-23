import { FormEventHandler, useCallback } from 'react';
import { 
  usePromptMfaAuth,
  useAuthenticatePasskeyMFA,
  useMfa 
} from '@dynamic-labs/sdk-react-core';

interface UseMfaAuthenticationProps {
  setIsLoading: (loading: boolean) => void;
  setError: (error: string) => void;
  onSuccess: () => void;
}

export const useMfaAuthentication = ({
  setIsLoading,
  setError,
  onSuccess,
}: UseMfaAuthenticationProps) => {
  const promptMfaAuth = usePromptMfaAuth();
  const authenticatePasskeyMFA = useAuthenticatePasskeyMFA();
  const { authenticateDevice } = useMfa();

  const handleMfaPrompt = useCallback(async () => {
    try {
      setIsLoading(true);
      await promptMfaAuth({
        createMfaToken: true,
      });
      onSuccess();
    } catch (err) {
      setError('MFA authentication failed. Please try again.');
      console.error('MFA prompt error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [promptMfaAuth, setIsLoading, setError, onSuccess]);

  const handlePasskeyMfa = useCallback(async () => {
    try {
      setIsLoading(true);
      await authenticatePasskeyMFA({
        createMfaToken: { singleUse: true },
      });
      onSuccess();
    } catch (err) {
      setError('Passkey authentication failed. Please try again.');
      console.error('Passkey MFA error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [authenticatePasskeyMFA, setIsLoading, setError, onSuccess]);

  const handleTotpMfa: FormEventHandler<HTMLFormElement> = useCallback(
    async (event) => {
      event.preventDefault();
      setIsLoading(true);
      setError('');

      const code = event.currentTarget.totpCode.value;

      try {
        await authenticateDevice({
          code,
          createMfaToken: { singleUse: true },
        });
        onSuccess();
      } catch (err) {
        setError('Invalid authentication code. Please try again.');
        console.error('TOTP MFA error:', err);
      } finally {
        setIsLoading(false);
      }
    },
    [authenticateDevice, setIsLoading, setError, onSuccess]
  );

  return {
    handleMfaPrompt,
    handlePasskeyMfa,
    handleTotpMfa,
  };
};
