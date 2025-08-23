import React, { createContext, useContext, useState, useEffect } from 'react';
import { signatureAPI } from '../services/api';

const SignatureContext = createContext();

export const useSignature = () => {
  const context = useContext(SignatureContext);
  if (!context) {
    throw new Error('useSignature must be used within a SignatureProvider');
  }
  return context;
};

export const SignatureProvider = ({ children }) => {
  const [signatureHistory, setSignatureHistory] = useState([]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);
  const [verificationError, setVerificationError] = useState(null);

  useEffect(() => {
    const savedHistory = localStorage.getItem('signatureHistory');
    if (savedHistory) {
      try {
        setSignatureHistory(JSON.parse(savedHistory));
      } catch (error) {
        setSignatureHistory([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('signatureHistory', JSON.stringify(signatureHistory));
  }, [signatureHistory]);

  const addSignatureToHistory = (signatureData) => {
    const newSignature = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      ...signatureData,
    };
    
    setSignatureHistory(prev => [newSignature, ...prev].slice(0, 50));
  };

  const verifySignature = async (message, signature, expectedSigner) => {
    try {
      setIsVerifying(true);
      setVerificationError(null);
      setVerificationResult(null);

      const result = await signatureAPI.verifySignature(message, signature, expectedSigner);
      
      if (result.success) {
        setVerificationResult(result.data);
        
        addSignatureToHistory({
          message,
          signature,
          expectedSigner,
          isValid: result.data.isValid,
          signer: result.data.signer,
          verifiedAt: result.data.verifiedAt,
        });
      } else {
        setVerificationError(result.error || 'Verification failed');
      }

      return result;
    } catch (error) {
      setVerificationError(error.message);
      throw error;
    } finally {
      setIsVerifying(false);
    }
  };

  const clearVerification = () => {
    setVerificationResult(null);
    setVerificationError(null);
  };

  const removeSignatureFromHistory = (id) => {
    setSignatureHistory(prev => prev.filter(sig => sig.id !== id));
  };

  const clearHistory = () => {
    setSignatureHistory([]);
  };

  const getSignatureStats = () => {
    const total = signatureHistory.length;
    const valid = signatureHistory.filter(sig => sig.isValid).length;
    const invalid = total - valid;
    
    return {
      total,
      valid,
      invalid,
      successRate: total > 0 ? ((valid / total) * 100).toFixed(1) : 0,
    };
  };

  const exportHistory = () => {
    const dataStr = JSON.stringify(signatureHistory, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `signature-history-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const value = {
    signatureHistory,
    isVerifying,
    verificationResult,
    verificationError,
    
    verifySignature,
    addSignatureToHistory,
    removeSignatureFromHistory,
    clearHistory,
    clearVerification,
    exportHistory,
    
    signatureStats: getSignatureStats(),
    hasHistory: signatureHistory.length > 0,
  };

  return (
    <SignatureContext.Provider value={value}>
      {children}
    </SignatureContext.Provider>
  );
}; 