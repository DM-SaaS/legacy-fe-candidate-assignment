import React, { useEffect, useRef, useMemo } from 'react';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import HeadlessEmailAuth from './HeadlessEmailAuth';
import Button from '../ui/Button';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
}

const AccountModal: React.FC<AccountModalProps> = ({ open, onClose }) => {
  const { primaryWallet, user } = useDynamicContext();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  useEffect(() => {
    if (open && dialogRef.current) {
      dialogRef.current.focus();
    }
  }, [open]);
  const heading = useMemo(
    () => (primaryWallet || user ? 'Account' : 'Sign In'),
    [primaryWallet, user],
  );
  if (!open) return null;
  return (
    <>
      <div onClick={onClose} className="fixed inset-0 bg-[#08070d]/60 backdrop-blur-sm z-[98]" />
      <div
        role="dialog"
        aria-modal="true"
        ref={dialogRef}
        tabIndex={-1}
        className="fixed inset-0 flex items-center justify-center p-4 overflow-y-auto z-[99]"
      >
        <div
          className="modal-shell w-full max-w-md rounded-2xl border border-white/5 bg-[#12111c]/95 backdrop-blur-xl shadow-2xl ring-1 ring-white/10 flex flex-col relative z-[100]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-5 flex items-center justify-between border-b border-white/5">
            <h2 className="text-sm font-semibold tracking-wide text-slate-100">{heading}</h2>
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="text-slate-400 hover:text-slate-200"
            >
              ✕
            </Button>
          </div>
          <div className="p-5 space-y-6 overflow-y-auto max-h-[70vh]">
            <HeadlessEmailAuth hideWhenAuthenticated onAuthenticated={onClose} />
          </div>
        </div>
      </div>
    </>
  );
};

export default AccountModal;
