import React, { useState } from 'react';
import { useSignature } from '../contexts/SignatureContext';
import { 
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  TrashIcon,
  DocumentArrowDownIcon,
  ClipboardDocumentIcon,
  ClipboardDocumentCheckIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const SignatureHistory = () => {
  const { 
    signatureHistory, 
    removeSignatureFromHistory, 
    clearHistory, 
    exportHistory,
    signatureStats 
  } = useSignature();
  
  const [copiedId, setCopiedId] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const handleCopyToClipboard = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (error) {
      setCopiedId('error');
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleRemoveSignature = (id) => {
    if (window.confirm('Are you sure you want to remove this signature from history?')) {
      removeSignatureFromHistory(id);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all signature history? This action cannot be undone.')) {
      clearHistory();
    }
  };

  const filteredSignatures = signatureHistory
    .filter(sig => {
      if (filter === 'valid' && !sig.isValid) return false;
      if (filter === 'invalid' && sig.isValid) return false;
      if (filter === 'self-signed' && !sig.isSelfSigned) return false;
      

      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
          sig.message.toLowerCase().includes(searchLower) ||
          sig.signature.toLowerCase().includes(searchLower) ||
          (sig.signer && sig.signer.toLowerCase().includes(searchLower))
        );
      }
      
      return true;
    })
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 168) {
      return `${Math.floor(diffInHours / 24)}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const truncateText = (text, maxLength = 50) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-warning-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ClockIcon className="w-8 h-8 text-warning-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Signature History
        </h1>
        <p className="text-lg text-gray-600">
          Track all your signed messages and verification attempts
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="card text-center">
          <div className="text-2xl font-bold text-gray-900">{signatureStats.total}</div>
          <div className="text-sm text-gray-600">Total Signatures</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-success-600">{signatureStats.valid}</div>
          <div className="text-sm text-gray-600">Valid</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-error-600">{signatureStats.invalid}</div>
          <div className="text-sm text-gray-600">Invalid</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600">{signatureStats.successRate}%</div>
          <div className="text-sm text-gray-600">Success Rate</div>
        </div>
      </div>

      <div className="card mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <div>
              <label htmlFor="filter" className="block text-sm font-medium text-gray-700 mb-1">
                Filter
              </label>
              <select
                id="filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="input-field text-sm"
              >
                <option value="all">All Signatures</option>
                <option value="valid">Valid Only</option>
                <option value="invalid">Invalid Only</option>
                <option value="self-signed">Self-Signed Only</option>
              </select>
            </div>

            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
                Search
              </label>
              <input
                type="text"
                id="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search messages, signatures, or addresses..."
                className="input-field text-sm"
              />
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={exportHistory}
              disabled={!signatureStats.total}
              className="btn-secondary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <DocumentArrowDownIcon className="w-4 h-4 mr-2" />
              Export
            </button>
            <button
              onClick={handleClearHistory}
              disabled={!signatureStats.total}
              className="btn-error text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <TrashIcon className="w-4 h-4 mr-2" />
              Clear All
            </button>
          </div>
        </div>
      </div>

      {filteredSignatures.length === 0 ? (
        <div className="card text-center py-12">
          <ClockIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {signatureStats.total === 0 ? 'No signatures yet' : 'No signatures match your criteria'}
          </h3>
          <p className="text-gray-600">
            {signatureStats.total === 0 
              ? 'Start by signing a message or verifying a signature'
              : 'Try adjusting your filter or search terms'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSignatures.map((signature) => (
            <div key={signature.id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className={`flex items-center space-x-2 px-2 py-1 rounded-full text-xs font-medium ${
                      signature.isValid 
                        ? 'bg-success-100 text-success-700' 
                        : 'bg-error-100 text-error-700'
                    }`}>
                      {signature.isValid ? (
                        <CheckCircleIcon className="w-3 h-3" />
                      ) : (
                        <XCircleIcon className="w-3 h-3" />
                      )}
                      <span>{signature.isValid ? 'Valid' : 'Invalid'}</span>
                    </div>
                    
                    {signature.isSelfSigned && (
                      <div className="flex items-center space-x-2 px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                        <span>Self-Signed</span>
                      </div>
                    )}
                    
                    <span className="text-xs text-gray-500">
                      {formatTimestamp(signature.timestamp)}
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Message
                    </label>
                    <p className="text-sm text-gray-900 bg-gray-50 p-2 rounded border">
                      {truncateText(signature.message, 100)}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Signature
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={signature.signature}
                        readOnly
                        className="input-field bg-gray-50 text-xs font-mono"
                      />
                      <button
                        onClick={() => handleCopyToClipboard(signature.signature, signature.id)}
                        className="btn-secondary text-xs px-2 py-1"
                      >
                        {copiedId === signature.id ? (
                          <ClipboardDocumentCheckIcon className="w-4 h-4" />
                        ) : (
                          <ClipboardDocumentIcon className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {signature.signer && (
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Signer Address
                      </label>
                      <p className="text-xs font-mono text-gray-900 bg-gray-50 p-2 rounded border">
                        {signature.signer}
                      </p>
                    </div>
                  )}

                  {signature.verifiedAt && (
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-gray-600">Verified at:</span>
                        <p className="text-gray-900">
                          {new Date(signature.verifiedAt).toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-600">Status:</span>
                        <p className={`font-medium ${
                          signature.isValid ? 'text-success-600' : 'text-error-600'
                        }`}>
                          {signature.isValid ? 'Valid' : 'Invalid'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="ml-4">
                  <button
                    onClick={() => handleRemoveSignature(signature.id)}
                    className="text-gray-400 hover:text-error-600 transition-colors p-1"
                    title="Remove from history"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SignatureHistory; 