import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DynamicContextProvider } from '@dynamic-labs/sdk-react-core';
import { EthereumWalletConnectors } from '@dynamic-labs/ethereum';
import { dynamicSettings } from './config/dynamic';
import { ToastProvider } from './components/toast/ToastProvider';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, refetchOnWindowFocus: false } },
});

const dynamicConfig = { ...dynamicSettings, walletConnectors: [EthereumWalletConnectors] };

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <DynamicContextProvider settings={dynamicConfig}>
          <ToastProvider>
            <App />
          </ToastProvider>
        </DynamicContextProvider>
      </QueryClientProvider>
    </React.StrictMode>,
  );
}
