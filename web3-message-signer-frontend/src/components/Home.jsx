import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useWallet } from '../contexts/WalletContext';
import { useSignature } from '../contexts/SignatureContext';
import { 
  ShieldCheckIcon, 
  DocumentTextIcon, 
  ClockIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const Home = () => {
  const { isConnected, signMessage, isConnecting, connectionError, shortAddress } = useWallet();
  const { addSignatureToHistory } = useSignature();
  
  const [message, setMessage] = useState('');
  const [signature, setSignature] = useState('');
  const [isSigning, setIsSigning] = useState(false);
  const [signingResult, setSigningResult] = useState(null);
  const [signingError, setSigningError] = useState(null);

  const handleSignMessage = async () => {
    if (!message.trim()) {
      setSigningError('Please enter a message to sign');
      return;
    }

    try {
      setIsSigning(true);
      setSigningError(null);
      setSigningResult(null);

      const result = await signMessage(message);
      
      setSignature(result.signature);
      setSigningResult({
        message: result.message,
        signature: result.signature,
        address: result.address,
        timestamp: new Date().toISOString(),
      });

      addSignatureToHistory({
        message: result.message,
        signature: result.signature,
        address: result.address,
        isValid: true,
        isSelfSigned: true,
      });

    } catch (error) {
      setSigningError(error.message);
    } finally {
      setIsSigning(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const { connectWallet } = useWallet();

  const handleConnectWallet = async () => {
    try {
      await connectWallet();
    } catch (error) {
      setConnectionError(error.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Web3 Message Signer & Verifier
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Securely sign and verify Ethereum messages using MetaMask wallet. 
          Built with React 18+ and modern Web3 technologies.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="card text-center">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <ShieldCheckIcon className="w-6 h-6 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Signing</h3>
          <p className="text-gray-600">
            Sign messages with your connected wallet using industry-standard cryptography
          </p>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <DocumentTextIcon className="w-6 h-6 text-success-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Message Verification</h3>
          <p className="text-gray-600">
            Verify signatures against messages to ensure authenticity and integrity
          </p>
        </div>

        <div className="card text-center">
          <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <ClockIcon className="w-6 h-6 text-warning-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">History Tracking</h3>
          <p className="text-gray-600">
            Keep track of all your signed messages and verification attempts
          </p>
        </div>
      </div>

      {!isConnected ? (
        <div className="card text-center mb-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldCheckIcon className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Connect Your Wallet
          </h2>
          <p className="text-gray-600 mb-6">
            To sign messages, you need to connect your MetaMask wallet first
          </p>
          <div className="flex flex-col items-center space-y-4">
            <div className="w-full max-w-xs">
              <button
                onClick={handleConnectWallet}
                className="btn-primary w-full"
              >
                Connect MetaMask
              </button>
            </div>
            
            {connectionError && (
              <div className="flex items-center space-x-2 p-3 bg-red-50 text-red-700 rounded-lg max-w-md">
                <ExclamationTriangleIcon className="w-5 h-5" />
                <span>{connectionError}</span>
              </div>
            )}
            
            <div className="text-sm text-gray-500 max-w-md">
              {typeof window !== 'undefined' && typeof window.ethereum === 'undefined' ? (
                <div className="space-y-2">
                  <p className="text-red-600 font-medium">MetaMask is not installed!</p>
                  <p>Please install MetaMask browser extension first:</p>
                  <a 
                    href="https://metamask.io/download/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    Download MetaMask →
                  </a>
                </div>
              ) : (
                "Click the button above to connect your MetaMask wallet and start signing messages."
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              Sign a Message
            </h2>
            <div className="text-sm text-gray-600">
              Connected: {shortAddress}
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Message to Sign
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter your message here..."
                className="input-field h-24 resize-none"
                disabled={isSigning}
              />
            </div>

            <button
              onClick={handleSignMessage}
              disabled={isSigning || !message.trim()}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSigning ? 'Signing...' : 'Sign Message'}
            </button>

            {signingError && (
              <div className="flex items-center space-x-2 p-3 bg-error-50 text-error-700 rounded-lg">
                <ExclamationTriangleIcon className="w-5 h-5" />
                <span>{signingError}</span>
              </div>
            )}

            {signingResult && (
              <div className="space-y-4 p-4 bg-success-50 rounded-lg">
                <div className="flex items-center space-x-2 text-success-700">
                  <CheckCircleIcon className="w-5 h-5" />
                  <span className="font-medium">Message signed successfully!</span>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Signature
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={signingResult.signature}
                        readOnly
                        className="input-field bg-gray-50 text-sm font-mono"
                      />
                      <button
                        onClick={() => copyToClipboard(signingResult.signature)}
                        className="btn-secondary text-sm px-3 py-2"
                      >
                        Copy
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Signed by:</span>
                      <p className="font-mono text-gray-900">{signingResult.address}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Timestamp:</span>
                      <p className="text-gray-900">
                        {new Date(signingResult.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <Link
          to="/verify"
          className="card-hover group"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                Verify Signature
              </h3>
              <p className="text-gray-600 mt-1">
                Verify the authenticity of a signed message
              </p>
            </div>
            <ArrowRightIcon className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors" />
          </div>
        </Link>

        <Link
          to="/history"
          className="card-hover group"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                View History
              </h3>
              <p className="text-gray-600 mt-1">
                Browse your signature and verification history
              </p>
            </div>
            <ArrowRightIcon className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors" />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Home; 