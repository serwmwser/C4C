// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title C4CChessGame
 * @dev Smart contract for chess games with C4C token betting
 */
contract C4CChessGame is ReentrancyGuard, Ownable {
    
    // C4C Token Address: 0xaac20575371de01b4d10c4e7566d5453d72d56e7
    IERC20 public immutable c4cToken;
    
    // Minimum bet: 50,000 tokens (assuming 18 decimals)
    uint256 public constant MIN_BET = 50_000 * 10**18;
    
    // Maximum bet: 1,000,000 tokens
    uint256 public constant MAX_BET = 1_000_000 * 10**18;
    
    // Bet step: 50,000 tokens
    uint256 public constant BET_STEP = 50_000 * 10**18;
    
    // Platform fee percentage (2.5%)
    uint256 public constant PLATFORM_FEE = 250; // basis points (2.5%)
    uint256 public constant FEE_DENOMINATOR = 10000;
    
    enum GameStatus {
        Created,
        Accepted,
        Completed,
        Cancelled
    }
    
    struct Game {
        address playerWhite;
        address playerBlack;
        uint256 betAmount;
        GameStatus status;
        uint256 createdAt;
        uint256 acceptedAt;
        uint256 completedAt;
        address winner;
    }
    
    mapping(uint256 => Game) public games;
    mapping(address => uint256[]) public playerGames;
    uint256 public gameCount;
    
    // Events
    event GameCreated(
        uint256 indexed gameId,
        address indexed playerWhite,
        uint256 betAmount,
        uint256 timestamp
    );
    
    event GameAccepted(
        uint256 indexed gameId,
        address indexed playerBlack,
        uint256 timestamp
    );
    
    event GameCompleted(
        uint256 indexed gameId,
        address indexed winner,
        uint256 prizeAmount,
        uint256 platformFee,
        uint256 timestamp
    );
    
    event GameCancelled(
        uint256 indexed gameId,
        address indexed player,
        uint256 refundAmount,
        uint256 timestamp
    );
    
    constructor(address _c4cTokenAddress) Ownable(msg.sender) {
        c4cToken = IERC20(_c4cTokenAddress);
    }
    
    /**
     * @dev Create a new chess game with bet
     * @param _betAmount Bet amount in C4C tokens
     * @return gameId The ID of the created game
     */
    function createGame(uint256 _betAmount) external nonReentrant returns (uint256) {
        require(_betAmount >= MIN_BET, "Bet below minimum");
        require(_betAmount <= MAX_BET, "Bet above maximum");
        require(_betAmount % BET_STEP == 0, "Bet must be in steps of 50,000");
        
        // Transfer tokens from player to contract
        require(
            c4cToken.transferFrom(msg.sender, address(this), _betAmount),
            "Token transfer failed"
        );
        
        uint256 gameId = gameCount++;
        
        games[gameId] = Game({
            playerWhite: msg.sender,
            playerBlack: address(0),
            betAmount: _betAmount,
            status: GameStatus.Created,
            createdAt: block.timestamp,
            acceptedAt: 0,
            completedAt: 0,
            winner: address(0)
        });
        
        playerGames[msg.sender].push(gameId);
        
        emit GameCreated(gameId, msg.sender, _betAmount, block.timestamp);
        
        return gameId;
    }
    
    /**
     * @dev Accept an existing game
     * @param _gameId The ID of the game to accept
     */
    function acceptGame(uint256 _gameId) external nonReentrant {
        Game storage game = games[_gameId];
        
        require(game.status == GameStatus.Created, "Game not available");
        require(msg.sender != game.playerWhite, "Cannot play against yourself");
        require(game.betAmount > 0, "Invalid bet amount");
        
        // Transfer tokens from challenger to contract
        require(
            c4cToken.transferFrom(msg.sender, address(this), game.betAmount),
            "Token transfer failed"
        );
        
        game.playerBlack = msg.sender;
        game.status = GameStatus.Accepted;
        game.acceptedAt = block.timestamp;
        
        playerGames[msg.sender].push(_gameId);
        
        emit GameAccepted(_gameId, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Complete a game and distribute prizes
     * @param _gameId The ID of the completed game
     * @param _winner Address of the winner (playerWhite or playerBlack)
     * @dev In production, this should be called by a verified game result oracle
     */
    function completeGame(uint256 _gameId, address _winner) external nonReentrant onlyOwner {
        Game storage game = games[_gameId];
        
        require(game.status == GameStatus.Accepted, "Game not in progress");
        require(
            _winner == game.playerWhite || _winner == game.playerBlack,
            "Winner must be a player"
        );
        
        uint256 totalPot = game.betAmount * 2;
        uint256 platformFeeAmount = (totalPot * PLATFORM_FEE) / FEE_DENOMINATOR;
        uint256 winnerPrize = totalPot - platformFeeAmount;
        
        game.status = GameStatus.Completed;
        game.completedAt = block.timestamp;
        game.winner = _winner;
        
        // Transfer platform fee to owner
        require(
            c4cToken.transfer(owner(), platformFeeAmount),
            "Platform fee transfer failed"
        );
        
        // Transfer prize to winner
        require(
            c4cToken.transfer(_winner, winnerPrize),
            "Prize transfer failed"
        );
        
        emit GameCompleted(_gameId, _winner, winnerPrize, platformFeeAmount, block.timestamp);
    }
    
    /**
     * @dev Cancel a game and refund player
     * @param _gameId The ID of the game to cancel
     * @dev Only creator can cancel before game is accepted
     */
    function cancelGame(uint256 _gameId) external nonReentrant {
        Game storage game = games[_gameId];
        
        require(game.status == GameStatus.Created, "Game cannot be cancelled");
        require(msg.sender == game.playerWhite, "Only creator can cancel");
        
        uint256 refundAmount = game.betAmount;
        
        game.status = GameStatus.Cancelled;
        
        // Refund tokens to creator
        require(
            c4cToken.transfer(msg.sender, refundAmount),
            "Refund transfer failed"
        );
        
        emit GameCancelled(_gameId, msg.sender, refundAmount, block.timestamp);
    }
    
    /**
     * @dev Get game details
     * @param _gameId The ID of the game
     */
    function getGame(uint256 _gameId) external view returns (
        address playerWhite,
        address playerBlack,
        uint256 betAmount,
        GameStatus status,
        uint256 createdAt,
        address winner
    ) {
        Game storage game = games[_gameId];
        return (
            game.playerWhite,
            game.playerBlack,
            game.betAmount,
            game.status,
            game.createdAt,
            game.winner
        );
    }
    
    /**
     * @dev Get all games for a player
     * @param _player Address of the player
     */
    function getPlayerGames(address _player) external view returns (uint256[] memory) {
        return playerGames[_player];
    }
    
    /**
     * @dev Emergency withdrawal for owner
     * @dev Use only in case of emergency
     */
    function emergencyWithdraw() external onlyOwner {
        uint256 balance = c4cToken.balanceOf(address(this));
        require(c4cToken.transfer(owner(), balance), "Emergency withdrawal failed");
    }
    
    /**
     * @dev Update platform fee (owner only)
     * @param _newFee New fee in basis points
     */
    function updatePlatformFee(uint256 _newFee) external onlyOwner {
        require(_newFee <= 1000, "Fee too high"); // Max 10%
        PLATFORM_FEE = _newFee;
    }
}
