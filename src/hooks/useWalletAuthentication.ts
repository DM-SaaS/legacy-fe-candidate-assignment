import { useCallback, useMemo } from 'react';
import { useWalletOptions } from '@dynamic-labs/sdk-react-core';

interface UseWalletAuthenticationProps {
  onSuccess: () => void;
}

export const useWalletAuthentication = ({ onSuccess }: UseWalletAuthenticationProps) => {
  const { walletOptions, selectWalletOption } = useWalletOptions();

  // Filter and get popular wallet options (limit to 3 most popular)
  const popularWallets = useMemo(
    () =>
      walletOptions?.filter((wallet: any) => ['metamask'].includes(wallet.key)).slice(0, 3) || [],
    [walletOptions]
  );

  const handleWalletConnect = useCallback(
    async (walletKey: string) => {
      try {
        await selectWalletOption(walletKey);
        onSuccess();
      } catch (err) {
        console.error('Wallet connection error:', err);
      }
    },
    [selectWalletOption, onSuccess]
  );

  return {
    popularWallets,
    handleWalletConnect,
  };
};
