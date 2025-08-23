import { FormEventHandler, useCallback } from 'react';
import { useConnectWithOtp } from '@dynamic-labs/sdk-react-core';

interface UseEmailAuthenticationProps {
  setEmail: (email: string) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string) => void;
  setIsOtpStep: (step: boolean) => void;
  onSuccess: () => void;
}

export const useEmailAuthentication = ({
  setEmail,
  setIsLoading,
  setError,
  setIsOtpStep,
  onSuccess,
}: UseEmailAuthenticationProps) => {
  const { connectWithEmail, verifyOneTimePassword } = useConnectWithOtp();

  const handleEmailSubmit: FormEventHandler<HTMLFormElement> = useCallback(
    async (event) => {
      event.preventDefault();
      setIsLoading(true);
      setError('');

      const emailValue = event.currentTarget.email.value;
      setEmail(emailValue);

      try {
        await connectWithEmail(emailValue);
        setIsOtpStep(true);
      } catch (err) {
        setError('Failed to send OTP. Please try again.');
        console.error('Email connection error:', err);
      } finally {
        setIsLoading(false);
      }
    },
    [connectWithEmail, setEmail, setIsLoading, setError, setIsOtpStep]
  );

  const handleOtpSubmit: FormEventHandler<HTMLFormElement> = useCallback(
    async (event) => {
      event.preventDefault();
      setIsLoading(true);
      setError('');

      const otp = event.currentTarget.otp.value;

      try {
        await verifyOneTimePassword(otp);
        onSuccess();
      } catch (err) {
        setError('Invalid OTP. Please try again.');
        console.error('OTP verification error:', err);
      } finally {
        setIsLoading(false);
      }
    },
    [verifyOneTimePassword, setIsLoading, setError, onSuccess]
  );

  return {
    handleEmailSubmit,
    handleOtpSubmit,
  };
};
