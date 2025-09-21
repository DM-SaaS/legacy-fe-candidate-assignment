import React from 'react'
import ReactDOM from 'react-dom/client'
import { DynamicContextProvider } from '@dynamic-labs/sdk-react-core'
import { EthereumWalletConnectors } from '@dynamic-labs/ethereum-all'
import './index.css'
import App from './App.jsx'

const root = ReactDOM.createRoot(document.getElementById('root'))

root.render(
  <React.StrictMode>
    <DynamicContextProvider 
      settings={{
        environmentId: import.meta.env.VITE_DYNAMIC_ENVIRONMENT_ID || 'demo',
        walletConnectors: [EthereumWalletConnectors],
        eventsCallbacks: {
          onAuthSuccess: (args) => {
            console.log('Authentication successful:', args)
          },
          onAuthFailure: (args) => {
            console.error('Authentication failed:', args)
          },
        },
        appName: 'Web3 Message Signer',
        appLogoUrl: '/vite.svg',
        cssOverrides: `
          .dynamic-widget-container {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 16px;
          }
        `
      }}
    >
      <App />
    </DynamicContextProvider>
  </React.StrictMode>
)
