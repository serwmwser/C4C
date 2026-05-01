import { ethers } from 'ethers';
import { C4C_TOKEN, GAME_CONTRACT, ERC20_ABI, NETWORK } from './config';

/**
 * Initialize Web3 provider and contracts
 */
export class Web3Service {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.c4cTokenContract = null;
    this.gameContract = null;
    this.userAddress = null;
  }

  /**
   * Connect to MetaMask or other wallet provider
   */
  async connectWallet() {
    if (typeof window.ethereum === 'undefined') {
      throw new Error('Please install MetaMask to use this feature');
    }

    try {
      // Request account access
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      this.userAddress = accounts[0];

      // Create provider and signer
      this.provider = new ethers.BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();

      // Initialize contracts
      this.c4cTokenContract = new ethers.Contract(
        C4C_TOKEN.address,
        ERC20_ABI,
        this.signer
      );

      this.gameContract = new ethers.Contract(
        GAME_CONTRACT.address,
        GAME_CONTRACT.abi,
        this.signer
      );

      // Switch to BSC network if needed
      await this.switchToBSC();

      return {
        address: this.userAddress,
        provider: this.provider,
        signer: this.signer
      };
    } catch (error) {
      console.error('Wallet connection error:', error);
      throw error;
    }
  }

  /**
   * Switch to Binance Smart Chain
   */
  async switchToBSC() {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: ethers.toBeHex(NETWORK.bsc.chainId) }],
      });
    } catch (switchError) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: ethers.toBeHex(NETWORK.bsc.chainId),
                chainName: NETWORK.bsc.name,
                nativeCurrency: {
                  name: 'BNB',
                  symbol: 'BNB',
                  decimals: 18
                },
                rpcUrls: [NETWORK.bsc.rpcUrl],
                blockExplorerUrls: [NETWORK.bsc.explorer]
              }
            ],
          });
        } catch (addError) {
          throw new Error('Failed to add BSC network to MetaMask');
        }
      } else {
        throw switchError;
      }
    }
  }

  /**
   * Get C4C token balance for user
   */
  async getC4CBalance(address = null) {
    if (!this.c4cTokenContract) {
      throw new Error('Wallet not connected');
    }

    const targetAddress = address || this.userAddress;
    const balance = await this.c4cTokenContract.balanceOf(targetAddress);
    return ethers.formatUnits(balance, C4C_TOKEN.decimals);
  }

  /**
   * Approve game contract to spend C4C tokens
   */
  async approveGameContract(amount) {
    if (!this.c4cTokenContract) {
      throw new Error('Wallet not connected');
    }

    const amountInWei = ethers.parseUnits(amount.toString(), C4C_TOKEN.decimals);
    const tx = await this.c4cTokenContract.approve(GAME_CONTRACT.address, amountInWei);
    await tx.wait();
    return tx;
  }

  /**
   * Check if game contract is approved to spend tokens
   */
  async checkAllowance(amount) {
    if (!this.c4cTokenContract) {
      throw new Error('Wallet not connected');
    }

    const amountInWei = ethers.parseUnits(amount.toString(), C4C_TOKEN.decimals);
    const allowance = await this.c4cTokenContract.allowance(this.userAddress, GAME_CONTRACT.address);
    return allowance >= amountInWei;
  }

  /**
   * Create a new chess game with bet
   */
  async createGame(betAmount) {
    if (!this.gameContract) {
      throw new Error('Wallet not connected');
    }

    const betInWei = ethers.parseUnits(betAmount.toString(), C4C_TOKEN.decimals);
    const tx = await this.gameContract.createGame(betInWei);
    const receipt = await tx.wait();

    // Parse GameCreated event
    const event = receipt.logs.find(log => {
      try {
        const parsed = this.gameContract.interface.parseLog(log);
        return parsed && parsed.name === 'GameCreated';
      } catch {
        return false;
      }
    });

    if (event) {
      const parsed = this.gameContract.interface.parseLog(event);
      return {
        gameId: Number(parsed.args.gameId),
        txHash: receipt.transactionHash
      };
    }

    return { txHash: receipt.transactionHash };
  }

  /**
   * Accept an existing game
   */
  async acceptGame(gameId) {
    if (!this.gameContract) {
      throw new Error('Wallet not connected');
    }

    const tx = await this.gameContract.acceptGame(gameId);
    const receipt = await tx.wait();
    return { txHash: receipt.transactionHash };
  }

  /**
   * Complete a game (owner only)
   */
  async completeGame(gameId, winnerAddress) {
    if (!this.gameContract) {
      throw new Error('Wallet not connected');
    }

    const tx = await this.gameContract.completeGame(gameId, winnerAddress);
    const receipt = await tx.wait();
    return { txHash: receipt.transactionHash };
  }

  /**
   * Cancel a game
   */
  async cancelGame(gameId) {
    if (!this.gameContract) {
      throw new Error('Wallet not connected');
    }

    const tx = await this.gameContract.cancelGame(gameId);
    const receipt = await tx.wait();
    return { txHash: receipt.transactionHash };
  }

  /**
   * Get game details
   */
  async getGameDetails(gameId) {
    if (!this.gameContract) {
      throw new Error('Wallet not connected');
    }

    const game = await this.gameContract.getGame(gameId);
    return {
      playerWhite: game.playerWhite,
      playerBlack: game.playerBlack !== ethers.ZeroAddress ? game.playerBlack : null,
      betAmount: ethers.formatUnits(game.betAmount, C4C_TOKEN.decimals),
      status: Number(game.status),
      createdAt: Number(game.createdAt),
      winner: game.winner !== ethers.ZeroAddress ? game.winner : null
    };
  }

  /**
   * Get all games for a player
   */
  async getPlayerGames(address = null) {
    if (!this.gameContract) {
      throw new Error('Wallet not connected');
    }

    const targetAddress = address || this.userAddress;
    const gameIds = await this.gameContract.getPlayerGames(targetAddress);
    return gameIds.map(id => Number(id));
  }

  /**
   * Disconnect wallet
   */
  disconnect() {
    this.provider = null;
    this.signer = null;
    this.c4cTokenContract = null;
    this.gameContract = null;
    this.userAddress = null;
  }
}

// Export singleton instance
export const web3Service = new Web3Service();
