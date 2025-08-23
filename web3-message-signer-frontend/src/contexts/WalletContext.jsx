import React, { createContext, useContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';

const WalletContext = createContext();

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

export const WalletProvider = ({ children }) => {
  const [walletAddress, setWalletAddress] = useState(null);
  const [walletProvider, setWalletProvider] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionError, setConnectionError] = useState(null);

  useEffect(() => {
    checkIfWalletIsConnected();
    
    if (typeof window.ethereum !== 'undefined') {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
      
      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, []);

  const checkIfWalletIsConnected = async () => {
    try {
      if (typeof window.ethereum !== 'undefined') {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
          const provider = new ethers.BrowserProvider(window.ethereum);
          setWalletProvider(provider);
        }
      }
    } catch (error) {
      setConnectionError('Failed to check wallet connection');
    }
  };

  const handleAccountsChanged = (accounts) => {
    if (accounts.length > 0) {
      setWalletAddress(accounts[0]);
    } else {
      setWalletAddress(null);
      setWalletProvider(null);
    }
  };

  const handleChainChanged = () => {
    window.location.reload();
  };

  const connectWallet = async () => {
    try {
      setIsConnecting(true);
      setConnectionError(null);

      if (typeof window.ethereum === 'undefined') {
        throw new Error('MetaMask is not installed. Please install MetaMask first.');
      }

      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      if (accounts.length > 0) {
        setWalletAddress(accounts[0]);
        const provider = new ethers.BrowserProvider(window.ethereum);
        setWalletProvider(provider);
        return accounts[0];
      } else {
        throw new Error('No accounts found');
      }
    } catch (error) {
      setConnectionError(error.message);
      throw error;
    } finally {
      setIsConnecting(false);
    }
  };

  const getWalletProvider = async () => {
    try {
      if (walletProvider) {
        return walletProvider;
      }
      
      if (typeof window.ethereum !== 'undefined') {
        const provider = new ethers.BrowserProvider(window.ethereum);
        setWalletProvider(provider);
        return provider;
      }
      
      throw new Error('No wallet provider available');
    } catch (error) {
      throw error;
    }
  };

  const signMessage = async (message) => {
    try {
      if (!walletAddress) {
        await connectWallet();
      }

      const provider = await getWalletProvider();
      const signer = await provider.getSigner();
      
      const signature = await signer.signMessage(message);
      const address = await signer.getAddress();
      
      return {
        message,
        signature,
        address,
      };
    } catch (error) {
      throw new Error('Failed to sign message: ' + error.message);
    }
  };

  const disconnectWallet = async () => {
    try {
      setWalletAddress(null);
      setWalletProvider(null);
      setConnectionError(null);
    } catch (error) {
      setConnectionError('Failed to disconnect wallet');
    }
  };

  const getWalletBalance = async () => {
    try {
      const provider = await getWalletProvider();
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const balance = await provider.getBalance(address);
      return ethers.formatEther(balance);
    } catch (error) {
      throw error;
    }
  };

  const getNetworkInfo = async () => {
    try {
      const provider = await getWalletProvider();
      const network = await provider.getNetwork();
      return {
        chainId: network.chainId,
        name: network.name,
      };
    } catch (error) {
      throw error;
    }
  };

  const value = {
    walletAddress,
    walletProvider,
    isConnecting,
    connectionError,
    connectWallet,
    signMessage,
    disconnectWallet,
    getWalletProvider,
    getWalletBalance,
    getNetworkInfo,
    isConnected: !!walletAddress,
    shortAddress: walletAddress ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : null,
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}; 