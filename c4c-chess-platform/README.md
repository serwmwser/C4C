# C4C Chess Platform

A decentralized chess platform where players can compete against each other and earn C4C tokens. Built on Binance Smart Chain (BSC).

## Features

- 🎮 **Play Chess**: Challenge other players or practice against AI
- 💰 **Earn C4C Tokens**: Win games and earn C4C tokens
- 🔒 **Secure**: All games secured by smart contracts on BSC
- 💸 **Low Fees**: Only 2.5% platform fee
- 📱 **Responsive**: Works on desktop and mobile devices

## Betting Rules

- **Minimum Bet**: 50,000 C4C tokens
- **Maximum Bet**: 1,000,000 C4C tokens
- **Bet Step**: 50,000 C4C tokens
- **Platform Fee**: 2.5%
- **Winner Takes**: 97.5% of the pot

## Token Information

- **Token Name**: C4C
- **Token Address**: `0xaac20575371de01b4d10c4e7566d5453d72d56e7`
- **Network**: Binance Smart Chain (BSC)
- **Buy/Sell**: [Pink.Meme](https://www.pink.meme/token/bsc/0xaac20575371de01b4d10c4e7566d5453d72d56e7)

## Project Structure

```
c4c-chess-platform/
├── contracts/              # Smart contracts
│   ├── C4CChessGame.sol   # Main game contract
│   ├── package.json       # Contract dependencies
│   ├── hardhat.config.js  # Hardhat configuration
│   └── scripts/
│       └── deploy.js      # Deployment script
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── contexts/      # React contexts
│   │   ├── utils/         # Utility functions
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── package.json       # Frontend dependencies
│   └── vite.config.js     # Vite configuration
├── backend/               # Backend server (optional)
│   └── src/
└── docs/                  # Documentation
```

## Prerequisites

- Node.js v18+ 
- npm or yarn
- MetaMask or other Web3 wallet
- C4C tokens for betting

## Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd c4c-chess-platform
```

### 2. Install Smart Contract Dependencies

```bash
cd contracts
npm install
```

### 3. Deploy Smart Contract

Create a `.env` file in the `contracts` directory:

```env
PRIVATE_KEY=your_wallet_private_key
BSCSCAN_API_KEY=your_bscscan_api_key
```

Deploy to BSC:

```bash
npm run deploy:bsc
```

Or deploy to BSC Testnet:

```bash
npm run deploy:bsc-testnet
```

### 4. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 5. Run Frontend Development Server

```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Usage

### 1. Connect Wallet

Click "Connect Wallet" to connect your MetaMask or other Web3 wallet.

### 2. Get C4C Tokens

If you don't have C4C tokens, buy them from [Pink.Meme](https://www.pink.meme/token/bsc/0xaac20575371de01b4d10c4e7566d5453d72d56e7).

### 3. Create a Game

1. Click "Create Game"
2. Select your bet amount (50,000 - 1,000,000 C4C)
3. Approve the contract to spend your C4C tokens
4. Confirm the transaction

### 4. Join a Game

1. Browse available games
2. Click "Accept Challenge" on a game you want to join
3. Approve the contract to spend your C4C tokens
4. Confirm the transaction

### 5. Play & Win

1. Make your moves on the chessboard
2. Checkmate your opponent to win
3. Winner receives 97.5% of the total pot

## Configuration

### Update Contract Address

After deploying the smart contract, update the contract address in `frontend/src/utils/config.js`:

```javascript
export const GAME_CONTRACT = {
  address: "YOUR_DEPLOYED_CONTRACT_ADDRESS",
  // ...
};
```

## Technology Stack

### Smart Contracts
- Solidity ^0.8.19
- OpenZeppelin Contracts
- Hardhat

### Frontend
- React 18
- Vite
- Ethers.js
- TailwindCSS
- react-chessboard
- chess.js

## Security Considerations

⚠️ **Important**: This is a beta version. Before using with real funds:

1. Audit the smart contracts
2. Test thoroughly on BSC testnet
3. Implement proper game verification (oracle)
4. Add rate limiting and anti-cheat measures
5. Consider adding a dispute resolution mechanism

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

---

**Play responsibly. Cryptocurrency investments carry risk.**
