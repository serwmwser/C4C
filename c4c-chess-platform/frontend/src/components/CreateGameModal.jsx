import React, { useState } from 'react';
import { useWeb3 } from '../contexts/Web3Context';
import { BETTING } from '../utils/config';

export default function CreateGameModal({ isOpen, onClose, onCreateGame }) {
  const [betAmount, setBetAmount] = useState(50000);
  const [isCreating, setIsCreating] = useState(false);
  const { c4cBalance } = useWeb3();

  if (!isOpen) return null;

  const handleCreate = async () => {
    setIsCreating(true);
    try {
      await onCreateGame(betAmount);
      onClose();
    } catch (error) {
      console.error('Failed to create game:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const incrementBet = () => {
    if (betAmount < BETTING.maxBet) {
      setBetAmount(Math.min(betAmount + BETTING.step, BETTING.maxBet));
    }
  };

  const decrementBet = () => {
    if (betAmount > BETTING.minBet) {
      setBetAmount(Math.max(betAmount - BETTING.step, BETTING.minBet));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="card max-w-md w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Create New Game</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">
            ×
          </button>
        </div>

        <div className="space-y-6">
          {/* Bet Amount */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Bet Amount (C4C Tokens)
            </label>
            <div className="flex items-center space-x-4">
              <button
                onClick={decrementBet}
                disabled={betAmount <= BETTING.minBet}
                className="w-12 h-12 rounded-lg bg-accent hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                -
              </button>
              <div className="flex-1 text-center">
                <div className="text-3xl font-bold text-c4c">
                  {betAmount.toLocaleString()}
                </div>
                <div className="text-sm text-gray-400">C4C Tokens</div>
              </div>
              <button
                onClick={incrementBet}
                disabled={betAmount >= BETTING.maxBet}
                className="w-12 h-12 rounded-lg bg-accent hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                +
              </button>
            </div>
            <div className="mt-2 text-xs text-gray-500">
              Min: {BETTING.minBet.toLocaleString()} | Max: {BETTING.maxBet.toLocaleString()} | Step: {BETTING.step.toLocaleString()}
            </div>
          </div>

          {/* Balance Info */}
          <div className="glass-effect p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Your Balance:</span>
              <span className="font-bold text-c4c">{parseFloat(c4cBalance).toLocaleString()} C4C</span>
            </div>
            {parseFloat(c4cBalance) < betAmount && (
              <div className="mt-2 text-sm text-red-400">
                Insufficient balance. <a href={BETTING.buyUrl} target="_blank" rel="noopener noreferrer" className="underline">Buy C4C</a>
              </div>
            )}
          </div>

          {/* Platform Fee */}
          <div className="text-sm text-gray-400">
            <p>Platform Fee: {BETTING.platformFee}%</p>
            <p>Winner receives: {(betAmount * 2 * (1 - BETTING.platformFee / 100)).toLocaleString()} C4C</p>
          </div>

          {/* Actions */}
          <div className="flex space-x-4 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors"
              disabled={isCreating}
            >
              Cancel
            </button>
            <button
              onClick={handleCreate}
              disabled={isCreating || parseFloat(c4cBalance) < betAmount}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCreating ? 'Creating...' : `Create Game (${betAmount.toLocaleString()} C4C)`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
