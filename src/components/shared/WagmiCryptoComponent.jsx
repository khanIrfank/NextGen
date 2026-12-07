import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  useAccount,
  useConnect,
  useDisconnect,
  useBalance,
  useWriteContract,
  useWaitForTransactionReceipt,
  useReadContract,
} from "wagmi";
import { useDispatch, useSelector } from "react-redux";
import { addDeposite } from "../../redux/depositeSlice";
import { parseUnits, formatUnits } from "viem";
import {
  Wallet,
  Send,
  Download,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Copy,
  ExternalLink,
  X,
  Coins,
} from "lucide-react";
import {
  updatePrincipleWithdrawal,
  updateROIWithdrawal,
  updateWithdrawal,
} from "../../redux/withdrawalSlice";

const USDT_ABI = [
  {
    inputs: [
      { name: "to", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    name: "transfer",
    outputs: [{ name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ name: "owner", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "decimals",
    outputs: [{ name: "", type: "uint8" }],
    stateMutability: "view",
    type: "function",
  },
];

// const USDT_CONTRACTS = {
//   1: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
//   56: "0x55d398326f99059fF775485246999027B3197955",
//   137: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
// };

// NEW
const mw_CONTRACTS = {
  56: "0xbfaF352F9105E7b6eAe09C7dB47fEadEa03C6B6C", // BNB Smart Chain Mainnet
};
const mw_DECIMALS = 18;

/* ─── Transaction Form Sub-Component ─────────────────────────────────────── */
const TransactionForm = ({
  address,
  balance,
  toAddress,
  activeTokenAddress,
  activeTokenSymbol,
  amount,
  setAmount,
  mode,
  isWritePending,
  isConfirming,
  error,
  success,
  hash,
  copyToClipboard,
  handleTransaction,
  getExplorerUrl,
  tokenPrice,
  tokenSymbol,
}) => {
  const dollarValue =
    amount && parseFloat(amount) > 0 && tokenPrice
      ? (parseFloat(amount) * tokenPrice).toFixed(2)
      : null;

  return (
    <div className="space-y-5">
      {/* Connected Wallet Info (From) */}
      <div className="p-4 bg-abyss/60 border border-border-subtle rounded-2xl">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted">
            Connected Wallet (From)
          </span>
          <button
            onClick={() => copyToClipboard(address)}
            className="p-1 rounded-lg text-muted hover:text-primary hover:bg-primary/10 transition-colors"
            title="Copy Address"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="text-xs font-mono font-bold text-ink">
          {address?.slice(0, 8)}...{address?.slice(-6)}
        </p>
        {balance && (
          <p className="text-xs text-muted mt-1 font-medium">
            Balance:{" "}
            <span className="font-bold text-ink">
              {parseFloat(formatUnits(balance.value, balance.decimals)).toFixed(4)}{" "}
              {balance.symbol}
            </span>
          </p>
        )}
      </div>

      {/* Recipient Address Info (To) */}
      {toAddress && (
        <div className="p-4 bg-abyss/60 border border-border-subtle rounded-2xl">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted">
              Recipient Address (To)
            </span>
            <button
              onClick={() => copyToClipboard(toAddress)}
              className="p-1 rounded-lg text-muted hover:text-primary hover:bg-primary/10 transition-colors"
              title="Copy Address"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="text-xs font-mono font-bold text-ink">
            {toAddress.slice(0, 8)}...{toAddress.slice(-6)}
          </p>
        </div>
      )}

      {/* Network Warning */}
      {!activeTokenAddress && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          <span className="text-xs text-amber-500 font-semibold leading-relaxed">
            Token not supported on this network. Please switch to BNB Smart Chain (MW) or Polygon/Ethereum (USDT).
          </span>
        </div>
      )}

      {/* Amount Input */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-black uppercase tracking-wider text-muted">
            Amount ({activeTokenSymbol})
          </label>

          <div className="flex items-center gap-2 text-xs">
            {tokenPrice && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                1 {tokenSymbol || activeTokenSymbol} ={" "}
                <span className="text-accent font-black">${tokenPrice}</span>
              </span>
            )}
            {dollarValue && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary border border-primary/20">
                ≈ ${dollarValue} USD
              </span>
            )}
          </div>
        </div>

        <input
          type="number"
          disabled={mode === "withdrawal"}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full px-4 py-3 bg-input-bg border border-input-border rounded-xl text-input-text placeholder:text-muted focus:bg-input-focus-bg focus:border-primary focus:outline-none font-mono font-semibold transition-all text-sm"
          placeholder="0.00"
          step="0.01"
          min="0"
        />
        {mode === "withdrawal" && (
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
            Amount is pre-set for withdrawal
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        onClick={handleTransaction}
        disabled={
          isWritePending || isConfirming || !amount || parseFloat(amount) <= 0
        }
        className={`w-full py-3.5 px-6 rounded-xl font-bold font-heading uppercase tracking-wider text-xs transition-all shadow-md shadow-primary/20 flex items-center justify-center gap-2 cursor-pointer ${
          isWritePending || isConfirming || !amount || parseFloat(amount) <= 0
            ? "bg-navy border border-border-subtle text-muted cursor-not-allowed shadow-none"
            : "bg-primary hover:bg-primary-dark text-white active:scale-[0.99]"
        }`}
      >
        {isWritePending || isConfirming ? (
          <div className="flex items-center justify-center space-x-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{isWritePending ? "Confirming in Wallet..." : "Processing Tx..."}</span>
          </div>
        ) : (
          `Send ${amount || 0} ${activeTokenSymbol}`
        )}
      </button>

      {/* Error Alert */}
      {error && (
        <div className="flex items-center gap-2.5 text-error-text bg-error-bg border border-error/30 p-4 rounded-2xl text-xs font-medium">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Success Alert */}
      {success && (
        <div className="flex items-center gap-2.5 text-success-text bg-success-bg border border-success/30 p-4 rounded-2xl text-xs font-medium">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Transaction Hash */}
      {hash && (
        <div className="bg-primary/5 border border-primary/20 p-4 rounded-2xl space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted">
              Transaction Hash:
            </span>
            <a
              href={getExplorerUrl(hash)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary-dark inline-flex items-center gap-1 font-bold text-xs"
            >
              View Explorer <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <p className="text-xs font-mono text-ink break-all mt-1">{hash}</p>
        </div>
      )}
    </div>
  );
};

/* ─── Withdrawal Modal Sub-Component ─────────────────────────────────────── */
const WithdrawalModal = ({ setShowModal, ...formProps }) => (
  <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
    <div className="bg-navy border border-border-subtle rounded-3xl shadow-2xl w-full max-w-md p-6 sm:p-8 relative overflow-hidden">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-border-subtle">
        <div className="flex items-center space-x-3 text-ink">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
            <Send className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-bold font-heading text-ink tracking-tight uppercase">
            Process Withdrawal
          </h2>
        </div>
        <button
          onClick={() => setShowModal(false)}
          className="p-1.5 rounded-xl text-muted hover:text-ink hover:bg-primary/10 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <TransactionForm {...formProps} />
    </div>
  </div>
);

/* ─── Main Wagmi Component ────────────────────────────────────────────────── */
const WagmiCryptoComponent = ({
  mode = "deposit",
  onTransactionComplete,
  toAddress = "",
  className = "",
  val = 0,
  user,
  tokenPrice,
  tokenSymbol,
}) => {
  const dispatch = useDispatch();
  const { address, isConnected, chainId } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const { auth } = useSelector((state) => state.auth);

  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showModal, setShowModal] = useState(false);

  const transactionProcessedRef = useRef(new Set());

  useEffect(() => {
    if (mode === "withdrawal" && val > 0) {
      setAmount(val.toString());
    }
  }, [mode, val]);

  const mwAddress = mw_CONTRACTS[chainId];
  const activeTokenAddress = mwAddress || undefined;
  const activeDecimals = mwAddress ? mw_DECIMALS : 6;
  const activeTokenSymbol = mwAddress ? "MW" : "USDT";

  const { data: balance } = useBalance({
    address: address,
    token: activeTokenAddress,
    enabled: isConnected && !!activeTokenAddress,
  });

  const { data: decimals } = useReadContract({
    address: activeTokenAddress,
    abi: USDT_ABI,
    functionName: "decimals",
    enabled: !!activeTokenAddress,
  });

  const {
    data: hash,
    writeContract,
    isPending: isWritePending,
    error: writeError,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
    error: receiptError,
  } = useWaitForTransactionReceipt({ hash });

  const handleTransactionSuccess = useCallback(
    (txHash, txAmount) => {
      if (transactionProcessedRef.current.has(txHash)) return;
      transactionProcessedRef.current.add(txHash);

      setSuccess(`${mode === "deposit" ? "Deposit" : "Withdrawal"} successful!`);

      if (mode === "deposit") {
        dispatch(
          addDeposite({
            hash: txHash,
            amount: txAmount,
            user_id: auth?.id,
            status: "complete",
          })
        );
      } else if (mode === "withdrawal" && user) {
        const withdrawalData = {
          status: "complete",
          amount: user.amount + (user.deduction || 0),
          user_id: user.user_id,
          txHash: txHash,
          type: user.type,
        };

        if (user.type === "working") {
          dispatch(updateWithdrawal({ id: user.id, ...withdrawalData }));
        } else if (user.type === "principle") {
          dispatch(updatePrincipleWithdrawal({ id: user.id, ...withdrawalData }));
        } else {
          dispatch(updateROIWithdrawal({ id: user.id, data: withdrawalData }));
        }
      }

      if (onTransactionComplete) {
        onTransactionComplete({
          hash: txHash,
          amount: txAmount,
          toAddress,
          fromAddress: address,
          mode,
        });
      }

      setAmount(mode === "deposit" ? "" : txAmount);
      setError("");

      if (mode === "deposit") {
        setTimeout(() => window.location.reload(), 3000);
      }

      if (mode === "withdrawal") {
        setTimeout(() => {
          setShowModal(false);
          window.location.reload();
        }, 3000);
      }
    },
    [mode, user, auth, address, toAddress, onTransactionComplete, dispatch]
  );

  useEffect(() => {
    if (isConfirmed && hash && amount) {
      handleTransactionSuccess(hash, amount);
    }
  }, [isConfirmed, hash, amount, handleTransactionSuccess]);

  useEffect(() => {
    if (writeError) setError(writeError.message || "Transaction failed");
    else if (receiptError) setError(receiptError.message || "Transaction confirmation failed");
  }, [writeError, receiptError]);

  const handleTransaction = useCallback(async () => {
    if (!amount || !toAddress) {
      setError("Please fill in all required fields");
      return;
    }
    if (!isConnected) {
      setError("Please connect your wallet");
      return;
    }
    if (!activeTokenAddress) {
      setError("Token not supported on this network.");
      return;
    }

    setError("");
    setSuccess("");

    try {
      const amountInWei = parseUnits(amount, decimals || activeDecimals);
      writeContract({
        address: activeTokenAddress,
        abi: USDT_ABI,
        functionName: "transfer",
        args: [toAddress, amountInWei],
      });
    } catch (err) {
      setError(err.message || "Transaction failed");
    }
  }, [amount, toAddress, isConnected, activeTokenAddress, decimals, activeDecimals, writeContract]);

  const copyToClipboard = useCallback((text) => {
    if (text) navigator.clipboard.writeText(text);
  }, []);

  const getExplorerUrl = useCallback(
    (txHash) => {
      const explorers = {
        1: "https://etherscan.io/tx/",
        56: "https://bscscan.com/tx/",
        137: "https://polygonscan.com/tx/",
        97: "https://testnet.bscscan.com/tx/",
      };
      return explorers[chainId] ? `${explorers[chainId]}${txHash}` : "#";
    },
    [chainId]
  );

  const handleWithdrawalClick = useCallback(() => {
    if (isConnected) setShowModal(true);
  }, [isConnected]);

  const formProps = {
    address,
    balance,
    toAddress,
    activeTokenAddress,
    activeTokenSymbol,
    amount,
    setAmount,
    mode,
    isWritePending,
    isConfirming,
    error,
    success,
    hash,
    copyToClipboard,
    handleTransaction,
    getExplorerUrl,
    tokenPrice,
    tokenSymbol,
  };

  // Withdrawal Mode View (Compact)
  if (mode === "withdrawal" && !showModal) {
    return (
      <div className={className}>
        {!isConnected ? (
          <div className="text-center">
            <div className="flex gap-3">
              {connectors.map((connector) => (
                <button
                  key={connector.id}
                  onClick={() => connect({ connector })}
                  disabled={isPending}
                  className="w-full bg-primary hover:bg-primary-dark text-white px-5 py-3 rounded-xl transition-all font-bold font-heading uppercase tracking-wider text-xs shadow-md shadow-primary/20 disabled:opacity-50 cursor-pointer"
                >
                  {isPending ? "Connecting..." : `Connect ${connector.name}`}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center space-y-2">
            <div className="flex items-center justify-between">
              <button
                onClick={() => disconnect()}
                className="text-[10px] font-bold text-muted hover:text-ink uppercase tracking-widest transition-colors cursor-pointer"
              >
                Disconnect Wallet
              </button>
            </div>
            <button
              onClick={handleWithdrawalClick}
              className="w-full bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold font-heading uppercase tracking-wider text-xs shadow-md shadow-primary/20 cursor-pointer transition-all"
            >
              Pay With Connected Wallet
            </button>
          </div>
        )}
      </div>
    );
  }

  // Deposit Mode View
  return (
    <>
      <div className={`w-full ${className}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-border-subtle">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
              <Download className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold font-heading text-ink tracking-tight uppercase">
              Deposit Tokens
            </h2>
          </div>

          {isConnected && (
            <button
              onClick={() => disconnect()}
              className="text-[10px] font-bold text-muted hover:text-ink uppercase tracking-widest transition-colors cursor-pointer"
            >
              Disconnect
            </button>
          )}
        </div>

        {!isConnected ? (
          <div className="text-center max-w-md mx-auto py-6 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mx-auto">
              <Wallet className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-base font-bold font-heading text-ink">Connect Web3 Wallet</h3>
              <p className="text-xs text-muted mt-1">
                Select your preferred browser wallet to continue with token deposits.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {connectors.map((connector) => (
                <button
                  key={connector.id}
                  onClick={() => connect({ connector })}
                  disabled={isPending}
                  className="w-full bg-abyss hover:bg-primary/5 border border-border-subtle hover:border-primary/40 text-ink hover:text-primary px-6 py-3.5 rounded-2xl transition-all font-heading font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-3 cursor-pointer shadow-sm disabled:opacity-50"
                >
                  {isPending ? "Connecting..." : `Connect ${connector.name}`}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <TransactionForm {...formProps} />
        )}
      </div>

      {mode === "withdrawal" && showModal && (
        <WithdrawalModal setShowModal={setShowModal} {...formProps} />
      )}
    </>
  );
};

export default WagmiCryptoComponent;


// // import React, { useState, useEffect } from "react";
// // import {
// //   useAccount,
// //   useConnect,
// //   useDisconnect,
// //   useBalance,
// //   useWriteContract,
// //   useWaitForTransactionReceipt,
// //   useReadContract,
// // } from "wagmi";
// // import { useDispatch, useSelector } from 'react-redux'
// // import { addDeposite } from '../../redux/depositeSlice'
// // import { parseUnits, formatUnits } from "viem";
// // import {
// //   Wallet,
// //   Send,
// //   Download,
// //   AlertCircle,
// //   CheckCircle2,
// //   Loader2,
// //   Copy,
// //   ExternalLink,
// //   X,
// // } from "lucide-react";
// // import { updateWithdrawal } from "../../redux/withdrawalSlice";

// // // USDT Contract ABI
// // const USDT_ABI = [
// //   {
// //     inputs: [
// //       { name: "to", type: "address" },
// //       { name: "amount", type: "uint256" },
// //     ],
// //     name: "transfer",
// //     outputs: [{ name: "", type: "bool" }],
// //     stateMutability: "nonpayable",
// //     type: "function",
// //   },
// //   {
// //     inputs: [{ name: "owner", type: "address" }],
// //     name: "balanceOf",
// //     outputs: [{ name: "", type: "uint256" }],
// //     stateMutability: "view",
// //     type: "function",
// //   },
// //   {
// //     inputs: [],
// //     name: "decimals",
// //     outputs: [{ name: "", type: "uint8" }],
// //     stateMutability: "view",
// //     type: "function",
// //   },
// // ];

// // // USDT Contract Addresses
// // const USDT_CONTRACTS = {
// //   1: "0xdAC17F958D2ee523a2206206994597C13D831ec7", // Ethereum
// //   56: "0x55d398326f99059fF775485246999027B3197955", // BSC
// //   137: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F", // Polygon
// // };

// // const WagmiCryptoComponent = ({
// //   mode = "deposit",
// //   onTransactionComplete,
// //   toAddress = "",
// //   className = "",
// //   val = 0,
// //   user,
// // }) => {
// //   const dispatch = useDispatch()
// //   const { address, isConnected, chainId } = useAccount();
// //   const { connect, connectors, isPending } = useConnect();
// //   const { disconnect } = useDisconnect();
// //   const { auth } = useSelector((state) => state.auth);
// //   // Component state
// //   const [amount, setAmount] = useState("");
// //   const [error, setError] = useState("");
// //   const [success, setSuccess] = useState("");
// //   const [showModal, setShowModal] = useState(false);


// //   // Initialize amount based on mode and val prop
// //   useEffect(() => {
// //     if (mode === "withdrawal" && val > 0) {
// //       setAmount(val.toString());
// //     } else if (mode === "deposit") {
// //       setAmount(""); // Allow user input for deposits
// //     }
// //   }, [mode, val]);

// //   // Get USDT contract address for current chain
// //   const usdtAddress = USDT_CONTRACTS[chainId];

// //   // Read USDT balance
// //   const { data: balance } = useBalance({
// //     address: address,
// //     token: usdtAddress,
// //     enabled: isConnected && !!usdtAddress,
// //   });

// //   // Read USDT decimals
// //   const { data: decimals } = useReadContract({
// //     address: usdtAddress,
// //     abi: USDT_ABI,
// //     functionName: "decimals",
// //     enabled: !!usdtAddress,
// //   });

// //   // Write contract hook for transfer
// //   const {
// //     data: hash,
// //     writeContract,
// //     isPending: isWritePending,
// //     error: writeError,
// //   } = useWriteContract();

// //   // Wait for transaction receipt
// //   const {
// //     isLoading: isConfirming,
// //     isSuccess: isConfirmed,
// //     error: receiptError,
// //   } = useWaitForTransactionReceipt({
// //     hash,
// //   });

// //   // Handle transaction success
// //   useEffect(() => {
// //     if (isConfirmed && hash && amount) {
// //       setSuccess(
// //         `${mode === "deposit" ? "Deposit" : "Withdrawal"} successful!`
// //       );
// //       const completedAmount = amount;

// //       if (onTransactionComplete) {

// //         if (mode === "deposit") {
// //           dispatch(addDeposite({
// //             hash,
// //             amount: completedAmount,
// //             user_id: auth?.id,
// //             status: 'complete',
// //           }))
// //         }else{
// //           dispatch(
// //           updateWithdrawal({
// //             id:user?.id,
// //             status: "complete",
// //             amount: user?.amount + user?.deduction,
// //             user_id: user?.user_id,
// //             txHash: hash,
// //             type: user?.type // Sending transaction type
// //           })
// //         )
// //         }

// //         onTransactionComplete({
// //           hash,
// //           amount,
// //           toAddress,
// //           fromAddress: address, // Connected wallet is always the sender
// //           mode,
// //         });
// //       }
// //       setAmount("");
// //       setError("");
// //       // Close modal after successful withdrawal
// //       if (mode === "withdrawal") {
// //         setTimeout(() => {
// //           setShowModal(false);
// //         }, 3000);
// //       }
// //     }
// //   }, [
// //     isConfirmed,
// //     hash,
// //     amount,
// //     toAddress,
// //     address,
// //     mode,
// //     onTransactionComplete,
// //   ]);

// //   // Handle errors
// //   useEffect(() => {
// //     if (writeError) {
// //       setError(writeError.message || "Transaction failed");
// //     }
// //     if (receiptError) {
// //       setError(receiptError.message || "Transaction confirmation failed");
// //     }
// //   }, [writeError, receiptError]);

// //   // Handle transaction
// //   const handleTransaction = async () => {
// //     if (!amount || !toAddress) {
// //       setError("Please fill in all required fields");
// //       return;
// //     }

// //     if (!isConnected) {
// //       setError("Please connect your wallet");
// //       return;
// //     }

// //     if (!usdtAddress) {
// //       setError("USDT not supported on this network");
// //       return;
// //     }

// //     setError("");
// //     setSuccess("");

// //     try {
// //       const amountInWei = parseUnits(amount, decimals || 6);

// //       writeContract({
// //         address: usdtAddress,
// //         abi: USDT_ABI,
// //         functionName: "transfer",
// //         args: [toAddress, amountInWei],
// //       });
// //     } catch (err) {
// //       setError(err.message || "Transaction failed");
// //     }
// //   };

// //   // Copy to clipboard
// //   const copyToClipboard = (text) => {
// //     navigator.clipboard.writeText(text);
// //   };

// //   // Get explorer URL
// //   const getExplorerUrl = (hash) => {
// //     const explorers = {
// //       1: "https://etherscan.io/tx/",
// //       56: "https://bscscan.com/tx/",
// //       137: "https://polygonscan.com/tx/",
// //     };
// //     return explorers[chainId] ? `${explorers[chainId]}${hash}` : "#";
// //   };

// //   // Handle withdrawal button click
// //   const handleWithdrawalClick = () => {
// //     if (isConnected) {
// //       setShowModal(true);
// //     }
// //   };

// //   // Withdrawal Mode: Only show connect button
// //   if (mode === "withdrawal" && !showModal) {
// //     return (
// //       <div className={`${className}`}>
// //         {!isConnected ? (
// //           <div className="text-center">
// //             <div className="flex gap-4">
// //               {connectors.map((connector) => (
// //                 <button
// //                   key={connector.id}
// //                   onClick={() => connect({ connector })}
// //                   disabled={isPending}
// //                   className="w-full bg-yellow-700 text-[var(--color-text-primary)] px-6 py-3 rounded-lg hover:bg-yellow-800 transition-colors disabled:opacity-50"
// //                 >
// //                   {isPending ? "Connecting..." : `Connect ${connector.name}`}
// //                 </button>
// //               ))}
// //             </div>
// //           </div>
// //         ) : (
// //           <div className="text-center">
// //             <div className="flex items-center justify-between">
// //               <button
// //                 onClick={() => disconnect()}
// //                 className="text-sm text-gray-200 hover:text-gray-300"
// //               >
// //                 Disconnect
// //               </button>
// //             </div>
// //             <button
// //               onClick={handleWithdrawalClick}
// //               className="bg-blue-600 hover:bg-blue-700 text-[var(--color-text-primary)] px-6 py-2 rounded-lg font-medium transition-colors"
// //             >
// //               Pay
// //             </button>
// //           </div>
// //         )}
// //       </div>
// //     );
// //   }

// //   // Modal for withdrawal
// //   const WithdrawalModal = () => (
// //     <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
// //       <div className="bg-[#1e1e1e] rounded-xl shadow-lg w-full max-w-md p-6">
// //         {/* Modal Header */}
// //         <div className="flex items-center justify-between mb-6">
// //           <div className="flex items-center text-[var(--color-text-primary)] space-x-3">
// //             <Send className="h-6 w-6 text-blue-600" />
// //             <h2 className="text-xl font-semibold text-yellow-300">
// //               Process Withdrawal
// //             </h2>
// //           </div>
// //           <button
// //             onClick={() => setShowModal(false)}
// //             className="text-gray-400 hover:text-gray-200"
// //           >
// //             <X className="h-6 w-6" />
// //           </button>
// //         </div>

// //         <TransactionForm />
// //       </div>
// //     </div>
// //   );

// //   // Transaction Form Component
// //   const TransactionForm = () => (
// //     <div className="space-y-4">
// //       {/* Connected Wallet Info */}
// //       <div className="p-4 bg-gray-800 rounded-lg">
// //         <div className="flex items-center justify-between mb-2">
// //           <span className="text-sm text-gray-300">Connected Wallet (From)</span>
// //           <button
// //             onClick={() => copyToClipboard(address)}
// //             className="text-blue-600 hover:text-blue-800"
// //           >
// //             <Copy className="h-4 w-4" />
// //           </button>
// //         </div>
// //         <p className="text-sm font-mono text-gray-300">
// //           {address?.slice(0, 6)}...{address?.slice(-4)}
// //         </p>
// //         {balance && (
// //           <p className="text-sm text-gray-300 mt-1">
// //             Balance:{" "}
// //             {parseFloat(formatUnits(balance.value, balance.decimals)).toFixed(
// //               4
// //             )}{" "}
// //             {balance.symbol}
// //           </p>
// //         )}
// //       </div>

// //       {/* Recipient Address Display */}
// //       {toAddress && (
// //         <div className="p-4 bg-gray-800 rounded-lg">
// //           <div className="flex items-center justify-between mb-2">
// //             <span className="text-sm text-gray-300">
// //               Recipient Address (To)
// //             </span>
// //             <button
// //               onClick={() => copyToClipboard(toAddress)}
// //               className="text-blue-600 hover:text-blue-800"
// //             >
// //               <Copy className="h-4 w-4" />
// //             </button>
// //           </div>
// //           <p className="text-sm font-mono text-gray-300">
// //             {toAddress.slice(0, 6)}...{toAddress.slice(-4)}
// //           </p>
// //         </div>
// //       )}

// //       {/* Network Warning */}
// //       {!usdtAddress && (
// //         <div className="bg-yellow-900/50 border border-yellow-600 rounded-lg p-3">
// //           <div className="flex items-center space-x-2">
// //             <AlertCircle className="h-5 w-5 text-yellow-400" />
// //             <span className="text-sm text-yellow-300">
// //               USDT not supported on this network. Please switch to Ethereum,
// //               BSC, or Polygon.
// //             </span>
// //           </div>
// //         </div>
// //       )}

// //       {/* Transaction Form */}
// //       <div className="space-y-4">
// //         {/* Amount Input */}
// //         <div>
// //           <label className="block text-sm font-medium text-gray-300 mb-2">
// //             Amount (USDT)
// //           </label>
// //           <input
// //             type="number"
// //             disabled={mode === "withdrawal"} // Disable input for withdrawal mode
// //             value={amount}
// //             onChange={(e) => setAmount(e.target.value)}
// //             className="w-full px-3 py-2 border border-white/20 text-[var(--color-text-primary)] bg-gray-800 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
// //             placeholder="0.00"
// //             step="0.01"
// //             min="0"
// //           />
// //           {mode === "withdrawal" && (
// //             <p className="text-xs text-gray-400 mt-1">
// //               Amount is pre-set for withdrawal
// //             </p>
// //           )}
// //         </div>

// //         {/* Transaction Button */}
// //         <button
// //           onClick={handleTransaction}
// //           disabled={
// //             isWritePending || isConfirming || !amount || parseFloat(amount) <= 0
// //           }
// //           className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${isWritePending || isConfirming || !amount || parseFloat(amount) <= 0
// //             ? "bg-gray-600 cursor-not-allowed"
// //             : "bg-blue-600 hover:bg-blue-700 text-[var(--color-text-primary)]"
// //             }`}
// //         >
// //           {isWritePending || isConfirming ? (
// //             <div className="flex items-center justify-center space-x-2">
// //               <Loader2 className="h-4 w-4 animate-spin" />
// //               <span>{isWritePending ? "Confirming..." : "Processing..."}</span>
// //             </div>
// //           ) : (
// //             `Send ${amount} USDT`
// //           )}
// //         </button>
// //       </div>

// //       {/* Status Messages */}
// //       {error && (
// //         <div className="flex items-center space-x-2 text-red-400 bg-red-900/50 p-3 rounded-lg">
// //           <AlertCircle className="h-5 w-5" />
// //           <span className="text-sm">{error}</span>
// //         </div>
// //       )}

// //       {success && (
// //         <div className="flex items-center space-x-2 text-green-400 bg-green-900/50 p-3 rounded-lg">
// //           <CheckCircle2 className="h-5 w-5" />
// //           <span className="text-sm">{success}</span>
// //         </div>
// //       )}

// //       {/* Transaction Hash */}
// //       {hash && (
// //         <div className="bg-blue-900/50 p-3 rounded-lg">
// //           <div className="flex items-center justify-between">
// //             <span className="text-sm text-blue-300">Transaction Hash:</span>
// //             <a
// //               href={getExplorerUrl(hash)}
// //               target="_blank"
// //               rel="noopener noreferrer"
// //               className="text-blue-400 hover:text-blue-300"
// //             >
// //               <ExternalLink className="h-4 w-4" />
// //             </a>
// //           </div>
// //           <p className="text-xs font-mono text-blue-200 mt-1 break-all">
// //             {hash}
// //           </p>
// //         </div>
// //       )}
// //     </div>
// //   );

// //   // Deposit Mode: Show full form
// //   return (
// //     <>
// //       <div
// //         className={`bg-[#1e1e1e] rounded-xl shadow-lg w-full p-4 ${className}`}
// //       >
// //         {/* Header */}
// //         <div className="flex items-center justify-between mb-6">
// //           <div className="flex items-center text-[var(--color-text-primary)] space-x-3">
// //             <Download className="h-6 w-6 text-green-600" />
// //             <h2 className="text-xl font-semibold text-yellow-300">
// //               Deposit Funds
// //             </h2>
// //           </div>
// //           {isConnected && (
// //             <button
// //               onClick={() => disconnect()}
// //               className="text-sm text-gray-200 hover:text-gray-300"
// //             >
// //               Disconnect
// //             </button>
// //           )}
// //         </div>

// //         {/* Wallet Connection */}
// //         {!isConnected ? (
// //           <div className="text-center max-w-md mx-auto py-8">
// //             <Wallet className="h-12 w-12 text-gray-200 mx-auto mb-4" />
// //             <p className="text-gray-200 mb-4">
// //               Connect your wallet to continue
// //             </p>
// //             <div className="space-y-4">
// //               {connectors.map((connector, index) => {
// //                 const bgShadows = [
// //                   "shadow-[inset_6px_6px_12px_rgba(22,163,74,0.5),inset_-6px_-6px_12px_rgba(255,255,255,0.05)]",
// //                   "shadow-[inset_6px_6px_12px_rgba(147,51,234,0.5),inset_-6px_-6px_12px_rgba(255,255,255,0.05)]",
// //                 ];
// //                 const bgShadow = bgShadows[index % bgShadows.length];
// //                 return (
// //                   <button
// //                     key={connector.id}
// //                     onClick={() => connect({ connector })}
// //                     disabled={isPending}
// //                     className={`w-full text-[var(--color-text-primary)] px-6 py-3 rounded-lg transition-colors disabled:opacity-50 ${bgShadow} hover:opacity-90`}
// //                   >
// //                     {isPending ? "Connecting..." : `Connect ${connector.name}`}
// //                   </button>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         ) : (
// //           <TransactionForm />
// //         )}
// //       </div>

// //       {/* Withdrawal Modal */}
// //       {mode === "withdrawal" && showModal && <WithdrawalModal />}
// //     </>
// //   );
// // };

// // export default WagmiCryptoComponent;




// import React, { useState, useEffect, useCallback, useRef } from "react";
// import {
//   useAccount,
//   useConnect,
//   useDisconnect,
//   useBalance,
//   useWriteContract,
//   useWaitForTransactionReceipt,
//   useReadContract,
// } from "wagmi";
// import { useDispatch, useSelector } from 'react-redux';
// import { addDeposite } from '../../redux/depositeSlice';
// import { parseUnits, formatUnits } from "viem";
// import {
//   Wallet,
//   Send,
//   Download,
//   AlertCircle,
//   CheckCircle2,
//   Loader2,
//   Copy,
//   ExternalLink,
//   X,
// } from "lucide-react";
// import { updatePrincipleWithdrawal, updateROIWithdrawal, updateWithdrawal } from "../../redux/withdrawalSlice";

// const USDT_ABI = [
//   {
//     inputs: [
//       { name: "to", type: "address" },
//       { name: "amount", type: "uint256" },
//     ],
//     name: "transfer",
//     outputs: [{ name: "", type: "bool" }],
//     stateMutability: "nonpayable",
//     type: "function",
//   },
//   {
//     inputs: [{ name: "owner", type: "address" }],
//     name: "balanceOf",
//     outputs: [{ name: "", type: "uint256" }],
//     stateMutability: "view",
//     type: "function",
//   },
//   {
//     inputs: [],
//     name: "decimals",
//     outputs: [{ name: "", type: "uint8" }],
//     stateMutability: "view",
//     type: "function",
//   },
// ];

// // const USDT_CONTRACTS = {
// //   1: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
// //   56: "0x55d398326f99059fF775485246999027B3197955",
// //   137: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
// // };

// // NEW
// const mw_CONTRACTS = {
//   56: "0xbfaF352F9105E7b6eAe09C7dB47fEadEa03C6B6C", // BNB Smart Chain Mainnet
// };
// const mw_DECIMALS = 18;

// // ✅ TransactionForm bahar — re-mount fix
// const TransactionForm = ({
//   address,
//   balance,
//   toAddress,
//   activeTokenAddress,
//   activeTokenSymbol,
//   amount,
//   setAmount,
//   mode,
//   isWritePending,
//   isConfirming,
//   error,
//   success,
//   hash,
//   copyToClipboard,
//   handleTransaction,
//   getExplorerUrl,
//   tokenPrice,
//   tokenSymbol,
// }) => {
//   // ✅ Live dollar value calculate karo
//   const dollarValue =
//     amount && parseFloat(amount) > 0 && tokenPrice
//       ? (parseFloat(amount) * tokenPrice).toFixed(2)
//       : null;

//   return (
//     <div className="space-y-4">
//       {/* Connected Wallet Info */}
//       <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
//         <div className="flex items-center justify-between mb-2">
//           <span className="text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Connected Wallet (From)</span>
//           <button
//             onClick={() => copyToClipboard(address)}
//             className="text-[var(--color-primary)] hover:text-[var(--color-primary)]/80"
//           >
//             <Copy className="h-4 w-4" />
//           </button>
//         </div>
//         <p className="text-sm font-mono text-[var(--color-text-primary)]">
//           {address?.slice(0, 6)}...{address?.slice(-4)}
//         </p>
//         {balance && (
//           <p className="text-xs text-[var(--color-text-secondary)] mt-1 font-semibold">
//             Balance:{" "}
//             {parseFloat(formatUnits(balance.value, balance.decimals)).toFixed(4)}{" "}
//             {balance.symbol}
//           </p>
//         )}
//       </div>

//       {/* Recipient Address */}
//       {toAddress && (
//         <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
//           <div className="flex items-center justify-between mb-2">
//             <span className="text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Recipient Address (To)</span>
//             <button
//               onClick={() => copyToClipboard(toAddress)}
//               className="text-[var(--color-primary)] hover:text-[var(--color-primary)]/80"
//             >
//               <Copy className="h-4 w-4" />
//             </button>
//           </div>
//           <p className="text-sm font-mono text-[var(--color-text-primary)]">
//             {toAddress.slice(0, 6)}...{toAddress.slice(-4)}
//           </p>
//         </div>
//       )}

//       {/* Network Warning */}
//       {!activeTokenAddress && (
//         <div className="bg-amber-100 border border-amber-200 rounded-xl p-3.5">
//           <div className="flex items-center space-x-2">
//             <AlertCircle className="h-5 w-5 text-amber-600" />
//             <span className="text-sm text-amber-600 font-semibold">
//               Token not supported on this network. Please switch to BNB Smart Chain (mw) or Polygon/Ethereum (USDT).
//             </span>
//           </div>
//         </div>
//       )}

//       {/* Amount Input */}
//       <div>
//         {/* ✅ Label row — left: Amount (TST), right: live price info */}
//         <div className="flex items-center justify-between mb-2">
//           <label className="text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-widest">
//             Amount ({activeTokenSymbol})
//           </label>

//           {/* ✅ Right side — token price + live dollar value */}
//           <div className="flex items-center gap-2 text-xs">
//             {tokenPrice && (
//               <span className="text-[var(--color-text-secondary)] font-bold uppercase tracking-wider text-[10px]">
//                 1 {tokenSymbol} ={" "}
//                 <span className="text-[var(--color-primary)] font-black">${tokenPrice}</span>
//               </span>
//             )}
//             {dollarValue && (
//               <span className="bg-[var(--color-primary-light)] text-[var(--color-primary)] border border-[var(--color-primary)] px-2 py-0.5 rounded-full font-bold">
//                 ≈ ${dollarValue}
//               </span>
//             )}
//           </div>
//         </div>

//         <input
//           type="number"
//           disabled={mode === "withdrawal"}
//           value={amount}
//           onChange={(e) => setAmount(e.target.value)}
//           className="w-full px-4 py-3 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl text-[var(--color-text-primary)] placeholder-gray-400 focus:outline-none focus:border-[var(--color-primary)] transition-colors font-semibold"
//           placeholder="0.00"
//           step="0.01"
//           min="0"
//         />
//         {mode === "withdrawal" && (
//           <p className="text-xs text-[var(--color-text-secondary)] mt-1.5 font-bold uppercase tracking-wider text-[9px]">
//             Amount is pre-set for withdrawal
//           </p>
//         )}
//       </div>

//       {/* Transaction Button */}
//       <button
//         onClick={handleTransaction}
//         disabled={
//           isWritePending || isConfirming || !amount || parseFloat(amount) <= 0
//         }
//         className={`w-full py-3.5 px-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-colors ${isWritePending || isConfirming || !amount || parseFloat(amount) <= 0
//           ? "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)] cursor-not-allowed"
//           : mode === "deposit"
//             ? "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] shadow-lg shadow-none"
//             : "bg-[var(--color-primary)] text-[var(--color-text-primary)] hover:bg-[var(--color-primary-dark)] shadow-lg shadow-none"
//           }`}
//       >
//         {isWritePending || isConfirming ? (
//           <div className="flex items-center justify-center space-x-2">
//             <Loader2 className="h-4 w-4 animate-spin" />
//             <span>{isWritePending ? "Confirming..." : "Processing..."}</span>
//           </div>
//         ) : (
//           `Send ${amount} ${activeTokenSymbol}`
//         )}
//       </button>

//       {/* Error */}
//       {error && (
//         <div className="flex items-center space-x-2 text-rose-600 bg-rose-100 border border-rose-200 p-3.5 rounded-xl text-xs">
//           <AlertCircle className="h-4 w-4" />
//           <span className="font-semibold">{error}</span>
//         </div>
//       )}

//       {/* Success */}
//       {success && (
//         <div className="flex items-center space-x-2 text-emerald-600 bg-emerald-100 border border-emerald-200 p-3.5 rounded-xl text-xs">
//           <CheckCircle2 className="h-4 w-4" />
//           <span className="font-semibold">{success}</span>
//         </div>
//       )}

//       {/* Transaction Hash */}
//       {hash && (
//         <div className="bg-[var(--color-surface)] border border-[var(--color-border)] p-3.5 rounded-xl">
//           <div className="flex items-center justify-between">
//             <span className="text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-widest">Transaction Hash:</span>
//             <a
//               href={getExplorerUrl(hash)}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-[var(--color-primary)] hover:text-[var(--color-primary)]/85"
//             >
//               <ExternalLink className="h-4 w-4" />
//             </a>
//           </div>
//           <p className="text-xs font-mono text-[var(--color-text-secondary)] mt-1.5 break-all">{hash}</p>
//         </div>
//       )}
//     </div>
//   );
// };

// // ✅ WithdrawalModal bahar
// const WithdrawalModal = ({ setShowModal, ...formProps }) => (
//   <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
//     <div
//       className="rounded-[2rem] shadow-2xl w-full max-w-md p-6"
//       style={{
//         background: "var(--color-surface)",
//         border: "1px solid transparent",
//         backgroundImage: `linear-gradient(var(--color-surface), var(--color-surface)), var(--color-surface)`,
//         backgroundOrigin: "border-box",
//         backgroundClip: "padding-box, border-box",
//       }}
//     >
//       <div className="flex items-center justify-between mb-6">
//         <div className="flex items-center text-[var(--color-text-primary)] space-x-3">
//           <Send className="h-6 w-6 text-[var(--color-primary)]" />
//           <h2 className="text-xl font-black text-[var(--color-text-primary)] tracking-tight uppercase font-['Rajdhani',sans-serif]">
//             Process Withdrawal
//           </h2>
//         </div>
//         <button
//           onClick={() => setShowModal(false)}
//           className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
//         >
//           <X className="h-6 w-6" />
//         </button>
//       </div>
//       <TransactionForm {...formProps} />
//     </div>
//   </div>
// );

// // ✅ Main Component
// const WagmiCryptoComponent = ({
//   mode = "deposit",
//   onTransactionComplete,
//   toAddress = "",
//   className = "",
//   val = 0,
//   user,
//   tokenPrice,
//   tokenSymbol,
// }) => {
//   const dispatch = useDispatch();
//   const { address, isConnected, chainId } = useAccount();
//   const { connect, connectors, isPending } = useConnect();
//   const { disconnect } = useDisconnect();
//   const { auth } = useSelector((state) => state.auth);

//   const [amount, setAmount] = useState("");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [showModal, setShowModal] = useState(false);

//   const transactionProcessedRef = useRef(new Set());

//   useEffect(() => {
//     if (mode === "withdrawal" && val > 0) {
//       setAmount(val.toString());
//     }
//   }, [mode, val]);

//   // NEW
//   const mwAddress = mw_CONTRACTS[chainId];
//   const activeTokenAddress = mwAddress || undefined;
//   const activeDecimals = mwAddress ? mw_DECIMALS : 6;
//   const activeTokenSymbol = mwAddress ? "mw" : "USDT";

//   const { data: balance } = useBalance({
//     address: address,
//     token: activeTokenAddress,
//     enabled: isConnected && !!activeTokenAddress,
//   });

//   const { data: decimals } = useReadContract({
//     address: activeTokenAddress,
//     abi: USDT_ABI,
//     functionName: "decimals",
//     enabled: !!activeTokenAddress,
//   });

//   const {
//     data: hash,
//     writeContract,
//     isPending: isWritePending,
//     error: writeError,
//   } = useWriteContract();

//   const {
//     isLoading: isConfirming,
//     isSuccess: isConfirmed,
//     error: receiptError,
//   } = useWaitForTransactionReceipt({ hash });

//   const handleTransactionSuccess = useCallback((txHash, txAmount) => {
//     if (transactionProcessedRef.current.has(txHash)) return;
//     transactionProcessedRef.current.add(txHash);

//     setSuccess(`${mode === "deposit" ? "Deposit" : "Withdrawal"} successful!`);

//     if (mode === "withdrawal" && user) {
//       console.log(user);
//       console.log({
//         status: "complete",
//         amount: user.amount + (user.deduction || 0),
//         user_id: user.user_id,
//         txHash: txHash,
//         type: user.type,
//       });
//     }

//     if (mode === "deposit") {
//       dispatch(addDeposite({
//         hash: txHash,
//         amount: txAmount,
//         user_id: auth?.id,
//         status: 'complete',
//       }));
//     } else if (mode === "withdrawal" && user) {
//       const withdrawalData = {
//         status: "complete",
//         amount: user.amount + (user.deduction || 0),
//         user_id: user.user_id,
//         txHash: txHash,
//         type: user.type,
//       };
//       // if (user.type === 'working') {
//       //   dispatch(updateWithdrawal({ id: user.id, ...withdrawalData }));
//       // } else {
//       //   dispatch(updateROIWithdrawal({ id: user.id, data: withdrawalData }));
//       // }
//       if (user.type === 'working') {
//         dispatch(updateWithdrawal({ id: user.id, ...withdrawalData }));
//       } else if (user.type === 'principle') {  // ✅ Sahi action
//         dispatch(updatePrincipleWithdrawal({ id: user.id, ...withdrawalData }));
//       } else {
//         dispatch(updateROIWithdrawal({ id: user.id, data: withdrawalData }));
//       }
//     }

//     if (onTransactionComplete) {
//       onTransactionComplete({
//         hash: txHash,
//         amount: txAmount,
//         toAddress,
//         fromAddress: address,
//         mode,
//       });
//     }

//     setAmount(mode === "deposit" ? "" : txAmount);
//     setError("");

//     if (mode === "deposit") {
//       setTimeout(() => window.location.reload(), 3000);
//     }
//     // if (mode === "withdrawal") {
//     //   setTimeout(() => setShowModal(false), 3000);
//     // }
//     if (mode === "withdrawal") {
//       setTimeout(() => {
//         setShowModal(false);
//         window.location.reload(); // ✅ Page reload
//       }, 3000);
//     }
//   }, [mode, user, auth, address, toAddress, onTransactionComplete, dispatch]);

//   useEffect(() => {
//     if (isConfirmed && hash && amount) {
//       handleTransactionSuccess(hash, amount);
//     }
//   }, [isConfirmed, hash, amount, handleTransactionSuccess]);

//   useEffect(() => {
//     if (writeError) setError(writeError.message || "Transaction failed");
//     else if (receiptError) setError(receiptError.message || "Transaction confirmation failed");
//   }, [writeError, receiptError]);

//   const handleTransaction = useCallback(async () => {
//     if (!amount || !toAddress) { setError("Please fill in all required fields"); return; }
//     if (!isConnected) { setError("Please connect your wallet"); return; }
//     if (!activeTokenAddress) { setError("Token not supported on this network."); return; }

//     setError("");
//     setSuccess("");

//     try {
//       const amountInWei = parseUnits(amount, decimals || activeDecimals);
//       writeContract({
//         address: activeTokenAddress,
//         abi: USDT_ABI,
//         functionName: "transfer",
//         args: [toAddress, amountInWei],
//       });
//     } catch (err) {
//       setError(err.message || "Transaction failed");
//     }
//   }, [amount, toAddress, isConnected, activeTokenAddress, decimals, activeDecimals, writeContract]);

//   const copyToClipboard = useCallback((text) => {
//     navigator.clipboard.writeText(text);
//   }, []);

//   const getExplorerUrl = useCallback((txHash) => {
//     const explorers = {
//       1: "https://etherscan.io/tx/",
//       56: "https://bscscan.com/tx/",
//       137: "https://polygonscan.com/tx/",
//       97: "https://testnet.bscscan.com/tx/",
//     };
//     return explorers[chainId] ? `${explorers[chainId]}${txHash}` : "#";
//   }, [chainId]);

//   const handleWithdrawalClick = useCallback(() => {
//     if (isConnected) setShowModal(true);
//   }, [isConnected]);

//   const formProps = {
//     address,
//     balance,
//     toAddress,
//     activeTokenAddress,
//     activeTokenSymbol,
//     amount,
//     setAmount,
//     mode,
//     isWritePending,
//     isConfirming,
//     error,
//     success,
//     hash,
//     copyToClipboard,
//     handleTransaction,
//     getExplorerUrl,
//     tokenPrice,
//     tokenSymbol,
//   };

//   // Withdrawal Mode
//   if (mode === "withdrawal" && !showModal) {
//     return (
//       <div className={`${className}`}>
//         {!isConnected ? (
//           <div className="text-center">
//             <div className="flex gap-4">
//               {connectors.map((connector) => (
//                 <button
//                   key={connector.id}
//                   onClick={() => connect({ connector })}
//                   disabled={isPending}
//                   className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white px-6 py-3.5 rounded-xl transition-all duration-300 disabled:opacity-50 font-bold uppercase tracking-wider text-xs shadow-lg shadow-none"
//                 >
//                   {isPending ? "Connecting..." : `Connect ${connector.name}`}
//                 </button>
//               ))}
//             </div>
//           </div>
//         ) : (
//           <div className="text-center">
//             <div className="flex items-center justify-between mb-3">
//               <button onClick={() => disconnect()} className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] uppercase font-bold tracking-widest transition-colors">
//                 Disconnect
//               </button>
//             </div>
//             <button
//               onClick={handleWithdrawalClick}
//               className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-xs shadow-lg shadow-none"
//             >
//               Pay
//             </button>
//           </div>
//         )}
//       </div>
//     );
//   }

//   // Deposit Mode
//   return (
//     <>
//       <div
//         className={`rounded-[2rem] shadow-2xl w-full p-6 ${className}`}
//         style={{
//           background: "var(--color-surface)",
//           border: "1px solid transparent",
//           backgroundImage: `linear-gradient(var(--color-surface), var(--color-surface)), var(--color-surface)`,
//           backgroundOrigin: "border-box",
//           backgroundClip: "padding-box, border-box",
//         }}
//       >
//         <div className="flex items-center justify-between mb-6">
//           <div className="flex items-center text-[var(--color-text-primary)] space-x-3">
//             <Download className="h-6 w-6 text-[var(--color-primary)]" />
//             <h2 className="text-xl font-black text-[var(--color-text-primary)] tracking-tight uppercase font-['Rajdhani',sans-serif]">Deposit Funds</h2>
//           </div>
//           {isConnected && (
//             <button onClick={() => disconnect()} className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] uppercase font-bold tracking-widest transition-colors">
//               Disconnect
//             </button>
//           )}
//         </div>

//         {!isConnected ? (
//           <div className="text-center max-w-md mx-auto py-8">
//             <Wallet className="h-12 w-12 text-[var(--color-primary)] mx-auto mb-4" />
//             <p className="text-[var(--color-text-secondary)] mb-4 text-sm font-semibold uppercase tracking-widest">Connect your wallet to continue</p>
//             <div className="space-y-4">
//               {connectors.map((connector, index) => {
//                 const bgShadows = [
//                   "shadow-[inset_6px_6px_12px_rgba(42,109,217,0.3),inset_-6px_-6px_12px_rgba(255,255,255,0.05)]",
//                   "shadow-[inset_6px_6px_12px_rgba(196,166,132,0.3),inset_-6px_-6px_12px_rgba(255,255,255,0.05)]",
//                 ];
//                 return (
//                   <button
//                     key={connector.id}
//                     onClick={() => connect({ connector })}
//                     disabled={isPending}
//                     className={`w-full text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] px-6 py-3.5 rounded-xl transition-all duration-300 disabled:opacity-50 hover:opacity-90 font-bold uppercase tracking-wider text-xs`}
//                     style={{
//                       border: "1px solid transparent",
//                       backgroundImage: `linear-gradient(var(--color-surface), var(--color-surface)), var(--color-surface)`,
//                       backgroundOrigin: "border-box",
//                       backgroundClip: "padding-box, border-box",
//                     }}
//                   >
//                     {isPending ? "Connecting..." : `Connect ${connector.name}`}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>
//         ) : (
//           <TransactionForm {...formProps} />
//         )}
//       </div>

//       {mode === "withdrawal" && showModal && (
//         <WithdrawalModal setShowModal={setShowModal} {...formProps} />
//       )}
//     </>
//   );
// };

// export default WagmiCryptoComponent;