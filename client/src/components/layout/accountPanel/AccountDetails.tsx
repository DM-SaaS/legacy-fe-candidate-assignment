import React from 'react';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import Button from '../../ui/Button';
import { useToast } from '../../toast/ToastProvider';

const AccountDetails: React.FC<{ onDisconnect?: () => void }> = ({ onDisconnect }) => {
  const { primaryWallet, user, handleLogOut } = useDynamicContext();
  const { push } = useToast();
  if (!primaryWallet && !user) return null;
  const address = primaryWallet?.address;
  const short = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '';
  const copy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      push('Address copied', { type: 'success' });
    } catch {
      push('Copy failed', { type: 'error' });
    }
  };
  const disconnect = () => {
    handleLogOut?.();
    onDisconnect?.();
  };
  return (
    <div className="space-y-6">
      {address && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="uppercase tracking-wide text-[10px] text-slate-500">Wallet</span>
            <span className="font-mono text-slate-300">{short}</span>
          </div>
          <div className="flex gap-2">
            <Button onClick={copy} variant="outline" size="sm" className="flex-1">
              Copy Address
            </Button>
            <Button onClick={disconnect} variant="danger" size="sm" className="flex-1">
              Disconnect
            </Button>
          </div>
        </div>
      )}
      {user?.email && (
        <div className="flex items-center justify-between">
          <span className="uppercase tracking-wide text-[10px] text-slate-500">Email</span>
          <span className="text-slate-300">{user.email}</span>
        </div>
      )}
    </div>
  );
};

export default AccountDetails;
