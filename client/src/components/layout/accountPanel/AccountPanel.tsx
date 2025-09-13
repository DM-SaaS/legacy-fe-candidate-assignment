import React, { useEffect, useRef } from 'react';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import Button from '../../ui/Button';
import AccountDetails from './AccountDetails';
import Identicon from '../../ui/Identicon';

interface AccountPanelProps {
  open: boolean;
  onClose: () => void;
}

const AccountPanel: React.FC<AccountPanelProps> = ({ open, onClose }) => {
  const { primaryWallet, user } = useDynamicContext();
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  if (!primaryWallet && !user) return null; // only show when authenticated
  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm panel-overlay z-50"
      />
      <aside
        ref={ref}
        className="fixed inset-x-0 bottom-0 sm:top-0 sm:right-0 sm:inset-x-auto h-[100dvh] sm:h-full w-full sm:w-[380px] max-w-full bg-[#0f0d17]/95 border-t sm:border-t-0 sm:border-l border-white/10 shadow-2xl flex flex-col slide-panel sm:rounded-l-2xl rounded-t-2xl z-50"
      >
        <div className="p-5 flex items-center justify-between border-b border-white/10">
          <h2 className="text-sm font-semibold tracking-wide text-slate-200 flex items-center gap-2">
            {primaryWallet?.address && <Identicon address={primaryWallet.address} size={22} />}
            Account
          </h2>
          <Button onClick={onClose} variant="ghost" size="sm">
            ✕
          </Button>
        </div>
        <div className="p-5 overflow-y-auto flex-1">
          <AccountDetails onDisconnect={onClose} />
        </div>
      </aside>
    </>
  );
};

export default AccountPanel;
