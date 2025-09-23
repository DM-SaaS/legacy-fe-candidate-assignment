import React from 'react';

export const Header = ({ user, isAuthenticated, onLogout, isLoading }) => {
  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">🔐 Web3 Message Signer</h1>
        
        {isAuthenticated && user && (
          <div className="user-info">
            <span className="wallet-address">
              {formatAddress(user.verifiedCredentials?.[0]?.address || '')}
            </span>
            <button 
              className="btn btn-secondary" 
              onClick={onLogout}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="loading"></span>
                  Signing Out...
                </>
              ) : (
                'Sign Out'
              )}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
