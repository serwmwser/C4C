import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Web3Provider } from './contexts/Web3Context';
import Header from './components/Header';

// Placeholder pages - will be created next
const HomePage = () => (
  <div className="container mx-auto px-4 py-8">
    <div className="text-center mb-12">
      <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-c4c to-red-500 bg-clip-text text-transparent">
        Welcome to C4C Chess
      </h1>
      <p className="text-xl text-gray-300 mb-8">
        Play chess and earn C4C tokens. Challenge other players or practice against AI.
      </p>
      <div className="flex justify-center space-x-4">
        <a href="#play" className="btn-primary">Play Now</a>
        <a 
          href="https://www.pink.meme/token/bsc/0xaac20575371de01b4d10c4e7566d5453d72d56e7" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          Buy C4C Tokens
        </a>
      </div>
    </div>

    {/* Features */}
    <div className="grid md:grid-cols-3 gap-6 mb-12">
      <div className="card">
        <div className="text-4xl mb-4">♔</div>
        <h3 className="text-xl font-bold mb-2">Play & Earn</h3>
        <p className="text-gray-400">
          Challenge other players and win C4C tokens. Bet from 50,000 to 1,000,000 C4C.
        </p>
      </div>
      <div className="card">
        <div className="text-4xl mb-4">🔒</div>
        <h3 className="text-xl font-bold mb-2">Secure & Fair</h3>
        <p className="text-gray-400">
          All games are secured by smart contracts on Binance Smart Chain. Transparent and fair.
        </p>
      </div>
      <div className="card">
        <div className="text-4xl mb-4">💰</div>
        <h3 className="text-xl font-bold mb-2">Low Fees</h3>
        <p className="text-gray-400">
          Only 2.5% platform fee. Winner takes 97.5% of the pot.
        </p>
      </div>
    </div>

    {/* How It Works */}
    <div className="card mb-12">
      <h2 className="text-3xl font-bold mb-6 text-center">How It Works</h2>
      <div className="grid md:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-c4c to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
            1
          </div>
          <h4 className="font-bold mb-2">Connect Wallet</h4>
          <p className="text-sm text-gray-400">Connect your MetaMask wallet to get started</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-c4c to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
            2
          </div>
          <h4 className="font-bold mb-2">Get C4C Tokens</h4>
          <p className="text-sm text-gray-400">Buy C4C tokens from Pink.Meme if you don't have any</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-c4c to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
            3
          </div>
          <h4 className="font-bold mb-2">Create or Join Game</h4>
          <p className="text-sm text-gray-400">Create a game with your bet or join an existing one</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-c4c to-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
            4
          </div>
          <h4 className="font-bold mb-2">Win & Earn</h4>
          <p className="text-sm text-gray-400">Win the game and receive your prize in C4C tokens</p>
        </div>
      </div>
    </div>

    {/* Betting Info */}
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card">
        <h3 className="text-2xl font-bold mb-4">Betting Rules</h3>
        <ul className="space-y-2 text-gray-300">
          <li className="flex items-start">
            <span className="text-c4c mr-2">✓</span>
            Minimum bet: 50,000 C4C tokens
          </li>
          <li className="flex items-start">
            <span className="text-c4c mr-2">✓</span>
            Maximum bet: 1,000,000 C4C tokens
          </li>
          <li className="flex items-start">
            <span className="text-c4c mr-2">✓</span>
            Bet step: 50,000 C4C tokens
          </li>
          <li className="flex items-start">
            <span className="text-c4c mr-2">✓</span>
            Platform fee: 2.5%
          </li>
        </ul>
      </div>
      <div className="card">
        <h3 className="text-2xl font-bold mb-4">Token Information</h3>
        <div className="space-y-2 text-gray-300">
          <div className="flex justify-between">
            <span>Token Name:</span>
            <span className="font-bold">C4C</span>
          </div>
          <div className="flex justify-between">
            <span>Contract Address:</span>
            <a 
              href="https://bscscan.com/token/0xaac20575371de01b4d10c4e7566d5453d72d56e7"
              target="_blank"
              rel="noopener noreferrer"
              className="text-c4c hover:underline truncate max-w-xs"
            >
              0xaac20575371de01b4d10c4e7566d5453d72d56e7
            </a>
          </div>
          <div className="flex justify-between">
            <span>Network:</span>
            <span>Binance Smart Chain (BSC)</span>
          </div>
          <div className="mt-4">
            <a 
              href="https://www.pink.meme/token/bsc/0xaac20575371de01b4d10c4e7566d5453d72d56e7"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-block"
            >
              Buy on Pink.Meme
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <Web3Provider>
      <Router>
        <div className="min-h-screen">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              {/* Add more routes as needed */}
            </Routes>
          </main>
          
          {/* Footer */}
          <footer className="glass-effect mt-12 py-8">
            <div className="container mx-auto px-4 text-center text-gray-400">
              <p>© 2024 C4C Chess. All rights reserved.</p>
              <p className="mt-2 text-sm">
                Play responsibly. Cryptocurrency investments carry risk.
              </p>
            </div>
          </footer>
        </div>
      </Router>
    </Web3Provider>
  );
}

export default App;
