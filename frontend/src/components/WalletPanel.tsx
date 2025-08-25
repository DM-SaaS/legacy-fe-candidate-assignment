import { FC, useEffect, useMemo, useState } from 'react';
import {
  useDynamicContext,
  useUserWallets,
  useEmbeddedWallet,
  useRefreshUser,
} from '@dynamic-labs/sdk-react-core';
import { api } from '../lib/api';

type History = {
  message: string;
  signature: string;
  createdAt: string;
  signer: string;
};

const STORAGE_KEY = (address: string) => `signed-history:${address.toLowerCase()}`;

const WalletPanel: FC = () => {
  const { sdkHasLoaded, user, primaryWallet } = useDynamicContext();

  const { userHasEmbeddedWallet, createEmbeddedWallet } = useEmbeddedWallet();
  const refresh = useRefreshUser();
  const userWallets = useUserWallets();

  const [walletReady, setWalletReady] = useState(false);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [serverResult, setServerResult] = useState<any | null>(null);
  const [history, setHistory] = useState<History[]>([]);
  const [walletError, setWalletError] = useState<string | null>(null);

  const embedded = useMemo(
    () => userWallets.find(w => (w as any)?.type === 'embedded' || (w as any)?.connectorType === 'embedded'),
    [userWallets]
  );

  const signerWallet = useMemo(
    () => primaryWallet ?? embedded ?? userWallets[0] ?? null,
    [primaryWallet, embedded, userWallets]
  );

  const address = signerWallet?.address ?? null;

  useEffect(() => {
    if (!sdkHasLoaded || !user) return;
    let cancelled = false;

    (async () => {
      try {
        if (!userHasEmbeddedWallet) {
          await createEmbeddedWallet();
          await refresh();
        }
        if (!cancelled) setWalletReady(true);
      } catch (e: any) {
        if (!cancelled) setWalletError(e?.message ?? String(e));
      }
    })();

    return () => { cancelled = true; };
  }, [sdkHasLoaded, user?.userId, userHasEmbeddedWallet, createEmbeddedWallet, refresh]);

  useEffect(() => {
    if (!address) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY(address));
      setHistory(raw ? JSON.parse(raw) : []);
    } catch (e: any) { console.log(e) }
  }, [address]);

  const handleHistory = (items: History[]) => {
    if (!address) return;
    localStorage.setItem(STORAGE_KEY(address), JSON.stringify(items));
    setHistory(items);
  };

  if (!sdkHasLoaded) return null;

  if (!user) {
    return (
      <div className="rounded-2xl border p-6 bg-white/70 shadow">
        <p className="text-sm">Authenticate first to connect an embedded wallet.</p>
      </div>
    );
  }

  if (walletError) {
    return (
      <div className="rounded-2xl border p-6 bg-white/70 shadow">
        <p className="text-sm text-red-600">Wallet error: {walletError}</p>
      </div>
    );
  }

  if (!walletReady || !signerWallet) {
    return (
      <div className="rounded-2xl border p-6 bg-white/70 shadow">
        <p className="text-sm">Setting up your embedded wallet…</p>
      </div>
    );
  }

  const signAndVerify = async () => {
    if (!signerWallet) return;
    setStatus('signing');
    try {
      const signature = await signerWallet.signMessage(message);
      if (!signature) {
        setStatus('no signature');
        return;
      }

      setStatus('verifying');
      const res = await api<{ isValid: boolean; signer: string; originalMessage: string }>(
        '/verify-signature',
        { message, signature },
        'POST',
      );

      setServerResult(res);

      const item: History = {
        message,
        signature,
        signer: res.signer,
        createdAt: new Date().toISOString(),
      };
      handleHistory([item, ...history]);
      setStatus(null);
    } catch (e: any) {
      setStatus(`error: ${e.message ?? e}`);
    }
  };

  return (
    <div className="rounded-2xl border p-6 bg-white/70 shadow space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Connected wallet</p>
          <p className="font-mono break-all">{address}</p>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Message to sign</label>
        <textarea
          className="input min-h-[120px]"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <div className="flex gap-2">
          <button className="btn btn-primary" onClick={signAndVerify} disabled={!message || status === 'signing'}>
            {status?.startsWith('signing') ? 'Signing…' : 'Sign & Verify'}
          </button>
          <button
            className="btn"
            onClick={() => {
              handleHistory([]);
              setServerResult(null);
            }}
          >
            Clear history
          </button>
        </div>
        {status && <p className="text-xs text-gray-600">{status}</p>}
      </div>

      {serverResult && (
        <div className="rounded-xl border p-3 bg-green-50">
          <p className="text-sm">
            <b>Valid:</b> {String(serverResult.isValid)} | <b>Signer:</b>{' '}
            <span className="font-mono break-all">{serverResult.signer}</span>
          </p>
        </div>
      )}

      <hr />

      <h3 className="font-semibold">Signed messages</h3>
      <ul className="space-y-2">
        {history.map((h, i) => (
          <li key={i} className="rounded-xl border p-3">
            <p className="text-xs text-gray-500">{new Date(h.createdAt).toLocaleString()}</p>
            <p className="font-mono text-xs break-all">{h.signature}</p>
            <p className="mt-2">{h.message}</p>
          </li>
        ))}
        {!history.length && <li className="text-sm text-gray-500">No signed messages</li>}
      </ul>
    </div>
  );
};

export default WalletPanel;