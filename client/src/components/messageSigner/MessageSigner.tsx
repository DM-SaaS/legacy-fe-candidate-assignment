import React, { useCallback, useEffect, useState } from 'react';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import { verifyMessage } from 'ethers';
import type { SigningHistoryEntry } from './types';
import { safeParse, persist } from '../../utils/storage';
import { useVerifySignature } from '../../api';
import Button from '../ui/Button';
import { useToast } from '../toast/ToastProvider';
import MessageHistory from './MessageHistory';

const STORAGE_KEY = 'signHistory:v1';

function loadHistory(): SigningHistoryEntry[] {
  try {
    return safeParse<SigningHistoryEntry[]>(localStorage.getItem(STORAGE_KEY), []);
  } catch {
    return [];
  }
}

function saveHistory(entries: SigningHistoryEntry[]) {
  persist(STORAGE_KEY, entries.slice(0, 100));
}

export const MessageSigner: React.FC = () => {
  const { primaryWallet } = useDynamicContext();
  const [message, setMessage] = useState('Hello Dynamic!');
  const [signing, setSigning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<SigningHistoryEntry[]>(() => loadHistory());
  const [showHistory, setShowHistory] = useState(false);
  const { push } = useToast();

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  const { mutateAsync: remoteVerify } = useVerifySignature();

  const signAndVerify = useCallback(async () => {
    if (!primaryWallet) return;
    setError(null);
    setSigning(true);
    try {
      const signature: string = await (primaryWallet as any).signMessage(message);

      const recovered = await verifyMessage(message, signature);
      const address = primaryWallet.address;
      const isValid = recovered.toLowerCase() === address.toLowerCase();

      // Backend verification
      const data = await remoteVerify({ message, signature });

      const entry: SigningHistoryEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        message,
        signature,
        signer: data.signer || address,
        isValid: data.isValid && isValid,
        timestamp: Date.now(),
      };
      setHistory((h) => [entry, ...h]);
      push('Message signed & verified', { type: 'success' });
    } catch (e: any) {
      const backendMsg = e?.body?.error || e?.body?.message;
      const msg = backendMsg || e?.message || 'Signing failed';
      setError(msg);
      push(msg, { type: 'error' });
    } finally {
      setSigning(false);
    }
  }, [message, primaryWallet, remoteVerify]);

  if (!primaryWallet) return null;

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-wide text-slate-300">Sign a message</h2>
          {history.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="text-[11px] px-2 h-7"
              onClick={() => setShowHistory((h) => !h)}
            >
              {showHistory ? 'Hide history' : `History (${history.length})`}
            </Button>
          )}
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-900/40 focus-within:ring-2 focus-within:ring-brand-500/60 transition">
          <textarea
            className="w-full bg-transparent rounded-xl p-4 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none h-28 resize-none"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message to sign"
          />
          <div className="px-4 pb-4 flex">
            <Button
              disabled={!message.trim() || signing}
              onClick={signAndVerify}
              loading={signing}
              full
              className="btn-glow"
            >
              {signing ? 'Signing…' : 'Sign & Verify'}
            </Button>
          </div>
        </div>
        {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
      </div>
      {showHistory && (
        <MessageHistory
          items={history}
          onClear={() => setHistory([])}
          onClose={() => setShowHistory(false)}
        />
      )}
    </div>
  );
};

export default MessageSigner;
