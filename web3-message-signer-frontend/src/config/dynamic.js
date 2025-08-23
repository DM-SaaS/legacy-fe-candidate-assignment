import { DynamicContextProvider } from '@dynamic-labs/sdk-react-core';
import { EthereumWalletConnectors } from '@dynamic-labs/ethereum';
import { DynamicWagmiConnector } from '@dynamic-labs/wagmi-connector';

export const dynamicConfig = {
  environmentId: import.meta.env.VITE_DYNAMIC_ENVIRONMENT_ID,
  walletConnectors: [EthereumWalletConnectors],
  walletConnectorExtensions: [DynamicWagmiConnector],
  settings: {
    walletList: ['metamask', 'rainbow', 'walletconnect', 'coinbase'],
    eventsCallbacks: {
      onAuthSuccess: (args) => {},
      onAuthError: (args) => {},
    },
    enableHeadlessMode: true,
    enableEmailSignIn: true,
    enableMultiFactorAuthentication: true,
    theme: 'light',
    accentColor: '#3b82f6',
    borderRadius: 'lg',
    enableAnalytics: false,
    enableLogging: false,
  },
};

export const DynamicProvider = ({ children }) => {
  return (
    <DynamicContextProvider {...dynamicConfig}>
      {children}
    </DynamicContextProvider>
  );
}; 