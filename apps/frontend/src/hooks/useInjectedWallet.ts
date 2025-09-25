import { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import type { Wallet, UseInjectedWalletResult } from '../types';

export function useInjectedWallet(): UseInjectedWalletResult {
  const [wallet, setWallet] = useState<Wallet | null>(null);

  async function connect() {
    const eth = (window as any).ethereum;
    if (!eth) return;
    const provider = new ethers.BrowserProvider(eth);
    const signer = await provider.getSigner();
    const address = await signer.getAddress();
    setWallet({ address, signMessage: (m) => signer.signMessage(m) });
  }

  useEffect(() => {
    if ((window as any).ethereum && !wallet) {
      connect();
    }
  }, []);

  return { wallet, connect };
}
