import React, { createContext, useCallback, useContext, useState } from 'react';
import { cn } from '../../utils/cn';

export interface Toast {
  id: string;
  message: string;
  type?: 'default' | 'success' | 'error';
  ttl?: number;
}

interface ToastContextValue {
  push: (msg: string, opts?: Partial<Omit<Toast, 'id' | 'message'>>) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within <ToastProvider>');
  return ctx;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push: ToastContextValue['push'] = useCallback((message, opts) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const toast: Toast = { id, message, type: opts?.type || 'default', ttl: opts?.ttl ?? 2500 };
    setToasts((t) => [...t, toast]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), toast.ttl);
  }, []);
  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="fixed z-50 bottom-4 left-1/2 -translate-x-1/2 flex flex-col gap-2 w-full px-4 sm:max-w-sm pointer-events-none">
        {toasts.map((t) => {
          const base =
            'pointer-events-auto rounded-lg border text-xs px-3 py-2 shadow-md backdrop-blur flex items-center gap-2 animate-fade-lift';
          const variant =
            t.type === 'success'
              ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200 shadow-emerald-900/30'
              : t.type === 'error'
                ? 'bg-red-500/15 border-red-500/40 text-red-200 shadow-red-900/30'
                : 'bg-slate-900/80 border-white/10 text-slate-200';
          const icon = t.type === 'success' ? '✓' : t.type === 'error' ? '⚠' : '•';
          return (
            <div key={t.id} className={cn(base, variant)}>
              <span className="text-[10px] leading-none translate-y-[1px] opacity-90">{icon}</span>
              <span>{t.message}</span>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};
