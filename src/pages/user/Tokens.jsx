
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  TrendingUp,
  Zap,
  Wallet,
  X,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  Coins,
  DollarSign,
  ShoppingCart,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { ROOT_API } from "../../baseurl";

const Tokens = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [buyModal, setBuyModal] = useState(false);
  const [selectedToken, setSelectedToken] = useState(null);
  const [amountUsd, setAmountUsd] = useState("");
  const [buyLoading, setBuyLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [wallet, setWallet] = useState("business");
  const [refreshing, setRefreshing] = useState(false);

  // auth user from Redux
  const authUser = useSelector((state) => state?.auth.auth);
  const user = useSelector((state) => state?.users.singleuser);

  // safe numeric values with fallback 0
  const business = Number(user?.business || 0);
  const directIncome = Number(user?.direct_income || 0);
  const working = Number(user?.working || 0);
  const incomeWallet = working - directIncome;

  useEffect(() => {
    fetchTokens();
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const res = await axios.get(`${ROOT_API}/api/v1/users/${authUser?.id}`);
      console.log("Latest User Data:", res.data);
    } catch (error) {
      console.error("Failed to fetch user data:", error);
    }
  };

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const fetchTokens = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${ROOT_API}/api/v1/tokens`);
      setTokens(res.data.data || []);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to load tokens";
      setError(errorMessage);
      showNotification(errorMessage, "error");
      console.error("Fetch tokens error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchTokens();
  };

  const openBuyModal = (token) => {
    setSelectedToken(token);
    setAmountUsd("");
    setBuyModal(true);
  };

  const buyToken = async () => {
    if (!amountUsd || parseFloat(amountUsd) <= 0) {
      showNotification("Please enter a valid amount", "error");
      return;
    }

    if (!authUser?.id) {
      showNotification("User not found. Please login again.", "error");
      return;
    }

    const requestData = {
      user_id: authUser.id,
      token_id: selectedToken.id,
      amount_usd: parseFloat(amountUsd),
      wallet,
    };

    console.log("=== BUY TOKEN REQUEST ===");
    console.log("Request Data:", requestData);
    console.log("User Balances:", {
      business,
      working,
      incomeWallet
    });
    console.log("Selected Wallet:", wallet);

    setBuyLoading(true);
    try {
      const response = await axios.post(`${ROOT_API}/api/v1/tokens/buy-tokens`, requestData);

      console.log("Buy token response:", response.data);

      showNotification(
        `Successfully purchased ${selectedToken.symbol} tokens!`,
        "success"
      );
      setBuyModal(false);
      setAmountUsd("");
      fetchTokens();

      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (error) {
      console.error("Buy token full error:", error);
      console.error("Error response:", error.response?.data);

      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Purchase failed. Please try again.";
      showNotification(errorMessage, "error");
    } finally {
      setBuyLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, var(--color-abyss) 0%, var(--color-navy) 100%)' }}>
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      {/* Notification */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right duration-300">
          <div
            className={`flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl backdrop-blur-xl border ${notification.type === "success"
              ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-600"
              : "bg-rose-500/20 border-rose-500/30 text-rose-600"
              }`}
          >
            {notification.type === "success" ? (
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
            )}
            <p className="font-medium text-sm">{notification.message}</p>
            <button
              onClick={() => setNotification(null)}
              className="ml-2 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-full">
        {/* Header */}
        <div className="animate-fade-in p-6 border-b border-white/5 bg-navy/60 backdrop-blur-sm">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-navy-light border border-primary/30 shadow-lg shadow-black/30">
                <Coins className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="font-['Orbitron',sans-serif] text-3xl font-black text-ink uppercase tracking-wider">
                  Token Marketplace
                </h1>
                <p className="text-slate-400 text-sm mt-0.5">
                  Discover and invest in top Web3 tokens
                </p>
              </div>
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="group flex items-center gap-2 px-4 py-2 bg-navy hover:bg-slate-800/80 border border-white/5 rounded-xl text-muted font-medium transition-all duration-300 hover:scale-105 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
              <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="relative">
              <div className="w-12 h-12 border-2 border-primary/20 rounded-full"></div>
              <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
            </div>
            <p className="text-slate-400 ml-3">Loading tokens...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="p-4 bg-rose-500/20 border border-rose-500/30 rounded-full mb-6">
              <AlertCircle className="w-12 h-12 text-rose-600" />
            </div>
            <h3 className="text-xl font-semibold text-ink mb-2">
              Failed to Load Tokens
            </h3>
            <p className="text-slate-400 mb-6 text-center max-w-md">{error}</p>
            <button
              onClick={fetchTokens}
              className="px-6 py-3 text-black font-bold uppercase text-xs rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
              style={{ background: 'var(--user-gradient-molten-gold)' }}
            >
              Try Again
            </button>
          </div>
        ) : tokens.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="p-4 bg-white/5 rounded-full mb-6">
              <Wallet className="w-12 h-12 text-slate-500" />
            </div>
            <h3 className="text-xl font-semibold text-ink mb-2">
              No Tokens Available
            </h3>
            <p className="text-slate-400 mb-6">
              Check back later for new tokens
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
            {tokens.map((token) => (
              <div
                key={token.id}
                className="group bg-navy/60 backdrop-blur-md border border-white/5 rounded-2xl p-5 hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-[0_0_30px_rgba(42,109,217,0.15)]"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-navy-light border border-primary/30 rounded-xl flex items-center justify-center text-primary font-bold text-lg shadow-lg">
                      {token.symbol?.substring(0, 2) || "TK"}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-ink">
                        {token.token_name}
                      </h2>
                      <span className="text-sm text-slate-400">
                        {token.symbol}
                      </span>
                    </div>
                  </div>

                  <div className="px-2.5 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-emerald-600" />
                    <span className="text-xs text-emerald-600 font-semibold">
                      +2.4%
                    </span>
                  </div>
                </div>

                <div className="mb-5 p-4 bg-white/5 rounded-xl border border-white/5">
                  <p className="text-slate-400 text-xs mb-1">Current Price</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-ink">
                      ${token.current_price}
                    </span>
                    <span className="text-slate-500 text-xs">USD</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="p-2.5 bg-white/5 rounded-lg border border-white/5">
                    <p className="text-slate-500 text-xs mb-1">24h Volume</p>
                    <p className="text-ink font-semibold text-sm">$2.4M</p>
                  </div>
                  <div className="p-2.5 bg-white/5 rounded-lg border border-white/5">
                    <p className="text-slate-500 text-xs mb-1">Market Cap</p>
                    <p className="text-ink font-semibold text-sm">$124B</p>
                  </div>
                </div>

                <button
                  onClick={() => openBuyModal(token)}
                  className="w-full text-black py-3 rounded-xl font-bold uppercase text-xs hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  style={{
                    background: "var(--user-gradient-molten-gold)",
                    boxShadow: "0 4px 15px rgba(196,166,132,0.25)"
                  }}
                >
                  <ShoppingCart className="w-5 h-5" />
                  Buy Token
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BUY MODAL */}
      {buyModal && (
        <div className="fixed inset-0 bg-abyss/80 backdrop-blur-md flex justify-center items-center px-4 z-50 animate-in fade-in duration-200">
          <div className="bg-navy border border-primary/25 rounded-2xl p-6 w-full max-w-md shadow-[0_0_50px_rgba(42,109,217,0.25)]">
            <div className="flex items-start justify-between mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-8 h-8 bg-navy-light border border-primary/30 rounded-lg flex items-center justify-center">
                    <Coins className="w-4 h-4 text-primary" />
                  </div>
                  <h2 className="text-xl font-bold text-ink">
                    Buy {selectedToken?.token_name}
                  </h2>
                </div>
                <p className="text-slate-400 text-sm">
                  Enter amount to purchase
                </p>
              </div>
              <button
                onClick={() => setBuyModal(false)}
                disabled={buyLoading}
                className="p-2 hover:bg-white/10 rounded-lg transition cursor-pointer"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="mb-5 p-4 bg-white/5 rounded-xl border border-white/5">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Current Price</span>
                <span className="text-ink font-bold text-lg">
                  ${selectedToken?.current_price}
                </span>
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-xs font-bold text-muted uppercase mb-2">
                Amount in USD
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm font-bold">
                  $
                </span>
                <input
                  type="number"
                  value={amountUsd}
                  onChange={(e) => setAmountUsd(e.target.value)}
                  disabled={buyLoading}
                  className="w-full pl-7 pr-4 py-3 bg-abyss border border-border-subtle rounded-xl text-ink font-mono focus:outline-none focus:border-primary transition-all"
                  placeholder="100"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setBuyModal(false)}
                className="flex-1 px-5 py-3 rounded-xl border border-border-subtle bg-abyss text-muted hover:text-ink font-bold uppercase text-xs transition-all duration-300 cursor-pointer"
              >
                Cancel
              </button>

              <button
                onClick={buyToken}
                disabled={buyLoading || !amountUsd || parseFloat(amountUsd) <= 0}
                className="flex-1 px-5 py-3 rounded-xl bg-primary hover:bg-primary-light text-white font-bold uppercase text-xs transition-all duration-300 flex items-center justify-center gap-2 shadow-md shadow-primary/20 hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
              >
                {buyLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    Buy Now
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tokens;