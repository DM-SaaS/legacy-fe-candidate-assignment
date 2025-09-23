import { useMemo, useState } from 'react';
import './App.css';
import axios from 'axios';
import { ethers } from 'ethers';

// Types

type Wallet = {
  address: string;
  signMessage: (message: string) => Promise<string>;
};

type UseInjectedWalletResult = {
  wallet: Wallet | null;
  connect: () => Promise<void>;
};

function useInjectedWallet(): UseInjectedWalletResult {
  const [wallet, setWallet] = useState<Wallet | null>(null);

  async function connect() {
    const eth = (window as any).ethereum;
    if (!eth) return;
    const provider = new ethers.BrowserProvider(eth);
    const signer = await provider.getSigner();
    const address = await signer.getAddress();
    setWallet({ address, signMessage: (m) => signer.signMessage(m) });
  }

  useMemo(() => {
    // Auto-connect if injected present
    if ((window as any).ethereum && !wallet) {
      connect();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { wallet, connect };
}

function App() {
  const backendUrl = import.meta.env.VITE_BACKEND_URL as string;
  const { wallet, connect } = useInjectedWallet();
  const [message, setMessage] = useState('Hello from Dynamic headless demo');
  const [signature, setSignature] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [history, setHistory] = useState<Array<{ message: string; signature: string; isValid?: boolean; signer?: string }>>(
    () => JSON.parse(localStorage.getItem('history') || '[]')
  );
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  function saveHistory(next: typeof history) {
    setHistory(next);
    localStorage.setItem('history', JSON.stringify(next));
  }

  const connected = !!wallet;
  const backendConfigured = typeof backendUrl === 'string' && backendUrl.length > 0;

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
      // ignore
    }
  }

  function clearHistory() {
    saveHistory([]);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-gray-100">
      <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
        {/* Header */}
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-semibold tracking-tight">Web3 Message Signer & Verifier</h1>
            <p className="text-sm text-gray-400">Sign any message with your wallet and verify its authenticity.</p>
          </div>
          <div className="flex items-center gap-3">
            {connected ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-600/15 px-3 py-1 text-emerald-200 text-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {wallet!.address.slice(0, 6)}...{wallet!.address.slice(-4)}
              </span>
            ) : (
              <button
                className="rounded-md border border-indigo-400/30 bg-indigo-600/90 px-4 py-2 text-sm font-medium shadow-sm hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                onClick={connect}
              >
                Connect Wallet
              </button>
            )}
          </div>
        </header>

        {/* Backend notice */}
        {!backendConfigured && (
          <div className="mt-6 rounded-md border border-yellow-500/30 bg-yellow-500/10 p-3 text-yellow-200">
            Backend URL is not configured. Start the backend and set VITE_BACKEND_URL.
          </div>
        )}

        {/* Main card */}
        <main className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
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

          {/* History */}
          <section className="rounded-xl border border-white/10 bg-white/5 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-medium">History</h2>
              <div className="flex items-center gap-2">
                {history.length > 0 && (
                  <button
                    className="text-xs rounded-md border border-white/15 bg-white/10 px-2.5 py-1 hover:bg-white/15"
                    onClick={clearHistory}
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
            <div className="space-y-3">
              {history.length === 0 && (
                <div className="rounded-md border border-white/10 bg-black/20 p-4 text-sm text-gray-400">
                  No messages yet. Sign something to get started.
                </div>
              )}
              {history.map((h, i) => (
                <div key={i} className="rounded-lg border border-white/10 bg-black/20 p-3">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-gray-400">
                      {h.isValid !== undefined ? (h.isValid ? 'Verified valid' : 'Verified invalid') : 'Signed'}
                    </span>
                    {h.signer && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-gray-300">
                        {h.signer.slice(0, 6)}...{h.signer.slice(-4)}
                      </span>
                    )}
                  </div>
                  <div className="text-sm break-all">{h.message}</div>
                  <div className="mt-1 text-[11px] break-all text-gray-400">{h.signature}</div>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer className="mt-10 text-center text-xs text-gray-500">
          Built with React, Vite, Tailwind, and Ethers
        </footer>
      </div>
    </div>
  );
}

export default App;
