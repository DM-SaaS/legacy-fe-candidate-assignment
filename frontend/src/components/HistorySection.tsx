import React from 'react'
import { useMessageHistory } from '../hooks/useMessageHistory'
import { Trash2, Clock } from 'lucide-react'

export const HistorySection: React.FC = () => {
  const { history, clearHistory } = useMessageHistory()

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleString()
  }

  const truncateText = (text: string, maxLength: number = 50) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
  }

  if (history.length === 0) {
    return (
      <div className="history-section">
        <h2>Message History</h2>
        <p>No messages signed yet. Sign a message to see it here.</p>
      </div>
    )
  }

  return (
    <div className="history-section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Message History</h2>
        <button onClick={clearHistory} className="btn btn-secondary">
          <Trash2 size={16} />
          Clear History
        </button>
      </div>

      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        {history.map((item) => (
          <div key={item.id} className={`history-item ${item.verification?.isValid ? 'valid' : 'invalid'}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
              <div className={`status-badge ${item.verification?.isValid ? 'valid' : 'invalid'}`}>
                {item.verification?.isValid ? 'Valid' : 'Invalid'} Signature
              </div>
              <div style={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem', color: '#888' }}>
                <Clock size={14} />
                {formatTimestamp(item.timestamp)}
              </div>
            </div>

            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Message:</strong>
              <p style={{ margin: '0.25rem 0', wordBreak: 'break-word' }}>
                {truncateText(item.message, 100)}
              </p>
            </div>

            {item.verification && (
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>Signer:</strong>
                <p style={{ margin: '0.25rem 0', fontFamily: 'monospace', fontSize: '0.875rem' }}>
                  {item.verification.signer}
                </p>
              </div>
            )}

            <details style={{ fontSize: '0.875rem' }}>
              <summary style={{ cursor: 'pointer', color: '#646cff' }}>Show Signature</summary>
              <div style={{ marginTop: '0.5rem', fontFamily: 'monospace', wordBreak: 'break-all', fontSize: '0.75rem' }}>
                {item.signature}
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  )
}
