// C4C Token Configuration
export const C4C_TOKEN = {
  address: "0xaac20575371de01b4d10c4e7566d5453d72d56e7",
  name: "C4C",
  symbol: "C4C",
  decimals: 18,
  buyUrl: "https://www.pink.meme/token/bsc/0xaac20575371de01b4d10c4e7566d5453d72d56e7"
};

// Game Contract Configuration
export const GAME_CONTRACT = {
  address: "0xCf5E5d01ADd5e2Ba62B2f6747E5CFC43e36D5005", // Your deployed contract
  abi: [
    // Create Game
    {
      "inputs": [{"name": "_betAmount", "type": "uint256"}],
      "name": "createGame",
      "outputs": [{"name": "", "type": "uint256"}],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    // Accept Game
    {
      "inputs": [{"name": "_gameId", "type": "uint256"}],
      "name": "acceptGame",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    // Complete Game
    {
      "inputs": [
        {"name": "_gameId", "type": "uint256"},
        {"name": "_winner", "type": "address"}
      ],
      "name": "completeGame",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    // Cancel Game
    {
      "inputs": [{"name": "_gameId", "type": "uint256"}],
      "name": "cancelGame",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    // Get Game
    {
      "inputs": [{"name": "_gameId", "type": "uint256"}],
      "name": "getGame",
      "outputs": [
        {"name": "playerWhite", "type": "address"},
        {"name": "playerBlack", "type": "address"},
        {"name": "betAmount", "type": "uint256"},
        {"name": "status", "type": "uint8"},
        {"name": "createdAt", "type": "uint256"},
        {"name": "winner", "type": "address"}
      ],
      "stateMutability": "view",
      "type": "function"
    },
    // Get Player Games
    {
      "inputs": [{"name": "_player", "type": "address"}],
      "name": "getPlayerGames",
      "outputs": [{"name": "", "type": "uint256[]"}],
      "stateMutability": "view",
      "type": "function"
    },
    // Events
    {
      "anonymous": false,
      "inputs": [
        {"indexed": true, "name": "gameId", "type": "uint256"},
        {"indexed": true, "name": "playerWhite", "type": "address"},
        {"indexed": false, "name": "betAmount", "type": "uint256"},
        {"indexed": false, "name": "timestamp", "type": "uint256"}
      ],
      "name": "GameCreated",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {"indexed": true, "name": "gameId", "type": "uint256"},
        {"indexed": true, "name": "playerBlack", "type": "address"},
        {"indexed": false, "name": "timestamp", "type": "uint256"}
      ],
      "name": "GameAccepted",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {"indexed": true, "name": "gameId", "type": "uint256"},
        {"indexed": true, "name": "winner", "type": "address"},
        {"indexed": false, "name": "prizeAmount", "type": "uint256"},
        {"indexed": false, "name": "platformFee", "type": "uint256"},
        {"indexed": false, "name": "timestamp", "type": "uint256"}
      ],
      "name": "GameCompleted",
      "type": "event"
    }
  ]
};

// Betting Configuration
export const BETTING = {
  minBet: 50000, // 50,000 C4C tokens
  maxBet: 1000000, // 1,000,000 C4C tokens
  step: 50000, // 50,000 C4C tokens
  platformFee: 2.5 // 2.5%
};

// Network Configuration
export const NETWORK = {
  bsc: {
    chainId: 56,
    name: "Binance Smart Chain",
    rpcUrl: "https://bsc-dataseed.binance.org/",
    explorer: "https://bscscan.com"
  },
  bscTestnet: {
    chainId: 97,
    name: "BSC Testnet",
    rpcUrl: "https://data-seed-preload.bnbchain.org/",
    explorer: "https://testnet.bscscan.com"
  }
};

// ERC20 Token ABI (for C4C token interactions)
export const ERC20_ABI = [
  {
    "constant": true,
    "inputs": [{"name": "_owner", "type": "address"}],
    "name": "balanceOf",
    "outputs": [{"name": "balance", "type": "uint256"}],
    "type": "function"
  },
  {
    "constant": false,
    "inputs": [
      {"name": "_spender", "type": "address"},
      {"name": "_value", "type": "uint256"}
    ],
    "name": "approve",
    "outputs": [{"name": "", "type": "bool"}],
    "type": "function"
  },
  {
    "constant": false,
    "inputs": [
      {"name": "_from", "type": "address"},
      {"name": "_to", "type": "address"},
      {"name": "_value", "type": "uint256"}
    ],
    "name": "transferFrom",
    "outputs": [{"name": "", "type": "bool"}],
    "type": "function"
  },
  {
    "constant": true,
    "inputs": [],
    "name": "decimals",
    "outputs": [{"name": "", "type": "uint8"}],
    "type": "function"
  },
  {
    "constant": true,
    "inputs": [],
    "name": "symbol",
    "outputs": [{"name": "", "type": "string"}],
    "type": "function"
  }
];
