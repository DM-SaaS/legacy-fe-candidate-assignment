import React from 'react'
import ReactDOM from 'react-dom/client'
import { DynamicContextProvider } from '@dynamic-labs/sdk-react-core'
import { EthereumWalletConnectors } from '@dynamic-labs/ethereum'
import App from './App.tsx'
import './index.css'

const environmentId = import.meta.env.VITE_DYNAMIC_ENVIRONMENT_ID

if (!environmentId) {
  throw new Error('VITE_DYNAMIC_ENVIRONMENT_ID is required')
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DynamicContextProvider
      settings={{
        environmentId,
        walletConnectors: [EthereumWalletConnectors],
        eventsCallbacks: {
          onAuthSuccess: (args: unknown) => {
            console.log('Auth success:', args)
          },
          onAuthError: (args: unknown) => {
            console.error('Auth error:', args)
          }
        }
      }}
    >
      <App />
    </DynamicContextProvider>
  </React.StrictMode>,
)
