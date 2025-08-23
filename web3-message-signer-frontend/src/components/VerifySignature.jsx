import React, { useState, useEffect } from 'react';
import { useSignature } from '../contexts/SignatureContext';
import { useWallet } from '../contexts/WalletContext';
import { 
  DocumentMagnifyingGlassIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  ClipboardDocumentIcon,
  ClipboardDocumentCheckIcon
} from '@heroicons/react/24/outline';

const VerifySignature = () => {
  const { verifySignature, isVerifying, verificationResult, verificationError, clearVerification } = useSignature();
  const { walletAddress } = useWallet();
  
  const [formData, setFormData] = useState({
    message: '',
    signature: '',
    expectedSigner: '',
  });
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    if (walletAddress && !formData.expectedSigner) {
      setFormData(prev => ({
        ...prev,
        expectedSigner: walletAddress,
      }));
    }
  }, [walletAddress, formData.expectedSigner]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.message.trim() || !formData.signature.trim() || !formData.expectedSigner.trim()) {
      return;
    }

    try {
      await verifySignature(formData.message, formData.signature, formData.expectedSigner);
    } catch (error) {
      setVerificationError(error.message);
    }
  };

  const handleClear = () => {
    setFormData({ message: '', signature: '', expectedSigner: '' });
    clearVerification();
  };

  const copyToClipboard = async (text, fieldName) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (error) {
      setCopiedField('error');
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const isFormValid = formData.message.trim() && formData.signature.trim() && formData.expectedSigner.trim();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <DocumentMagnifyingGlassIcon className="w-8 h-8 text-primary-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Verify Signature
        </h1>
        <p className="text-lg text-gray-600">
          Verify the authenticity of an Ethereum message signature
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Verification Form */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Enter Signature Details
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Original Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Enter the original message that was signed..."
                className="input-field h-24 resize-none"
                required
              />
            </div>

            <div>
              <label htmlFor="signature" className="block text-sm font-medium text-gray-700 mb-2">
                Signature
              </label>
              <input
                type="text"
                id="signature"
                name="signature"
                value={formData.signature}
                onChange={handleInputChange}
                placeholder="0x..."
                className="input-field font-mono text-sm"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Enter the Ethereum signature (0x + 130 hex characters)
              </p>
            </div>

            <div>
              <label htmlFor="expectedSigner" className="block text-sm font-medium text-gray-700 mb-2">
                Expected Signer Address
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  id="expectedSigner"
                  name="expectedSigner"
                  value={formData.expectedSigner}
                  onChange={handleInputChange}
                  placeholder="0x..."
                  className="input-field font-mono text-sm flex-1"
                  required
                />
                {walletAddress && (
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, expectedSigner: walletAddress }))}
                    className="btn-secondary text-sm px-3 py-2 whitespace-nowrap"
                  >
                    Use My Address
                  </button>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Enter the Ethereum address that should have signed this message
              </p>
            </div>

            <div className="flex space-x-3">
              <button
                type="submit"
                disabled={!isFormValid || isVerifying}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isVerifying ? 'Verifying...' : 'Verify Signature'}
              </button>
              
              <button
                type="button"
                onClick={handleClear}
                className="btn-secondary"
              >
                Clear
              </button>
            </div>
          </form>
        </div>

        {/* Results Panel */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Verification Result
          </h2>

          {isVerifying && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Verifying signature...</p>
            </div>
          )}

          {verificationError && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2 p-4 bg-error-50 text-error-700 rounded-lg">
                <XCircleIcon className="w-6 h-6" />
                <span className="font-medium">Verification Failed</span>
              </div>
              <p className="text-sm text-gray-600">{verificationError}</p>
            </div>
          )}

          {verificationResult && (
            <div className="space-y-4">
              {/* Status */}
              <div className={`flex items-center space-x-2 p-4 rounded-lg ${
                verificationResult.isValid 
                  ? 'bg-success-50 text-success-700' 
                  : 'bg-error-50 text-error-700'
              }`}>
                {verificationResult.isValid ? (
                  <CheckCircleIcon className="w-6 h-6" />
                ) : (
                  <XCircleIcon className="w-6 h-6" />
                )}
                <span className="font-medium">
                  {verificationResult.isValid ? 'Signature Valid' : 'Signature Invalid'}
                </span>
              </div>

              {/* Signer Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Signer Address
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={verificationResult.signer || 'Unknown'}
                    readOnly
                    className="input-field bg-gray-50 font-mono text-sm"
                  />
                  <button
                    onClick={() => copyToClipboard(verificationResult.signer || '', 'signer')}
                    className="btn-secondary text-sm px-3 py-2"
                  >
                    {copiedField === 'signer' ? (
                      <ClipboardDocumentCheckIcon className="w-4 h-4" />
                    ) : (
                      <ClipboardDocumentIcon className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Original Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Original Message
                </label>
                <div className="flex items-center space-x-2">
                  <textarea
                    value={verificationResult.originalMessage}
                    readOnly
                    className="input-field bg-gray-50 h-20 resize-none text-sm"
                  />
                  <button
                    onClick={() => copyToClipboard(verificationResult.originalMessage, 'message')}
                    className="btn-secondary text-sm px-3 py-2"
                  >
                    {copiedField === 'message' ? (
                      <ClipboardDocumentCheckIcon className="w-4 h-4" />
                    ) : (
                      <ClipboardDocumentIcon className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Verification Details */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Verified at:</span>
                  <p className="text-gray-900">
                    {new Date(verificationResult.verifiedAt).toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600">Status:</span>
                  <p className={`font-medium ${
                    verificationResult.isValid ? 'text-success-600' : 'text-error-600'
                  }`}>
                    {verificationResult.isValid ? 'Valid' : 'Invalid'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {!isVerifying && !verificationResult && !verificationError && (
            <div className="text-center py-8 text-gray-500">
              <DocumentMagnifyingGlassIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>Enter a message and signature above to verify</p>
            </div>
          )}
        </div>
      </div>

      {/* Help Section */}
      <div className="mt-12 card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          How to Verify a Signature
        </h3>
        <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">1. Get the Original Message</h4>
            <p>You need the exact message that was originally signed. Even a single character difference will cause verification to fail.</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">2. Copy the Signature</h4>
            <p>Copy the complete signature starting with "0x" followed by 130 hexadecimal characters.</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">3. Verify</h4>
            <p>Click "Verify Signature" to check if the signature matches the message and recover the signer's address.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifySignature; 