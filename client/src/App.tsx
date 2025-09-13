import React, { useState } from 'react';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import MessageSigner from './components/messageSigner/MessageSigner';
import AccountButton from './components/layout/AccountButton';
import AccountModal from './components/auth/LoginModal';
import AccountPanel from './components/layout/accountPanel/AccountPanel';
import LandingConnectCTA from './components/layout/LandingConnectCTA';

export default function App() {
  const { user, primaryWallet } = useDynamicContext();
  const authenticated = !!(user || primaryWallet);
  const [authOpen, setAuthOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  return (
    <>
      <div className="bg-orbit-wrapper">
        <div className="bg-orbit" />
      </div>
      <div className="noise-overlay" />
      {!(panelOpen || authOpen) && (
        <div className="fixed top-4 right-4 z-40">
          <AccountButton openAuth={() => setAuthOpen(true)} openPanel={() => setPanelOpen(true)} />
        </div>
      )}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-14 animate-fade-lift min-h-screen flex flex-col">
        <header className="mb-12 flex flex-col items-center text-center gap-4">
          <h1 className="gradient-text-slow text-[2.8rem] leading-[1.5] tracking-tight font-semibold drop-shadow-[0_2px_8px_rgba(88,28,135,0.4)]">
            Web3 Signing Lab
          </h1>
          <p className="text-[11px] uppercase tracking-wide text-slate-500 font-medium">
            Email OTP auth + wallet signing & verification
          </p>
        </header>
        {!authenticated ? (
          <LandingConnectCTA onConnect={() => setAuthOpen(true)} />
        ) : (
          <div className="mx-auto w-full max-w-xl space-y-6">
            <div className="relative z-20 rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl shadow-card p-6">
              <MessageSigner />
            </div>
          </div>
        )}
      </main>
      <AccountModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <AccountPanel open={panelOpen} onClose={() => setPanelOpen(false)} />
    </>
  );
}
