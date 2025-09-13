import React, { useState, FormEvent, useEffect } from 'react';
import { useDynamicContext, useConnectWithOtp } from '@dynamic-labs/sdk-react-core';
import Button from '../ui/Button';
import Input from '../ui/Input';
import OtpCodeInputs from './OtpCodeInputs';

interface HeadlessEmailAuthProps {
  hideWhenAuthenticated?: boolean;
  onAuthenticated?: () => void;
}

const HeadlessEmailAuth: React.FC<HeadlessEmailAuthProps> = ({
  hideWhenAuthenticated,
  onAuthenticated,
}) => {
  const { user, primaryWallet, handleLogOut } = useDynamicContext();
  const isAuthenticated = !!user;
  const { connectWithEmail, verifyOneTimePassword } = useConnectWithOtp();
  const [email, setEmail] = useState('');
  const [otpDigits, setOtpDigits] = useState<string[]>(Array(6).fill(''));
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated && onAuthenticated) onAuthenticated();
  }, [isAuthenticated, onAuthenticated]);

  const handleSendOtp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setError('');
      await connectWithEmail(email);
      setIsOtpSent(true);
    } catch (err) {
      setError('Failed to send OTP');
      console.error('Failed to send OTP:', err);
    }
  };

  const submitCode = async () => {
    if (submitting) return;
    const code = otpDigits.join('');
    if (code.length !== 6) return;
    try {
      setSubmitting(true);
      setError('');
      await verifyOneTimePassword(code);
      setIsOtpSent(false);
      setEmail('');
      setOtpDigits(Array(6).fill(''));
    } catch (err) {
      setError('Failed to verify OTP');
      console.error('Failed to verify OTP:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await submitCode();
  };

  if (isAuthenticated && hideWhenAuthenticated) return null;

  if (isAuthenticated && user) {
    return (
      <div className="space-y-3">
        <h2 className="text-sm font-semibold tracking-wide text-slate-200">Session</h2>
        <div className="text-xs space-y-1 text-slate-400">
          {primaryWallet && (
            <p>
              Wallet: {primaryWallet.address.slice(0, 6)}...{primaryWallet.address.slice(-4)}
            </p>
          )}
          {user.email && <p>Email: {user.email}</p>}
        </div>
        <Button onClick={() => handleLogOut?.()} variant="danger" size="sm" className="mt-2 w-full">
          Disconnect
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {!isOtpSent ? (
        <form onSubmit={handleSendOtp} className="space-y-3">
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Button type="submit" full>
            Send Code
          </Button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <p className="text-[11px] text-slate-400 text-center">
            Code sent to <span className="text-slate-300">{email}</span>
          </p>
          <OtpCodeInputs
            value={otpDigits}
            onChange={(digits) => setOtpDigits(digits)}
            disabled={submitting}
            onComplete={() => submitCode()}
          />
          <div className="flex gap-2">
            <Button
              type="submit"
              className="flex-1"
              full
              disabled={otpDigits.some((d) => !d) || submitting}
              loading={submitting}
            >
              Verify
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={() => {
                setIsOtpSent(false);
                setOtpDigits(Array(6).fill(''));
              }}
              disabled={submitting}
            >
              Back
            </Button>
          </div>
        </form>
      )}
      {error && <p className="text-[11px] text-rose-400 font-medium">{error}</p>}
    </div>
  );
};

export default HeadlessEmailAuth;
