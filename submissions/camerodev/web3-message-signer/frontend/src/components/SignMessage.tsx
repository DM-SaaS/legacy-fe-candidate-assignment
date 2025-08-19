import { FormEvent, useEffect, useState } from 'react';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import { verifySignature, type VerifyResponse } from '../lib/api';

export default function SignMessage() {
  const { primaryWallet } = useDynamicContext();

  const [message, setMessage] = useState<string>('Hi!');
  const [busy, setBusy] = useState<boolean>(false);
  const [result, setResult] = useState<VerifyResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const last = localStorage.getItem('signer:lastMessage');
    if (last) setMessage(last);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!primaryWallet) {
      alert('No wallet. Create or connect first.');
      return;
    }

    const msg = message.trim();
    if (!msg) {
      setError('Please enter a message to sign.');
      return;
    }

    try {
      setBusy(true);

      const signature = await primaryWallet.signMessage(msg);
      if (!signature) throw new Error('No signature returned from wallet');

      const entry = {
        ts: Date.now(),
        address: primaryWallet.address ?? '',
        message: msg,
        signature,
      };
      const prev = JSON.parse(localStorage.getItem('signer:history') || '[]');
      const next = [entry, ...(Array.isArray(prev) ? prev : [])].slice(0, 50);
      localStorage.setItem('signer:history', JSON.stringify(next));
      localStorage.setItem('signer:lastMessage', msg);

      window.dispatchEvent(new CustomEvent('signer:history-changed'));

      const verified = await verifySignature({ message: msg, signature });
      setResult(verified);
    } catch (err: unknown) {
      const msg =
        (err as any)?.message ??
        (typeof err === 'string' ? err : 'Failed to sign or verify');
      console.error('sign/verify error:', err);
      setError(msg);
      // alert(msg);
    } finally {
      setBusy(false);
    }
  }

  const disabled = busy || !primaryWallet || !message.trim();

  return (
    <div>
      <form onSubmit={onSubmit}>
        <label>Message</label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <div style={{ marginTop: 10 }}>
          <button className="btn" disabled={disabled}>
            {busy ? 'Signing…' : 'Sign & Verify'}
          </button>
        </div>
      </form>

      {error && (
        <p style={{ color: '#ff7676', marginTop: 10 }}>
          {error}
        </p>
      )}

      {result && (
        <div style={{ marginTop: 10 }}>
          <p>
            Backend says:{' '}
            <strong>{result.isValid ? 'Valid' : 'Invalid'}</strong>
          </p>
          <p>Signer: <code>{result.signer ?? '—'}</code></p>
          <p>Original: <code>{result.originalMessage}</code></p>
        </div>
      )}
    </div>
  );
}
