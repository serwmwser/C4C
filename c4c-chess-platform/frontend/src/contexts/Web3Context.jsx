import React, { createContext, useContext, useState, useEffect } from 'react';
import { web3Service } from '../utils/web3';

const Web3Context = createContext(null);

export function Web3Provider({ children }) {
  const [isConnected, setIsConnected] = useState(false);
  const [userAddress, setUserAddress] = useState(null);
  const [c4cBalance, setC4cBalance] = useState('0');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if wallet is already connected
    const checkConnection = async () => {
      if (window.ethereum && window.ethereum.selectedAddress) {
        try {
          const accounts = await window.ethereum.request({ 
            method: 'eth_accounts' 
          });
          if (accounts.length > 0) {
            setUserAddress(accounts[0]);
            setIsConnected(true);
            
            // Initialize contracts without requesting new connection
            web3Service.userAddress = accounts[0];
            web3Service.provider = new (await import('ethers')).BrowserProvider(window.ethereum);
            web3Service.signer = await web3Service.provider.getSigner();
            
            // Load balance
            const { C4C_TOKEN, ERC20_ABI } = await import('../utils/config');
            web3Service.c4cTokenContract = new (await import('ethers')).Contract(
              C4C_TOKEN.address,
              ERC20_ABI,
              web3Service.signer
            );
            
            const balance = await web3Service.getC4CBalance();
            setC4cBalance(balance);
          }
        } catch (err) {
          console.error('Error checking connection:', err);
        }
      }
    };

    checkConnection();

    // Listen for account changes
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', () => window.location.reload());
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, []);

  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      // User disconnected
      setIsConnected(false);
      setUserAddress(null);
      setC4cBalance('0');
      web3Service.disconnect();
    } else {
      // User switched accounts
      setUserAddress(accounts[0]);
      loadBalance();
    }
  };

  const connectWallet = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await web3Service.connectWallet();
      setUserAddress(result.address);
      setIsConnected(true);
      
      const balance = await web3Service.getC4CBalance();
      setC4cBalance(balance);
      
      return result;
    } catch (err) {
      setError(err.message || 'Failed to connect wallet');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const disconnectWallet = () => {
    web3Service.disconnect();
    setIsConnected(false);
    setUserAddress(null);
    setC4cBalance('0');
  };

  const loadBalance = async () => {
    try {
      const balance = await web3Service.getC4CBalance();
      setC4cBalance(balance);
    } catch (err) {
      console.error('Error loading balance:', err);
    }
  };

  const value = {
    isConnected,
    userAddress,
    c4cBalance,
    isLoading,
    error,
    connectWallet,
    disconnectWallet,
    loadBalance,
    web3Service
  };

  return (
    <Web3Context.Provider value={value}>
      {children}
    </Web3Context.Provider>
  );
}

export function useWeb3() {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error('useWeb3 must be used within a Web3Provider');
  }
  return context;
}
