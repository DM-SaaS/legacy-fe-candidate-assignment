import { useEffect, useState } from 'react';
import { useDynamicContext, useEmbeddedWallet } from '@dynamic-labs/sdk-react-core';

export default function CreateWallet() {
  const { user, primaryWallet } = useDynamicContext();
  const { createEmbeddedWallet, createEmbeddedWalletAccount } = useEmbeddedWallet();
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!user) { setStatus(''); return; }
    if (primaryWallet) setStatus(`Wallet ready: ${primaryWallet?.address ?? ''}`);
  }, [user, primaryWallet]);

  const onCreate = async () => {
    try {
      setStatus('Creating embedded wallet…');
      await createEmbeddedWallet();
      // await createEmbeddedWalletAccount();
      setStatus('Wallet created!');
    } catch (e: any) {
      setStatus(`Failed: ${e.message ?? 'unknown error'}`);
    }
  };

  if (!user) return <p>Authenticate first.</p>;

  return (
    <div>
      <p>Has embedded wallet: <strong>{primaryWallet ? 'yes' : 'no'}</strong></p>

      {!primaryWallet && (
        <button className="btn" onClick={onCreate}>Create Embedded Wallet</button>
      )}

      {primaryWallet && (
        <p><strong>Address</strong>: <code>{primaryWallet?.address ?? ''}</code></p>
      )}

      {status && <p style={{ opacity: 0.8 }}>{status}</p>}
    </div>
  );
}
