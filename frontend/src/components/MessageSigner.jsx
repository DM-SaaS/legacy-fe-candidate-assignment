import React, { useState } from 'react';
import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import { ethers } from 'ethers';
import axios from 'axios';

export const MessageSigner = ({ user, onMessageSigned, onLoadingChange }) => {
  const { primaryWallet } = useDynamicContext();
  const [message, setMessage] = useState('');
  const [lastResult, setLastResult] = useState(null);
  const [isSigning, setIsSigning] = useState(false);

  const handleSignMessage = async () => {
    if (!message.trim()) {
      alert('Please enter a message to sign');
      return;
    }

    if (!primaryWallet) {
      alert('No wallet connected');
      return;
    }

    console.log('Debug: Starting message signing process');
    console.log('Debug: primaryWallet:', primaryWallet);
    console.log('Debug: message to sign:', message);

    setIsSigning(true);
    onLoadingChange(true);

    try {
      // Check if the wallet has the signMessage method
      if (typeof primaryWallet.signMessage !== 'function') {
        throw new Error('Wallet does not support signMessage method');
      }

      console.log('Debug: Calling primaryWallet.signMessage...');
      
      // Sign the message using the connected wallet
      const signature = await primaryWallet.signMessage(message);
      
      console.log('Debug: Signature received:', signature);
      
      // Send to backend for verification
      const response = await axios.post('/verify-signature', {
        message: message,
        signature: signature
      });

      console.log('Debug: Backend response:', response.data);

      const result = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        message: message,
        signature: signature,
        isValid: response.data.isValid,
        signer: response.data.signer,
        originalMessage: response.data.originalMessage,
        error: response.data.error
      };

      setLastResult(result);
      onMessageSigned(result);
      
    } catch (error) {
      console.error('Error signing message:', error);
      console.error('Error details:', {
        message: error.message,
        stack: error.stack,
        name: error.name
      });
      
      const errorResult = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        message: message,
        signature: null,
        isValid: false,
        signer: null,
        originalMessage: message,
        error: error.response?.data?.error || error.message || 'Unknown error occurred'
      };

      setLastResult(errorResult);
      onMessageSigned(errorResult);
    } finally {
      setIsSigning(false);
      onLoadingChange(false);
    }
  };

  const handleClearResult = () => {
    setLastResult(null);
  };

  return (
    <div className="message-signer">
      <h2>Sign a Message</h2>
      
      <div className="form-group">
        <label htmlFor="message">Enter your message:</label>
        <textarea
          id="message"
          className="message-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message here..."
          disabled={isSigning}
        />
      </div>

      <button 
        className="btn sign-button"
        onClick={handleSignMessage}
        disabled={isSigning || !message.trim()}
      >
        {isSigning ? (
          <>
            <span className="loading"></span>
            Signing Message...
          </>
        ) : (
          <>
            ✍️ Sign Message
          </>
        )}
      </button>

      {lastResult && (
        <div className={`result ${lastResult.isValid ? 'success' : 'error'}`}>
          <h3>
            {lastResult.isValid ? '✅ Signature Valid' : '❌ Signature Invalid'}
          </h3>
          
          <p><strong>Message:</strong> {lastResult.originalMessage}</p>
          
          {lastResult.signer && (
            <p><strong>Signer:</strong> <span className="address">{lastResult.signer}</span></p>
          )}
          
          {lastResult.error && (
            <p><strong>Error:</strong> {lastResult.error}</p>
          )}
          
          <p><strong>Timestamp:</strong> {new Date(lastResult.timestamp).toLocaleString()}</p>
          
          <button 
            className="btn btn-secondary"
            onClick={handleClearResult}
            style={{ marginTop: '12px' }}
          >
            Clear Result
          </button>
        </div>
      )}
    </div>
  );
};
