import React from 'react';

export const MessageHistory = ({ history, onClearHistory }) => {
  const formatAddress = (address) => {
    if (!address) return 'Unknown';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  if (history.length === 0) {
    return (
      <div className="message-history">
        <h2>Message History</h2>
        <div className="history-empty">
          <p>No messages signed yet.</p>
          <p>Sign your first message to see it appear here!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="message-history">
      <h2>
        Message History ({history.length})
        <button 
          className="clear-button"
          onClick={onClearHistory}
        >
          Clear History
        </button>
      </h2>
      
      <div className="history-list">
        {history.map((item) => (
          <div 
            key={item.id} 
            className={`history-item ${item.isValid ? 'valid' : 'invalid'}`}
          >
            <div className="timestamp">
              {formatTimestamp(item.timestamp)}
            </div>
            
            <div style={{ marginBottom: '8px' }}>
              <strong>Message:</strong> {item.originalMessage}
            </div>
            
            {item.signer && (
              <div style={{ marginBottom: '8px' }}>
                <strong>Signer:</strong> <span className="address">{item.signer}</span>
              </div>
            )}
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginTop: '12px'
            }}>
              <span className={`status ${item.isValid ? 'success' : 'error'}`}>
                {item.isValid ? '✅ Valid' : '❌ Invalid'}
              </span>
              
              {item.signature && (
                <span className="address" style={{ fontSize: '12px' }}>
                  {item.signature.slice(0, 10)}...{item.signature.slice(-8)}
                </span>
              )}
            </div>
            
            {item.error && (
              <div className="error" style={{ marginTop: '8px', fontSize: '12px' }}>
                <strong>Error:</strong> {item.error}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
