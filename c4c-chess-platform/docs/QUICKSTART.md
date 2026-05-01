# C4C Chess Platform - Quick Start Guide

## Overview

This platform allows players to:
- Play chess against other players or AI
- Bet C4C tokens (50,000 - 1,000,000) on games
- Win C4C tokens by defeating opponents
- All secured by smart contracts on Binance Smart Chain

## Quick Setup

### Step 1: Install Dependencies

```bash
# Install contract dependencies
cd contracts
npm install

# Install frontend dependencies  
cd ../frontend
npm install
```

### Step 2: Deploy Smart Contract

1. Create `.env` file in `contracts/` directory:
```env
PRIVATE_KEY=your_wallet_private_key_here
BSCSCAN_API_KEY=your_bscscan_api_key_here
```

2. Deploy to BSC:
```bash
cd contracts
npm run deploy:bsc
```

3. Copy the deployed contract address from the output

### Step 3: Update Frontend Configuration

Edit `frontend/src/utils/config.js` and update the game contract address:

```javascript
export const GAME_CONTRACT = {
  address: "YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE", // Replace with actual address
  // ... rest of config
};
```

**Note**: The default address is `0xCf5E5d01ADd5e2Ba62B2f6747E5CFC43e36D5005` as provided.

### Step 4: Run the Application

```bash
cd frontend
npm run dev
```

Open your browser to `http://localhost:3000`

## How to Play

### For Players:

1. **Connect Wallet**: Click "Connect Wallet" button
2. **Get C4C Tokens**: Buy from [Pink.Meme](https://www.pink.meme/token/bsc/0xaac20575371de01b4d10c4e7566d5453d72d56e7)
3. **Create Game**: 
   - Click "Create Game"
   - Select bet amount (50k, 100k, 150k... up to 1M C4C)
   - Approve token spending
   - Confirm transaction
4. **Wait for Opponent**: Another player accepts your challenge
5. **Play Chess**: Make moves to checkmate your opponent
6. **Win Prize**: Winner receives 97.5% of total pot (2.5% platform fee)

### Betting Parameters:

- **Minimum**: 50,000 C4C
- **Maximum**: 1,000,000 C4C  
- **Step**: 50,000 C4C increments
- **Platform Fee**: 2.5%

## Token Details

- **Name**: C4C
- **Address**: `0xaac20575371de01b4d10c4e7566d5453d72d56e7`
- **Network**: BSC (Binance Smart Chain)
- **Buy/Sell**: https://www.pink.meme/token/bsc/0xaac20575371de01b4d10c4e7566d5453d72d56e7

## Contract Details

- **Game Contract**: `0xCf5E5d01ADd5e2Ba62B2f6747E5CFC43e36D5005`
- **Network**: BSC Mainnet
- **Chain ID**: 56

## Development

### Smart Contracts

```bash
cd contracts

# Compile contracts
npm run compile

# Run tests
npm run test

# Deploy to BSC Testnet
npm run deploy:bsc-testnet

# Deploy to BSC Mainnet
npm run deploy:bsc
```

### Frontend

```bash
cd frontend

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## File Structure

```
c4c-chess-platform/
├── contracts/
│   ├── C4CChessGame.sol      # Main smart contract
│   ├── package.json          # Contract dependencies
│   ├── hardhat.config.js     # Hardhat config
│   └── scripts/deploy.js     # Deployment script
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Header.jsx
│   │   │   ├── ChessGame.jsx
│   │   │   ├── GameCard.jsx
│   │   │   └── CreateGameModal.jsx
│   │   ├── contexts/         # React contexts
│   │   │   └── Web3Context.jsx
│   │   ├── utils/            # Utilities
│   │   │   ├── config.js
│   │   │   └── web3.js
│   │   ├── App.jsx           # Main app
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Styles
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## Important Notes

⚠️ **Security Warnings**:

1. **Test First**: Always test on BSC testnet before using real funds
2. **Smart Contract Audit**: Get contracts audited before mainnet deployment
3. **Private Keys**: Never commit .env files or share private keys
4. **Game Verification**: Current implementation uses basic verification. Consider implementing a proper oracle for production.

## Troubleshooting

### Wallet Connection Issues

- Make sure MetaMask is installed
- Switch to BSC network in MetaMask
- Ensure you have BNB for gas fees

### Transaction Failures

- Check you have enough C4C tokens
- Verify contract is approved to spend tokens
- Check gas fees (need BNB)

### Game Not Loading

- Clear browser cache
- Check console for errors
- Verify contract address is correct

## Support

For issues or questions:
1. Check the README.md
2. Review console logs for errors
3. Ensure all configuration is correct

---

**Remember**: Cryptocurrency investments carry risk. Play responsibly!
