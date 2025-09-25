import axios from 'axios';
import { useState } from 'react';
import type { MessageCardProps } from '../types';

export default function MessageCard({ connected, message, setMessage, wallet, history, saveHistory }: MessageCardProps) {
  const backendUrl = import.meta.env.VITE_BACKEND_URL as string;
  const [signature, setSignature] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  async function handleSign() {
    if (!wallet) return;
    const sig = await wallet.signMessage(message);
    setSignature(sig);
    setResult(null);
    saveHistory([{ message, signature: sig }, ...history]);
  }

  async function handleVerify() {
    if (!signature) return;
    setLoading(true);
    try {
      const res = await axios.post(`${backendUrl}/verify-signature`, { message, signature });
      setResult(res.data);
      const next = [{ message, signature, isValid: res.data.isValid, signer: res.data.signer }, ...history];
      saveHistory(next);
    } catch (e: any) {
      setResult({ error: e?.message || 'Verification failed' });
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(null), 1200);
    } catch (_) {
    }
  }

  return (
    <section className="rounded-xl border border-white/10 bg-white/5 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur">
      <div className="space-y-3">
        <label className="block text-sm text-gray-300">Message</label>
        <textarea
          className="w-full resize-none rounded-lg bg-black/30 border border-white/10 p-3 outline-none focus:border-indigo-500/80"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message to sign"
        />
        <div className="flex flex-wrap gap-3">
          <button
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500 disabled:pointer-events-none disabled:opacity-50"
            onClick={handleSign}
            disabled={!connected}
          >
            Sign Message
          </button>
          <button
            className="rounded-md bg-teal-600 px-4 py-2 text-sm font-medium hover:bg-teal-500 disabled:pointer-events-none disabled:opacity-50"
            onClick={handleVerify}
            disabled={!signature || loading}
          >
            {loading ? 'Verifying…' : 'Verify Signature'}
          </button>
          {signature && (
            <button
              className="rounded-md border border-white/15 bg-white/10 px-3 py-2 text-xs hover:bg-white/15"
              onClick={() => handleCopy(signature, 'signature')}
            >
              {copied === 'signature' ? 'Copied!' : 'Copy signature'}
            </button>
          )}
        </div>

        {signature && (
          <div className="text-xs break-all text-gray-300">
            <span className="font-mono">Signature:</span> {signature}
          </div>
        )}

        {result && (
          <div className="mt-2 text-sm">
            {result.error ? (
              <div className="rounded-md border border-red-500/30 bg-red-500/10 p-3 text-red-200">
                {String(result.error)}
              </div>
            ) : (
              <div className="space-y-2 rounded-md border border-white/10 bg-black/20 p-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className={`h-2 w-2 rounded-full ${result.isValid ? 'bg-emerald-400' : 'bg-red-400'}`} />
                  <span className="text-gray-300">
                    Valid: <span className="font-medium">{String(result.isValid)}</span>
                  </span>
                </div>
                <div className="break-all">
                  <span className="text-gray-400">Signer:</span> {result.signer}
                  {result.signer && (
                    <button
                      className="ml-2 inline-flex rounded border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] hover:bg-white/15"
                      onClick={() => handleCopy(result.signer, 'signer')}
                    >
                      {copied === 'signer' ? 'Copied!' : 'Copy'}
                    </button>
                  )}
                </div>
                <div className="break-all">
                  <span className="text-gray-400">Message:</span> {result.originalMessage}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
