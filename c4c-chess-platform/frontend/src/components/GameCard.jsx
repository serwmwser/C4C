import React from 'react';

export default function GameCard({ game, onAccept }) {
  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    return new Date(timestamp * 1000).toLocaleString();
  };

  return (
    <div className="card hover:bg-secondary/70 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-c4c">
            {game.betAmount.toLocaleString()} C4C
          </h3>
          <p className="text-sm text-gray-400">Game #{game.id}</p>
        </div>
        <span className="px-3 py-1 bg-green-600/20 text-green-400 rounded-full text-sm">
          Waiting for opponent
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Created by:</span>
          <span className="font-mono">{formatAddress(game.playerWhite)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Created at:</span>
          <span>{formatTime(game.createdAt)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Platform Fee:</span>
          <span>2.5%</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Winner receives:</span>
          <span className="text-gold font-bold">
            {(game.betAmount * 2 * 0.975).toLocaleString()} C4C
          </span>
        </div>
      </div>

      {onAccept && (
        <button onClick={() => onAccept(game.id)} className="btn-primary w-full">
          Accept Challenge
        </button>
      )}
    </div>
  );
}
