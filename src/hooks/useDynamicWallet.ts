import { useDynamicContext } from '@dynamic-labs/sdk-react-core';
import { useState, useCallback, useEffect } from 'react';

export interface SignedMessage {
  id: string;
  message: string;
  signature: string;
  timestamp: number;
  signer?: string;
  isValid?: boolean;
}

export const useDynamicWallet = () => {
  const { user, primaryWallet } = useDynamicContext();
  
  const [isSigningMessage, setIsSigningMessage] = useState(false);
  const [signedMessages, setSignedMessages] = useState<SignedMessage[]>([]);

  const address = primaryWallet?.address;
  const isConnected = !!user && !!primaryWallet;
  const isAuthenticated = !!user;

  // Load messages for current wallet when wallet changes
  useEffect(() => {
    if (address) {
      try {
        const storageKey = `signedMessages_${address}`;
        const stored = localStorage.getItem(storageKey);
        const messages = stored ? JSON.parse(stored) : [];
        setSignedMessages(messages);
      } catch (error) {
        console.error('Error loading messages from localStorage:', error);
        setSignedMessages([]);
      }
    } else {
      setSignedMessages([]);
    }
  }, [address]);

  const signMessage = useCallback(async (message: string): Promise<{ signature: string; messageId: string } | null> => {
    if (!primaryWallet || !address || !message.trim()) {
      throw new Error('Wallet not connected or message is empty');
    }

    setIsSigningMessage(true);
    try {
      // Sign the message using Dynamic's wallet connector
      const signature = await primaryWallet.signMessage(message);

      if (!signature) {
        throw new Error('Failed to sign message');
      }

      // Create signed message object
      const signedMessage: SignedMessage = {
        id: crypto.randomUUID(),
        message: message.trim(),
        signature,
        timestamp: Date.now(),
        signer: address,
      };

      // Update local state and localStorage with wallet-specific key
      setSignedMessages(prevMessages => {
        const newMessages = [signedMessage, ...prevMessages];
        
        // Save to localStorage
        if (address) {
          try {
            const storageKey = `signedMessages_${address}`;
            localStorage.setItem(storageKey, JSON.stringify(newMessages));
          } catch (error) {
            console.warn('Failed to save to localStorage:', error);
          }
        }
        
        return newMessages;
      });

      return { signature, messageId: signedMessage.id };
    } catch (error) {
      console.error('Error signing message:', error);
      throw error;
    } finally {
      setIsSigningMessage(false);
    }
  }, [primaryWallet, address]);

  const updateMessageVerification = useCallback((id: string, isValid: boolean, signer?: string) => {
    setSignedMessages(prevMessages => {
      const updatedMessages = prevMessages.map(msg => 
        msg.id === id ? { ...msg, isValid, signer } : msg
      );
      
      // Save to localStorage
      if (address) {
        try {
          const storageKey = `signedMessages_${address}`;
          localStorage.setItem(storageKey, JSON.stringify(updatedMessages));
        } catch (error) {
          console.warn('Failed to save to localStorage:', error);
        }
      }
      
      return updatedMessages;
    });
  }, [address]);

  const clearHistory = useCallback(() => {
    setSignedMessages([]);
    
    if (address) {
      try {
        const storageKey = `signedMessages_${address}`;
        localStorage.removeItem(storageKey);
      } catch (error) {
        console.warn('Failed to remove from localStorage:', error);
      }
    }
  }, [address]);

  const getFormattedAddress = useCallback(() => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }, [address]);

  return {
    // Authentication state
    user,
    isAuthenticated,
    
    // Wallet state
    address,
    isConnected,
    isLoading: isSigningMessage, // Add isLoading property
    formattedAddress: getFormattedAddress(),
    
    // Message signing
    signMessage,
    isSigningMessage,
    
    // Message history
    signedMessages,
    updateMessageVerification,
    clearHistory,
  };
};
