import React from 'react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import type { SigningHistoryEntry } from './types';

interface MessageHistoryProps {
  items: SigningHistoryEntry[];
  onClear: () => void;
  onClose: () => void;
}

const MessageHistory: React.FC<MessageHistoryProps> = ({ items, onClear, onClose }) => {
  if (!items.length) return null;
  return (
    <Card className="mt-4 rounded-xl bg-white/5 backdrop-blur-sm shadow-card animate-fade-lift border-white/10">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          <h3 className="text-xs font-semibold tracking-wide text-slate-300">History</h3>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-400">
            {items.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button onClick={onClear} variant="ghost" size="sm" className="text-[10px] h-6 px-2">
            Clear
          </Button>
          <Button onClick={onClose} variant="ghost" size="sm" className="text-[10px] h-6 px-2">
            Close
          </Button>
        </div>
      </div>
      <ul className="max-h-[55vh] sm:max-h-[50vh] overflow-auto divide-y divide-white/5 text-[11px]">
        {items.map((h) => (
          <li key={h.id} className="p-3 hover:bg-white/5 transition-colors">
            <div className="flex justify-between items-center mb-1">
              <span className="font-mono truncate max-w-[140px] text-slate-300" title={h.signer}>
                {h.signer.slice(0, 6)}...{h.signer.slice(-4)}
              </span>
              <span className={h.isValid ? 'text-emerald-400' : 'text-red-400'}>
                {h.isValid ? 'Valid' : 'Invalid'}
              </span>
            </div>
            <p className="line-clamp-2 text-slate-400 mb-1" title={h.message}>
              {h.message}
            </p>
            <div className="flex items-center gap-2 opacity-70">
              <p
                className="font-mono break-all text-[10px] text-slate-500 flex-1"
                title={h.signature}
              >
                {h.signature.slice(0, 72)}...
              </p>
              <time
                className="text-[9px] text-slate-500 whitespace-nowrap"
                dateTime={new Date(h.timestamp).toISOString()}
              >
                {new Date(h.timestamp).toLocaleTimeString()}
              </time>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default MessageHistory;
