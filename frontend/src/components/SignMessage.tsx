import { FormEvent, useState } from 'react';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import { verifySignature } from '../lib/api';
import { useLocalHistory } from '../providers/LocalHistoryProvider';

export default function SignMessage() {
  const { primaryWallet } = useDynamicContext();
  const [message, setMessage] = useState('');
  const [result, setResult] = useState<string>('');
  const [working, setWorking] = useState(false);
  const { add } = useLocalHistory();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!primaryWallet) return;

    try {
      setWorking(true);
      const signature = await primaryWallet.signMessage(message);
      if (!signature) {
        setResult('Error signing message.');
        return;
      }
      
      const verify = await verifySignature(message, signature);

      add({ message, signature, address: verify.signer });
      setResult(
        verify.isValid ? `✅ Valid. Signed by ${verify.signer}` : `❌ Invalid signature`
      );
      setMessage('');
    } catch {
      setResult('Error signing or verifying.');
    } finally {
      setWorking(false);
    }
  }

  return (
    <div className="rounded-2xl border border-teal-700/40 bg-gradient-to-br from-teal-900 via-emerald-900 to-cyan-900 p-6 shadow-2xl space-y-4">
      <div className="flex items-center gap-3 mb-2">
        {/* Message SVG Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-teal-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <rect x="3" y="7" width="18" height="10" rx="2" strokeWidth={2} stroke="currentColor" fill="#14b8a6" />
          <path d="M3 7l9 6 9-6" stroke="#fff" strokeWidth={2} fill="none" />
        </svg>
        <h2 className="text-xl font-semibold text-emerald-200">Provide Message To Sign</h2>
      </div>
      {/* Decorative image */}
      <div className="flex justify-center mb-2">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2952/2952386.png"
          alt="Sign Message"
          className="h-12 w-12 rounded-full border-2 border-teal-400 shadow-md bg-white"
        />
      </div>
      <form onSubmit={onSubmit} className="space-y-3">
        <div className="space-y-1">
          <textarea
            rows={3}
            placeholder="Type a message to sign…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl bg-cyan-950 border border-emerald-700/40 px-3 py-2 text-emerald-100 placeholder-cyan-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div className="flex justify-center">
          <button
            type="submit"
            disabled={!primaryWallet || !message.trim() || working}
            className="inline-flex items-center rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 px-3 py-2 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {/* Button icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a5 5 0 00-10 0v2M5 12h14M12 16v4" />
            </svg>
            {working ? 'Signing…' : 'Sign & Verify'}
          </button>
        </div>
      </form>
      {result && (
        <p className="text-sm text-emerald-200 bg-cyan-950 border border-emerald-700/40 rounded-md px-3 py-2 mt-2 flex items-center gap-2">
          {/* Result icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke={result.startsWith('✅') ? "#34d399" : "#f87171"}
          >
            {result.startsWith('✅') ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            )}
          </svg>
          {result}
        </p>
      )}
    </div>
  );
}