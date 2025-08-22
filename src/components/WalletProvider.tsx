import { DynamicContextProvider } from '@dynamic-labs/sdk-react-core';
import { EthereumWalletConnectors } from '@dynamic-labs/ethereum';
import { ReactNode } from 'react';

interface WalletProviderProps {
  children: ReactNode;
}

export function WalletProvider({ children }: WalletProviderProps) {
  return (
    <DynamicContextProvider
      settings={{
        environmentId: 'ec1e7f87-51ae-4456-8d6e-00540ef28abe',
        walletConnectors: [EthereumWalletConnectors],
        appName: 'Web3 Message Signer',
        appLogoUrl: '/favicon.ico',
      }}
    >
      {children}
    </DynamicContextProvider>
  );
}