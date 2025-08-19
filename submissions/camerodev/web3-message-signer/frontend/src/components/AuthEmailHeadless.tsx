import { FormEvent, useState } from 'react';
import { useConnectWithOtp } from '@dynamic-labs/sdk-react-core';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';

export default function AuthEmailHeadless() {
  const { user } = useDynamicContext();
  const { connectWithEmail, verifyOneTimePassword } = useConnectWithOtp();

  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [step, setStep] = useState<'enterEmail' | 'enterOtp' | 'done'>(user ? 'done' : 'enterEmail');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSend(e: FormEvent) {
    e.preventDefault();
    setError(null); setLoading(true);
    try {
      await connectWithEmail(email);
      setStep('enterOtp');
    } catch (err: any) {
      setError(err?.message ?? 'Failed to send code');
    } finally { setLoading(false); }
  }

  async function onVerify(e: FormEvent) {
    e.preventDefault();
    setError(null); setLoading(true);
    try {
      await verifyOneTimePassword(token);
      setStep('done');
    } catch (err: any) {
      setError(err?.message ?? 'Invalid code');
    } finally { setLoading(false); }
  }

  if (step === 'done') return <p>Logged in as <code>{user?.email ?? email}</code></p>;

  return (
    <div>
      {step === 'enterEmail' && (
        <form onSubmit={onSend}>
          <label>Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          <div style={{ marginTop: 10 }}>
            <button className="btn" disabled={loading}>{loading ? 'Sending…' : 'Send Code'}</button>
          </div>
          {error && <p style={{ color: '#ff7676' }}>{error}</p>}
        </form>
      )}

      {step === 'enterOtp' && (
        <form onSubmit={onVerify}>
          <label>Enter the code sent to <code>{email}</code></label>
          <input inputMode="numeric" pattern="[0-9]*" required value={token} onChange={(e) => setToken(e.target.value)} placeholder="123456" />
          <div style={{ marginTop: 10 }}>
            <button className="btn" disabled={loading}>{loading ? 'Verifying…' : 'Verify'}</button>
            <button type="button" className="btn secondary" style={{ marginLeft: 8 }} onClick={() => setStep('enterEmail')}>Back</button>
          </div>
          {error && <p style={{ color: '#ff7676' }}>{error}</p>}
        </form>
      )}
    </div>
  );
}