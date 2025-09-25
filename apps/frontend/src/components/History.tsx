import type { HistoryProps } from '../types';

export default function History({ history, clearHistory }: HistoryProps) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/5 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-medium">History</h2>
        <div className="flex items-center gap-2">
          {history.length > 0 && (
            <button
              className="text-xs rounded-md border border-white/15 bg-white/10 px-2.5 py-1 hover:bg-white/15"
              onClick={clearHistory}
            >
              Clear
            </button>
          )}
        </div>
      </div>
      <div className="space-y-3">
        {history.length === 0 && (
          <div className="rounded-md border border-white/10 bg-black/20 p-4 text-sm text-gray-400">
            No messages yet. Sign something to get started.
          </div>
        )}
        {history.map((h, i) => (
          <div key={i} className="rounded-lg border border-white/10 bg-black/20 p-3">
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-gray-400">
                {h.isValid !== undefined ? (h.isValid ? 'Verified valid' : 'Verified invalid') : 'Signed'}
              </span>
              {h.signer && (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-gray-300">
                  {h.signer.slice(0, 6)}...{h.signer.slice(-4)}
                </span>
              )}
            </div>
            <div className="text-sm break-all">{h.message}</div>
            <div className="mt-1 text-[11px] break-all text-gray-400">{h.signature}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
