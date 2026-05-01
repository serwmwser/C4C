import React, { useState, useEffect } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import { useWeb3 } from '../contexts/Web3Context';

export default function ChessGame({ gameId, gameData, onGameComplete }) {
  const [game, setGame] = useState(new Chess());
  const [isPlayerWhite, setIsPlayerWhite] = useState(true);
  const [gameStatus, setGameStatus] = useState('active');
  const { userAddress, web3Service } = useWeb3();

  useEffect(() => {
    if (gameData) {
      // Determine player color
      if (userAddress) {
        setIsPlayerWhite(userAddress.toLowerCase() === gameData.playerWhite.toLowerCase());
      }
    }
  }, [gameData, userAddress]);

  const makeRandomMove = () => {
    const possibleMoves = game.moves();
    
    if (game.isGameOver() || game.isDraw() || possibleMoves.length === 0) {
      return;
    }

    const randomIndex = Math.floor(Math.random() * possibleMoves.length);
    game.move(possibleMoves[randomIndex]);
    setGame(new Chess(game.fen()));
  };

  function onDrop(sourceSquare, targetSquare) {
    try {
      const move = game.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: 'q',
      });

      if (move === null) return false;

      setGame(new Chess(game.fen()));
      
      // Check game status
      if (game.isGameOver()) {
        setGameStatus(game.isCheckmate() ? 'checkmate' : 'draw');
        handleGameEnd();
      } else {
        // AI makes a move after short delay
        setTimeout(makeRandomMove, 250);
      }

      return true;
    } catch (error) {
      return false;
    }
  }

  const handleGameEnd = async () => {
    if (!gameId || !onGameComplete) return;

    let winner;
    if (game.isCheckmate()) {
      // Winner is the player whose turn it is NOT (the one who delivered checkmate)
      winner = game.turn() === 'w' ? gameData.playerBlack : gameData.playerWhite;
    } else {
      // Draw - no winner
      winner = null;
    }

    await onGameComplete(gameId, winner);
  };

  const getStatusMessage = () => {
    if (game.isCheckmate()) {
      return `Checkmate! ${game.turn() === 'w' ? 'Black' : 'White'} wins!`;
    }
    if (game.isDraw()) {
      return 'Draw!';
    }
    if (game.inCheck()) {
      return 'Check!';
    }
    return `${game.turn() === 'w' ? 'White' : 'Black'}'s turn`;
  };

  return (
    <div className="card">
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-xl font-bold">
          {gameData?.betAmount ? `Game #${gameId} - ${gameData.betAmount} C4C` : 'Practice Game'}
        </h3>
        <span className={`px-3 py-1 rounded-full text-sm ${
          gameStatus === 'active' ? 'bg-green-600/20 text-green-400' :
          gameStatus === 'checkmate' ? 'bg-red-600/20 text-red-400' :
          'bg-yellow-600/20 text-yellow-400'
        }`}>
          {getStatusMessage()}
        </span>
      </div>

      <div className="chessboard-container">
        <Chessboard 
          position={game.fen()} 
          onPieceDrop={onDrop}
          boardOrientation={isPlayerWhite ? 'white' : 'black'}
          animationDuration={200}
          customDarkSquareStyle={{ backgroundColor: '#0f3460' }}
          customLightSquareStyle={{ backgroundColor: '#1a1a2e' }}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="glass-effect p-3 rounded-lg">
          <div className="text-sm text-gray-400">White</div>
          <div className="font-mono text-sm truncate">{gameData?.playerWhite || 'You'}</div>
        </div>
        <div className="glass-effect p-3 rounded-lg">
          <div className="text-sm text-gray-400">Black</div>
          <div className="font-mono text-sm truncate">{gameData?.playerBlack || 'AI'}</div>
        </div>
      </div>

      <div className="mt-4 flex justify-center space-x-4">
        <button
          onClick={() => {
            setGame(new Chess());
            setGameStatus('active');
          }}
          className="btn-secondary"
        >
          New Game
        </button>
        {gameData && (
          <button
            onClick={() => web3Service.cancelGame(gameId)}
            className="px-6 py-3 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 transition-colors"
          >
            Resign
          </button>
        )}
      </div>
    </div>
  );
}
