import { useEffect, useState } from 'react';
import { useDynamicContext, useEmbeddedWallet } from '@dynamic-labs/sdk-react-core';

export default function WalletInfo() {
  const { user, primaryWallet, handleLogOut } = useDynamicContext();
  const { createEmbeddedWallet, userHasEmbeddedWallet } = useEmbeddedWallet();
  const [ensured, setEnsured] = useState(false);

  useEffect(() => {
    if (!user) return;
    (async () => {
      if (!userHasEmbeddedWallet) {
        await createEmbeddedWallet();
      }
      setEnsured(true);
    })();
  }, [user, userHasEmbeddedWallet, createEmbeddedWallet]);

  if (!user) return null;

  return (
    <div className="rounded-xl border border-indigo-400/40 bg-gradient-to-br from-indigo-900 via-purple-900 to-fuchsia-900 p-7 shadow-2xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Wallet SVG Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-fuchsia-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <rect x="3" y="7" width="18" height="10" rx="2" strokeWidth={2} stroke="currentColor" fill="#a21caf" />
            <circle cx="17" cy="12" r="1.5" fill="#fbbf24" />
          </svg>
          <h2 className="text-2xl font-bold text-fuchsia-200 tracking-wide">Your Wallet Connected</h2>
        </div>
        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-2 ring-inset ${
            ensured
              ? 'bg-fuchsia-600/20 text-fuchsia-100 ring-fuchsia-400/40'
              : 'bg-yellow-600/20 text-yellow-100 ring-yellow-400/40'
          }`}
        >
          {ensured ? 'Ready to sign' : 'Setting up...'}
        </span>
      </div>

      {/* Wallet image */}
      <div className="flex justify-center my-2">
        <img
          src="https://cdn-icons-png.flaticon.com/512/891/891462.png"
          alt="Wallet"
          className="h-14 w-14 rounded-full border-2 border-fuchsia-400 shadow-lg bg-white"
        />
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 text-base">
        <div className="space-y-2">
          <div className="text-indigo-200">User Email</div>
          <div className="font-mono text-fuchsia-100 break-all">{user.email ?? user.userId}</div>
        </div>
        <div className="space-y-2">
          <div className="text-indigo-200">Wallet Address</div>
          <div className="font-mono text-fuchsia-100 truncate">{primaryWallet?.address ?? '(creating...)'}</div>
        </div>
      </div>

      <button
        onClick={handleLogOut}
        className="mt-3 inline-flex items-center rounded-lg bg-gradient-to-r from-fuchsia-700 to-indigo-700 hover:from-fuchsia-800 hover:to-indigo-800 px-4 py-2 text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/60"
      >
        {/* Logout icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 mr-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
        </svg>
        Log out
      </button>
    </div>
  );
}