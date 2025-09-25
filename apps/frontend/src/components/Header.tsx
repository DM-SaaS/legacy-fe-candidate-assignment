import type { HeaderProps } from '../types';

export default function Header({ connected, walletAddress, connect }: HeaderProps) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight">Web3 Message Signer & Verifier</h1>
        <p className="text-sm text-gray-400">Sign any message with your wallet and verify its authenticity.</p>
      </div>
      <div className="flex items-center gap-3">
        {connected ? (
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-600/15 px-3 py-1 text-emerald-200 text-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {walletAddress?.slice(0, 6)}...{walletAddress?.slice(-4)}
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
  );
}
