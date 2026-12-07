import React, { useEffect, useState } from "react";
import WagmiCryptoComponent from "../../components/shared/WagmiCryptoComponent";
import { useDispatch, useSelector } from "react-redux";
import { getQrLink } from "../../redux/qrSlice";
import axios from "axios";
import { ROOT_API } from "../../baseurl";
import { Zap, ShieldCheck, ArrowRightLeft, Lock, Coins } from "lucide-react";

const Deposit = () => {
  const dispatch = useDispatch();
  const { qr } = useSelector((state) => state.qr);
  const adminAddress = qr?.BEB20 || "";

  const [tokenPrice, setTokenPrice] = useState(null);
  const [tokenSymbol, setTokenSymbol] = useState("");

  const fetchTokens = async () => {
    try {
      const res = await axios.get(`${ROOT_API}/api/v1/tokens`);
      const tokens = res.data.data || [];
      const activeToken = tokens.find((token) => token.is_active === 1);
      if (activeToken) {
        setTokenPrice(parseFloat(activeToken.current_price));
        setTokenSymbol(activeToken.symbol);
      } else {
        setTokenPrice(1);
        setTokenSymbol("TKN");
      }
    } catch (error) {
      setTokenPrice(1);
      setTokenSymbol("TKN");
    }
  };

  useEffect(() => {
    dispatch(getQrLink());
    fetchTokens();
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-abyss text-ink font-body relative overflow-hidden bg-dual-grid px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -top-20 -right-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="max-w-5xl mx-auto relative z-10 space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-border-subtle">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
              <Zap className="w-3.5 h-3.5 animate-pulse" /> Web3 Deposit Gateway
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-ink tracking-tight flex items-center gap-3">
              Deposit <span className="text-gradient">Funds</span>
            </h1>
            <p className="text-sm text-muted max-w-xl">
              Connect your Web3 wallet to deposit tokens instantly for active subscription plans and trading nodes.
            </p>
          </div>

          {tokenPrice && (
            <div className="flex items-center gap-3 bg-navy border border-border-subtle px-4 py-3 rounded-2xl shadow-sm self-start md:self-auto">
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                <Coins className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted">Active Token Price</div>
                <div className="text-sm font-black font-heading text-accent">
                  1 {tokenSymbol} = ${tokenPrice}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-navy border border-border-subtle rounded-2xl p-4 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold font-heading text-ink uppercase tracking-wider">Instant On-Chain Sync</h4>
              <p className="text-xs text-muted">Automated verification upon block finality</p>
            </div>
          </div>

          <div className="bg-navy border border-border-subtle rounded-2xl p-4 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold font-heading text-ink uppercase tracking-wider">Non-Custodial Security</h4>
              <p className="text-xs text-muted">Direct smart contract execution</p>
            </div>
          </div>

          <div className="bg-navy border border-border-subtle rounded-2xl p-4 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold font-heading text-ink uppercase tracking-wider">Supported Networks</h4>
              <p className="text-xs text-muted">BNB Smart Chain (MW) / Polygon / ETH</p>
            </div>
          </div>
        </div>

        {/* Main Wagmi Component Container */}
        <div className="bg-navy border border-border-subtle rounded-3xl p-6 sm:p-8 shadow-xl backdrop-blur-md relative overflow-hidden">
          <WagmiCryptoComponent
            toAddress={adminAddress}
            onTransactionComplete={(data) => {
              console.log("Deposit completed:", data);
            }}
            tokenPrice={tokenPrice}
            tokenSymbol={tokenSymbol}
          />
        </div>
      </div>
    </div>
  );
};

export default Deposit;



// import React, { useEffect, useState } from "react";
// import WagmiCryptoComponent from "../../components/shared/WagmiCryptoComponent";
// import { useDispatch, useSelector } from "react-redux";
// import { getQrLink } from "../../redux/qrSlice";
// import axios from "axios";
// import { ROOT_API } from "../../baseurl";

// const Deposit = () => {
//   const dispatch = useDispatch();
//   const { qr } = useSelector((state) => state.qr);
//   // const adminAddress = qr?.BEB20;
//   const adminAddress = qr?.BEB20 || "";

//   // ✅ 1. States
//   const [tokenPrice, setTokenPrice] = useState(null);
//   const [tokenSymbol, setTokenSymbol] = useState("");

//   // ✅ 2. Fetch Function
//   const fetchTokens = async () => {
//     try {
//       const res = await axios.get(`${ROOT_API}/api/v1/tokens`);
//       const tokens = res.data.data || [];
//       const activeToken = tokens.find(token => token.is_active === 1);
//       if (activeToken) {
//         setTokenPrice(parseFloat(activeToken.current_price));
//         setTokenSymbol(activeToken.symbol);
//       } else {
//         setTokenPrice(1);
//         setTokenSymbol("TKN");
//       }
//     } catch (error) {
//       setTokenPrice(1);
//       setTokenSymbol("TKN");
//     }
//   };

//   // ✅ 3. useEffect
//   useEffect(() => {
//     dispatch(getQrLink());
//     fetchTokens(); // ← add kiya
//   }, []);

//   return (
//     <div className="p-4 max-w-6xl mx-auto animate-fadeIn">
//       <div className="rounded-2xl bg-navy border border-border-subtle p-6 shadow-xl backdrop-blur-md">
//         <WagmiCryptoComponent
//           toAddress={adminAddress}
//           onTransactionComplete={(data) => {
//             console.log("Withdrawal completed:", data);
//           }}
//           tokenPrice={tokenPrice}
//           tokenSymbol={tokenSymbol}
//         />
//       </div>
//     </div>
//   );
// };

// export default Deposit;
