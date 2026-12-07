import React, { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import {
  useWeb3Modal,
  useWeb3ModalProvider,
  useWeb3ModalAccount,
  useWeb3ModalState,
  useDisconnect,
} from '@web3modal/ethers/react';
import { 
  Wallet, 
  Send, 
  Download, 
  AlertCircle, 
  CheckCircle2, 
  Loader2,
  Copy,
  ExternalLink
} from 'lucide-react';

// USDT Contract ABI (minimal for transfer)
const USDT_ABI = [
  "function transfer(address to, uint256 amount) returns (bool)",
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)"
];

// USDT Contract Addresses
const USDT_CONTRACTS = {
  1: "0xdAC17F958D2ee523a2206206994597C13D831ec7", // Ethereum Mainnet
  56: "0x55d398326f99059fF775485246999027B3197955", // BSC Mainnet
  137: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F", // Polygon
  // Add more networks as needed
};

const CryptoTransactionComponent = ({ 
  mode = 'deposit', // 'deposit' or 'withdrawal'
  onTransactionComplete,
  adminUsdtAddress = '',
  userUsdtAddress = '',
  className = ''
}) => {
  const { open } = useWeb3Modal();
  const { walletProvider } = useWeb3ModalProvider();
  const { address, chainId, isConnected } = useWeb3ModalAccount();
  const { selectedNetworkId } = useWeb3ModalState();
  const { disconnect } = useDisconnect();

  // Component state
  const [amount, setAmount] = useState('');
  const [toAddress, setToAddress] = useState('');
  const [fromAddress, setFromAddress] = useState('');
  const [balance, setBalance] = useState('0');
  const [isLoading, setIsLoading] = useState(false);
  const [transactionHash, setTransactionHash] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Initialize addresses based on mode
  useEffect(() => {
    if (mode === 'deposit') {
      setToAddress(adminUsdtAddress);
      setFromAddress(address || '');
    } else {
      setToAddress(userUsdtAddress);
      setFromAddress(adminUsdtAddress);
    }
  }, [mode, adminUsdtAddress, userUsdtAddress, address]);

  // Fetch USDT balance
  const fetchBalance = useCallback(async () => {
    if (!walletProvider || !address || !chainId) return;

    try {
      const provider = new ethers.BrowserProvider(walletProvider);
      const usdtAddress = USDT_CONTRACTS[chainId];
      
      if (!usdtAddress) {
        setError('USDT not supported on this network');
        return;
      }

      const contract = new ethers.Contract(usdtAddress, USDT_ABI, provider);
      const balance = await contract.balanceOf(address);
      const decimals = await contract.decimals();
      
      setBalance(ethers.formatUnits(balance, decimals));
    } catch (err) {
      console.error('Error fetching balance:', err);
      setError('Failed to fetch balance');
    }
  }, [walletProvider, address, chainId]);

  // Fetch balance when wallet connects
  useEffect(() => {
    if (isConnected && mode === 'deposit') {
      fetchBalance();
    }
  }, [isConnected, fetchBalance, mode]);

  // Handle transaction
  const handleTransaction = async () => {
    if (!amount || !toAddress || !fromAddress) {
      setError('Please fill in all required fields');
      return;
    }

    if (!isConnected) {
      setError('Please connect your wallet');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const provider = new ethers.BrowserProvider(walletProvider);
      const signer = await provider.getSigner();
      const usdtAddress = USDT_CONTRACTS[chainId];

      if (!usdtAddress) {
        throw new Error('USDT not supported on this network');
      }

      const contract = new ethers.Contract(usdtAddress, USDT_ABI, signer);
      const decimals = await contract.decimals();
      const amountInWei = ethers.parseUnits(amount, decimals);

      // Execute transaction
      const tx = await contract.transfer(toAddress, amountInWei);
      setTransactionHash(tx.hash);
      
      // Wait for confirmation
      const receipt = await tx.wait();
      
      if (receipt.status === 1) {
        setSuccess(`${mode === 'deposit' ? 'Deposit' : 'Withdrawal'} successful!`);
        setAmount('');
        
        // Refresh balance
        if (mode === 'deposit') {
          fetchBalance();
        }
        
        // Callback for parent component
        if (onTransactionComplete) {
          onTransactionComplete({
            hash: tx.hash,
            amount,
            toAddress,
            fromAddress,
            mode
          });
        }
      } else {
        throw new Error('Transaction failed');
      }
    } catch (err) {
      console.error('Transaction error:', err);
      setError(err.message || 'Transaction failed');
    } finally {
      setIsLoading(false);
    }
  };

  // Copy address to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  // Get explorer URL
  const getExplorerUrl = (hash) => {
    const explorers = {
      1: 'https://etherscan.io/tx/',
      56: 'https://bscscan.com/tx/',
      137: 'https://polygonscan.com/tx/',
    };
    return explorers[chainId] ? `${explorers[chainId]}${hash}` : '#';
  };

  return (
    <div className={`max-w-md mx-auto bg-user-bg-deep-2 border border-user-cobalt/20 rounded-[2rem] shadow-2xl p-6 text-white ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          {mode === 'deposit' ? (
            <Download className="h-6 w-6 text-user-champagne-gold" />
          ) : (
            <Send className="h-6 w-6 text-user-cobalt" />
          )}
          <h2 className="text-xl font-black text-white tracking-tight uppercase font-['Rajdhani',sans-serif]">
            {mode === 'deposit' ? 'Deposit Funds' : 'Process Withdrawal'}
          </h2>
        </div>
        {isConnected && (
          <button
            onClick={disconnect}
            className="text-xs text-user-brushed-silver/60 hover:text-white uppercase font-bold tracking-widest transition-colors"
          >
            Disconnect
          </button>
        )}
      </div>

      {/* Wallet Connection */}
      {!isConnected ? (
        <div className="text-center py-8">
          <Wallet className="h-12 w-12 text-user-cobalt/40 mx-auto mb-4" />
          <p className="text-user-brushed-silver/80 mb-4 text-sm font-semibold uppercase tracking-widest">Connect your wallet to continue</p>
          <button
            onClick={() => open()}
            className="bg-user-cobalt text-white px-6 py-2.5 rounded-xl hover:bg-user-cobalt/85 transition-colors font-bold uppercase tracking-wider text-xs shadow-lg shadow-user-cobalt/25"
          >
            Connect Wallet
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Connected Wallet Info */}
          <div className="bg-user-bg-deep-1/80 border border-user-cobalt/10 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-user-brushed-silver/50 uppercase tracking-wider">Connected Wallet</span>
              <button
                onClick={() => copyToClipboard(address)}
                className="text-user-cobalt hover:text-user-cobalt/80"
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
            <p className="text-sm font-mono text-white">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </p>
            {mode === 'deposit' && (
              <p className="text-xs text-user-brushed-silver/80 font-semibold mt-1">
                Balance: {parseFloat(balance).toFixed(4)} USDT
              </p>
            )}
          </div>

          {/* Transaction Form */}
          <div className="space-y-4">
            {/* Amount Input */}
            <div>
              <label className="block text-xs font-bold text-user-brushed-silver/60 uppercase tracking-widest mb-2">
                Amount (USDT)
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-3 bg-user-bg-deep-1/50 border border-user-cobalt/20 rounded-xl text-white placeholder-user-brushed-silver/35 focus:outline-none focus:border-user-champagne-gold transition-colors font-semibold"
                placeholder="0.00"
                step="0.01"
                min="0"
              />
            </div>

            {/* From Address */}
            <div>
              <label className="block text-xs font-bold text-user-brushed-silver/60 uppercase tracking-widest mb-2">
                From Address
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={fromAddress}
                  onChange={(e) => setFromAddress(e.target.value)}
                  className="flex-1 px-4 py-3 bg-user-bg-deep-1/50 border border-user-cobalt/20 rounded-xl text-white focus:outline-none focus:border-user-champagne-gold transition-colors font-mono text-sm"
                  placeholder="0x..."
                  readOnly={mode === 'deposit'}
                />
                <button
                  onClick={() => copyToClipboard(fromAddress)}
                  className="p-2 text-user-brushed-silver/50 hover:text-white"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* To Address */}
            <div>
              <label className="block text-xs font-bold text-user-brushed-silver/60 uppercase tracking-widest mb-2">
                To Address
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={toAddress}
                  onChange={(e) => setToAddress(e.target.value)}
                  className="flex-1 px-4 py-3 bg-user-bg-deep-1/50 border border-user-cobalt/20 rounded-xl text-white focus:outline-none focus:border-user-champagne-gold transition-colors font-mono text-sm"
                  placeholder="0x..."
                  readOnly={mode === 'deposit'}
                />
                <button
                  onClick={() => copyToClipboard(toAddress)}
                  className="p-2 text-user-brushed-silver/50 hover:text-white"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Transaction Button */}
            <button
              onClick={handleTransaction}
              disabled={isLoading || !amount || !toAddress}
              className={`w-full py-3.5 px-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-colors ${
                isLoading || !amount || !toAddress
                  ? 'bg-user-bg-deep-1 border border-user-cobalt/10 text-user-brushed-silver/30 cursor-not-allowed'
                  : mode === 'deposit'
                  ? 'bg-user-champagne-gold text-user-deep-sapphire hover:bg-user-champagne-gold/85 shadow-lg shadow-user-champagne-gold/15'
                  : 'bg-user-cobalt text-white hover:bg-user-cobalt/85 shadow-lg shadow-user-cobalt/15'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                `${mode === 'deposit' ? 'Deposit' : 'Send'} ${amount || '0'} USDT`
              )}
            </button>
          </div>

          {/* Status Messages */}
          {error && (
            <div className="flex items-center space-x-2 text-rose-400 bg-rose-500/10 border border-rose-500/20 p-3.5 rounded-xl text-xs">
              <AlertCircle className="h-4 w-4" />
              <span className="font-semibold">{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-center space-x-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-3.5 rounded-xl text-xs">
              <CheckCircle2 className="h-4 w-4" />
              <span className="font-semibold">{success}</span>
            </div>
          )}

          {/* Transaction Hash */}
          {transactionHash && (
            <div className="bg-user-bg-deep-1/80 border border-user-cobalt/10 p-3.5 rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-user-brushed-silver/50 uppercase tracking-widest">Transaction Hash:</span>
                <a
                  href={getExplorerUrl(transactionHash)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-user-cobalt hover:text-user-cobalt/85"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
              <p className="text-xs font-mono text-user-brushed-silver/80 mt-1.5 break-all">
                {transactionHash}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CryptoTransactionComponent;