import React from 'react';
import { useWeb3 } from '../contexts/Web3Context';
import { C4C_TOKEN } from '../utils/config';

export default function Header() {
  const { isConnected, userAddress, c4cBalance, connectWallet, disconnectWallet } = useWeb3();

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <header className="glass-effect sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-c4c to-red-600 rounded-lg flex items-center justify-center">
              <span className="text-2xl font-bold text-white">♔</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-c4c to-red-500 bg-clip-text text-transparent">
                C4C Chess
              </h1>
              <p className="text-xs text-gray-400">Play & Earn with C4C Tokens</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#play" className="text-gray-300 hover:text-white transition-colors">
              Play
            </a>
            <a href="#games" className="text-gray-300 hover:text-white transition-colors">
              Games
            </a>
            <a href="#leaderboard" className="text-gray-300 hover:text-white transition-colors">
              Leaderboard
            </a>
            <a 
              href={C4C_TOKEN.buyUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Buy C4C
            </a>
          </nav>

          {/* Wallet Connection */}
          <div className="flex items-center space-x-4">
            {isConnected ? (
              <div className="flex items-center space-x-4">
                <div className="text-right hidden sm:block">
                  <div className="text-sm text-gray-400">C4C Balance</div>
                  <div className="font-bold text-c4c">{parseFloat(c4cBalance).toLocaleString()} C4C</div>
                </div>
                <div className="glass-effect px-4 py-2 rounded-lg">
                  <div className="text-sm text-gray-400">{formatAddress(userAddress)}</div>
                </div>
                <button
                  onClick={disconnectWallet}
                  className="px-4 py-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 transition-colors"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button onClick={connectWallet} className="btn-primary">
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
