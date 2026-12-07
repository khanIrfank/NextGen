import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CreditCard,
  DollarSign,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import api from "../../api/axiosInstance";

export default function balanceCards() {
  const { auth } = useSelector((state) => state.auth);
  const [walletData, setWalletData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const id = auth?.id;

  useEffect(() => {
    if (id) {
      fetchWalletData(id);
    }
  }, [id]);

  const fetchWalletData = async (id) => {
    try {
      setLoading(true);
      const res = await api.get(`/wallet/user/${id}`);
      const data = res.data;

      if (data.success) {
        setWalletData(data.wallet);
      } else {
        setError("Failed to fetch wallet data");
      }
    } catch (err) {
      setError("Error connecting to API: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="flex flex-col items-center gap-2">
          <div className="w-6 h-6 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
          <p className="text-xs text-muted font-medium">Loading wallet...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4 text-center">
          <p className="text-xs text-rose-400 font-medium">{error}</p>
          <button
            onClick={() => fetchWalletData(id)}
            className="mt-2 text-xs text-rose-400 underline hover:text-rose-300 font-bold"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!walletData) return null;

  const cardData = [
    {
      title: "Compound ROI",
      amount: formatCurrency(walletData.roi_balance || 0),
      color: "text-primary",
      bg: "bg-primary/10 border border-primary/20",
      iconColor: "text-primary",
      borderColor: "border-border-subtle",
      hoverBorderColor: "hover:border-primary",
      hoverShadowClass: "hover:shadow-lg",
      shadowBar: "bg-primary",
      link: "/user/transaction/reward_transaction",
      Icon: TrendingUp,
      description: "Earned from mining",
    },
    {
      title: "Commission Balance",
      amount: formatCurrency(walletData.commission_balance || 0),
      color: "text-accent",
      bg: "bg-accent/10 border border-accent/20",
      iconColor: "text-accent",
      borderColor: "border-border-subtle",
      hoverBorderColor: "hover:border-accent",
      hoverShadowClass: "hover:shadow-lg",
      shadowBar: "bg-accent",
      link: "/user/income",
      Icon: DollarSign,
      description: "Referral earnings",
    },
  ];

  // Add main balance if available
  if (walletData.main_balance !== undefined && walletData.main_balance > 0) {
    cardData.unshift({
      title: "Main Balance",
      amount: formatCurrency(walletData.main_balance || 0),
      color: "text-ink",
      bg: "bg-primary/10 border border-primary/20",
      iconColor: "text-primary",
      borderColor: "border-border-subtle",
      hoverBorderColor: "hover:border-primary",
      hoverShadowClass: "hover:shadow-lg",
      shadowBar: "bg-primary",
      link: "/user/wallet",
      Icon: Wallet,
      description: "Available balance",
    });
  }

  // Add locked amount if available
  if (walletData.locked_amount > 0) {
    cardData.push({
      title: "Locked Amount",
      amount: formatCurrency(walletData.locked_amount || 0),
      color: "text-muted",
      bg: "bg-abyss border border-border-subtle",
      iconColor: "text-muted",
      borderColor: "border-border-subtle",
      hoverBorderColor: "hover:border-border-subtle",
      hoverShadowClass: "hover:shadow-sm",
      shadowBar: "bg-muted",
      link: "/user/wallet",
      Icon: Zap,
      description: "Pending release",
    });
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cardData.map((card, idx) => (
          <Link
            key={idx}
            to={card.link}
            className="group block transition-all duration-300 hover:-translate-y-0.5"
          >
            <div
              className={`relative overflow-hidden rounded-2xl border ${card.borderColor} ${card.hoverBorderColor} bg-navy p-5 transition-all duration-300 ${card.hoverShadowClass} backdrop-blur-md`}
            >
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`p-2.5 rounded-xl ${card.bg} transition-transform duration-300 group-hover:scale-110 shadow-inner`}
                  >
                    <card.Icon className={`w-5 h-5 ${card.iconColor}`} />
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-0.5 font-bold uppercase tracking-wider">{card.title}</p>
                    <p className={`text-lg font-black font-mono ${card.color}`}>
                      {card.amount}
                    </p>
                    <p className="text-[10px] text-muted mt-0.5 font-medium">
                      {card.description}
                    </p>
                  </div>
                </div>

                <ArrowRight
                  className={`w-4 h-4 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary`}
                />
              </div>

              {/* Bottom Progress Bar */}
              <div className="mt-3.5">
                <div className="w-full h-1 bg-abyss rounded-full overflow-hidden border border-border-subtle">
                  <div className={`w-0 h-full ${card.shadowBar} rounded-full transition-all duration-500 group-hover:w-full opacity-80`} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}