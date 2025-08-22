# Setting up Dynamic.xyz (Production)

The current implementation uses a **demo/mock wallet** for development purposes. To use real Dynamic.xyz integration in production:

## 1. Create Dynamic.xyz Account

1. Visit [Dynamic.xyz](https://dynamic.xyz)
2. Sign up for a free account
3. Create a new project

## 2. Get Your Environment ID

1. In your Dynamic dashboard, go to **Settings** > **API Keys**
2. Copy your **Environment ID** (starts with `live_` for production or `test_` for testing)

## 3. Update the Code

Replace the mock implementation in `src/components/WalletProvider.tsx`:

```tsx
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
        environmentId: 'YOUR_ACTUAL_ENVIRONMENT_ID_HERE', // Replace with your real ID
        walletConnectors: [EthereumWalletConnectors],
        appName: 'Web3 Message Signer',
        appLogoUrl: '/favicon.ico',
      }}
    >
      {children}
    </DynamicContextProvider>
  );
}
```

And update `src/components/MessageSigner.tsx` to import from Dynamic:

```tsx
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
```

## 4. Configure Wallet Options

In your Dynamic dashboard, you can:
- Enable/disable specific wallet providers
- Customize the authentication flow  
- Set up email authentication
- Configure multi-factor authentication

## Current Demo Mode

The app currently works in **demo mode** with:
- Mock wallet address: `0x742d35Cc7bF4BcEb6d6b2a4A14E1c94F3A8c712E`
- Simulated message signing
- Backend signature verification still works properly

This allows you to test the full flow without needing Dynamic.xyz credentials.