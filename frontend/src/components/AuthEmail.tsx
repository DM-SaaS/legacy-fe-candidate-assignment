import { FC, useEffect, useState } from 'react';
import {
  useConnectWithOtp,
  useIsLoggedIn,
  useDynamicContext,
  useRefreshUser,
} from '@dynamic-labs/sdk-react-core';
import { useNavigate } from 'react-router-dom';

type Props = { environmentId: string };
const AuthEmail: FC<Props> = ({ environmentId: _envId }) => {
  const { connectWithEmail, verifyOneTimePassword } = useConnectWithOtp();
  const isLoggedIn = useIsLoggedIn();
  const { sdkHasLoaded } = useDynamicContext();
  const refresh = useRefreshUser();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'enterEmail' | 'enterCode'>('enterEmail');
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (sdkHasLoaded && isLoggedIn) {
      navigate('/', { replace: true });
    }
  }, [sdkHasLoaded, isLoggedIn, navigate]);

  const handleSend = async () => {
    setError(null);
    setIsSending(true);
    try {
      await connectWithEmail(email);
      setStep('enterCode');
    } catch (e: any) {
      setError(e?.message ?? 'Failed to send code');
    } finally {
      setIsSending(false);
    }
  };

  const handleVerify = async () => {
    setError(null);
    setIsVerifying(true);
    try {
      const cleanedPassword = code.replace(/\u200B/g, '').replace(/\s/g, '').trim();
      await verifyOneTimePassword(cleanedPassword);
      await refresh();
      navigate('/', { replace: true });
    } catch (e: any) {
      setError(e?.message ?? 'Verification failed');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="rounded-2xl border p-6 bg-white/70 shadow space-y-3">
      <h2 className="text-xl font-semibold">Sign in with Email</h2>

      {step === 'enterEmail' && (
        <>
          <input
            className="input"
            type="email"
            placeholder="Please enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="flex gap-2">
            <button
              className="btn btn-primary"
              disabled={!email || isSending}
              onClick={handleSend}
            >
              {isSending ? 'Sending…' : 'Send code'}
            </button>
          </div>
        </>
      )}

      {step === 'enterCode' && (
        <>
          <label className="text-sm font-medium">Enter Code</label>
          <input
            className="input"
            type="text"
            inputMode="numeric"
            placeholder="6-digit code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <div className="flex gap-2">
            <button
              className="btn btn-primary"
              disabled={!code || isVerifying}
              onClick={handleVerify}
            >
              {isVerifying ? 'Verifying…' : 'Verify & sign in'}
            </button>
            <button
              className="btn"
              disabled={isSending}
              onClick={handleSend}
              title="Resend code"
            >
              Resend
            </button>
          </div>
        </>
      )}

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default AuthEmail;