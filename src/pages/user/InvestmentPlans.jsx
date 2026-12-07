import { useState, useEffect } from "react";
import axios from "axios";
import { Zap, Coins } from "lucide-react";
import Loader from "../../components/common/Loader";
import UserPlanConfirmation from "../../components/modals/UserPlanConfirmation";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
// import UserEntryFeeConfirmation from "../../components/modals/UserEntryFeeConfirmation";
import { getAllPlans } from "../../redux/planSlice";
import { getUser } from "../../redux/userSlice";
import { clearErrors, clearMessage } from "../../redux/depositeSlice";
import { useDispatch, useSelector } from "react-redux";
import { selectUser } from "../../redux/authSlice";
import { ROOT_API } from "../../baseurl";

const Z = {
  gold: "var(--color-primary)",
  goldGlow: "rgba(46,92,255,0.15)",
  goldBorder: "var(--color-border-subtle)",
  navyLight: "var(--color-primary)",
  teal: "var(--color-accent)",
  tealGlow: "rgba(0,224,198,0.14)",
  tealBorder: "var(--color-border-subtle)",
  bg: "var(--color-abyss)",
  surface: "var(--color-navy)",
  surface2: "var(--color-abyss)",
  line: "var(--color-border-subtle)",
  muted: "var(--color-muted)",
  text: "var(--color-ink)",
};

const GlobalStyle = () => (
  <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Exo+2:wght@300;400;500;600;700;900&display=swap');
      .mw-root * { box-sizing: border-box; }
      .mw-root { font-family: 'Exo 2', sans-serif; }
      .mw-hex {
        background-image:
          radial-gradient(circle at 15% 25%, rgba(11,45,107,0.15) 0%, transparent 55%),
          radial-gradient(circle at 85% 75%, rgba(42,109,217,0.05) 0%, transparent 50%),
          url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='64'%3E%3Cpolygon points='28,2 54,16 54,48 28,62 2,48 2,16' fill='none' stroke='rgba(11,45,107,0.03)' stroke-width='1'/%3E%3C/svg%3E");
      }
      .mw-pulse { animation: pulse 2s ease-in-out infinite; }
      @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.4;} }
    `}</style>
);

export default function InvestmentPlans() {
  const dispatch = useDispatch();
  const { plans, loading } = useSelector((state) => state.plans);
  const {
    singletopup,
    error,
    message,
    loading: topUpLoading,
  } = useSelector((state) => state.alltopup);
  const auth = useSelector(selectUser);

  const [planConfirm, setPlanConfirm] = useState(false);
  const [plan, setPlan] = useState(null);
  const [entryPlanModel, setEntryPlanModel] = useState(false);

  // Token state
  const [tokenPrice, setTokenPrice] = useState(null);
  const [tokenSymbol, setTokenSymbol] = useState("");
  const [tokenLoading, setTokenLoading] = useState(false);

  useEffect(() => {
    dispatch(getAllPlans());
    fetchTokenPrice();
    if (auth?.id) dispatch(getUser(auth?.id));
  }, [dispatch, auth?.id]);

  useEffect(() => {
    if (error) {
      const t = setInterval(() => dispatch(clearErrors()), 3000);
      return () => clearInterval(t);
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (message) {
      const t = setInterval(() => dispatch(clearMessage()), 3000);
      return () => clearInterval(t);
    }
  }, [message, dispatch]);

  const fetchTokenPrice = async () => {
    setTokenLoading(true);
    try {
      const res = await axios.get(`${ROOT_API}/api/v1/tokens`);
      const tokens = res.data.data || [];
      const active = tokens.find((t) => t.is_active === 1);
      if (active) {
        setTokenPrice(parseFloat(active.current_price));
        setTokenSymbol(active.symbol);
      } else {
        setTokenPrice(1);
        setTokenSymbol("TKN");
      }
    } catch (err) {
      console.error("Token fetch error:", err);
      setTokenPrice(1);
      setTokenSymbol("TKN");
    } finally {
      setTokenLoading(false);
    }
  };

  function handleBuyPlan(p) {
    setPlan(p);
    setPlanConfirm(true);
  }

  function isclose() {
    setPlan(null);
    setPlanConfirm(false);
    setEntryPlanModel(false);
  }

  if (loading || tokenLoading) return <Loader isLoading={true} />;

  return (
    <>
      <GlobalStyle />
      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}

      <div className="max-w-7xl mx-auto pb-2">
        {/* Futuristic HUD Header with Visual Cyber Reactor */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#130630]/95 via-[#0b041c]/95 to-[#06020e]/95 border border-purple-500/35 p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#2c1060_1px,transparent_1px)] [background-size:20px_20px] opacity-35" />
          <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#7e22ce] via-[#00f2fe] via-[#eaff00] to-transparent shadow-[0_0_20px_rgba(0,242,254,0.7)]" />
          <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]" />
          <span className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-purple-400" />
          <span className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-purple-400" />
          <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            {/* Title Section */}
            <div className="text-center md:text-left space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight uppercase m-0 leading-none">
                <span className="text-white">Stack</span>{" "}
                <span className="bg-gradient-to-r from-[#00f2fe] via-purple-300 to-[#eaff00] bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(0,242,254,0.5)]">
                  Plans
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-zinc-300 font-medium m-0">
                Select your preferred tier and start earning today.
              </p>
            </div>

            {/* Right Visual Cyber Core & Action Button */}
            <div className="flex items-center justify-center md:justify-end gap-5 w-full md:w-auto">
              {singletopup?.length === 0 && (
                <button
                  onClick={() =>
                    plans && plans.length > 0 && handleBuyPlan(plans[0])
                  }
                  disabled={topUpLoading || !plans || plans.length === 0}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-mono font-black text-xs sm:text-sm uppercase tracking-widest bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 hover:brightness-110 shadow-[0_0_30px_rgba(0,242,254,0.45)] hover:shadow-[0_0_45px_rgba(234,255,0,0.65)] transition-all duration-300 cursor-pointer disabled:opacity-50 transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  {topUpLoading ? (
                    <div className="w-4 h-4 rounded-full border-2 animate-spin border-black/20 border-t-black" />
                  ) : (
                    <>
                      Stake Now
                      <Zap size={15} />
                    </>
                  )}
                </button>
              )}

              {/* Pure Visual Animated Cyber Reactor Ring (No Extra Text) */}
              <div className="hidden sm:flex relative w-16 h-16 items-center justify-center shrink-0">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#00f2fe]/40 animate-[spin_14s_linear_infinite]" />
                <div className="absolute inset-2 rounded-full border border-[#eaff00]/40 animate-[spin_9s_linear_infinite_reverse]" />
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/50 text-[#00f2fe] flex items-center justify-center shadow-[0_0_20px_rgba(0,242,254,0.35)]">
                  <Zap size={18} className="animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {planConfirm && (
        <UserPlanConfirmation
          isclose={isclose}
          plan={plan}
          user_id={auth?.id}
          tokenPrice={tokenPrice}
          tokenSymbol={tokenSymbol}
        />
      )}
      {entryPlanModel && (
        <UserEntryFeeConfirmation isclose={isclose} user_id={auth?.id} />
      )}
    </>
  );
}

// import { useState, useEffect } from "react";
// import axios from "axios";
// import { Zap, Coins } from "lucide-react";
// import Loader from "../../components/common/Loader";
// import UserPlanConfirmation from "../../components/modals/UserPlanConfirmation";
// import SuccessAlert from "../../components/common/SuccessAlert";
// import ErrorAlert from "../../components/common/ErrorAlert";
// import UserEntryFeeConfirmation from "../../components/modals/UserEntryFeeConfirmation";
// import { getAllPlans } from "../../redux/planSlice";
// import { getUser } from "../../redux/userSlice";
// import { clearErrors, clearMessage } from "../../redux/depositeSlice";
// import { useDispatch, useSelector } from "react-redux";
// import { selectUser } from "../../redux/authSlice";
// import { ROOT_API } from "../../baseurl";

// const Z = {
//   gold: "var(--color-primary)",
//   goldGlow: "rgba(46,92,255,0.15)",
//   goldBorder: "var(--color-border-subtle)",
//   navyLight: "var(--color-primary)",
//   teal: "var(--color-accent)",
//   tealGlow: "rgba(0,224,198,0.14)",
//   tealBorder: "var(--color-border-subtle)",
//   bg: "var(--color-abyss)",
//   surface: "var(--color-navy)",
//   surface2: "var(--color-abyss)",
//   line: "var(--color-border-subtle)",
//   muted: "var(--color-muted)",
//   text: "var(--color-ink)",
// };

// const GlobalStyle = () => (
//   <style>{`
//       @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Exo+2:wght@300;400;500;600;700;900&display=swap');
//       .mw-root * { box-sizing: border-box; }
//       .mw-root { font-family: 'Exo 2', sans-serif; }
//       .mw-hex {
//         background-image:
//           radial-gradient(circle at 15% 25%, rgba(11,45,107,0.15) 0%, transparent 55%),
//           radial-gradient(circle at 85% 75%, rgba(42,109,217,0.05) 0%, transparent 50%),
//           url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='64'%3E%3Cpolygon points='28,2 54,16 54,48 28,62 2,48 2,16' fill='none' stroke='rgba(11,45,107,0.03)' stroke-width='1'/%3E%3C/svg%3E");
//       }
//       .mw-pulse { animation: pulse 2s ease-in-out infinite; }
//       @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.4;} }
//     `}</style>
// );

// export default function InvestmentPlans() {
//   const dispatch = useDispatch();
//   const { plans, loading } = useSelector((state) => state.plans);
//   const {
//     error,
//     message,
//     loading: topUpLoading,
//   } = useSelector((state) => state.alltopup);
//   const auth = useSelector(selectUser);

//   const [planConfirm, setPlanConfirm] = useState(false);
//   const [plan, setPlan] = useState(null);
//   const [entryPlanModel, setEntryPlanModel] = useState(false);

//   // Token state
//   const [tokenPrice, setTokenPrice] = useState(null);
//   const [tokenSymbol, setTokenSymbol] = useState("");
//   const [tokenLoading, setTokenLoading] = useState(false);

//   useEffect(() => {
//     dispatch(getAllPlans());
//     fetchTokenPrice();
//     if (auth?.id) dispatch(getUser(auth?.id));
//   }, [dispatch, auth?.id]);

//   useEffect(() => {
//     if (error) {
//       const t = setInterval(() => dispatch(clearErrors()), 3000);
//       return () => clearInterval(t);
//     }
//   }, [error, dispatch]);

//   useEffect(() => {
//     if (message) {
//       const t = setInterval(() => dispatch(clearMessage()), 3000);
//       return () => clearInterval(t);
//     }
//   }, [message, dispatch]);

//   const fetchTokenPrice = async () => {
//     setTokenLoading(true);
//     try {
//       const res = await axios.get(`${ROOT_API}/api/v1/tokens`);
//       const tokens = res.data.data || [];
//       const active = tokens.find((t) => t.is_active === 1);
//       if (active) {
//         setTokenPrice(parseFloat(active.current_price));
//         setTokenSymbol(active.symbol);
//       } else {
//         setTokenPrice(1);
//         setTokenSymbol("TKN");
//       }
//     } catch (err) {
//       console.error("Token fetch error:", err);
//       setTokenPrice(1);
//       setTokenSymbol("TKN");
//     } finally {
//       setTokenLoading(false);
//     }
//   };

//   function handleBuyPlan(p) {
//     setPlan(p);
//     setPlanConfirm(true);
//   }

//   function isclose() {
//     setPlan(null);
//     setPlanConfirm(false);
//     setEntryPlanModel(false);
//   }

//   if (loading || tokenLoading) return <Loader isLoading={true} />;

//   return (
//     <>
//       <GlobalStyle />
//       {message && <SuccessAlert message={message} />}
//       {error && <ErrorAlert error={error} />}

//         <div className="max-w-7xl mx-auto px-4 py-8 md:py-3">
//           {/* Compact Header */}
//           <div
//             className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4 border-b pb-6"
//             style={{ borderColor: Z.line }}
//           >
//             <div>
//               <h1
//                 className="text-3xl md:text-4xl font-black mb-1 leading-none uppercase"
//                 style={{ fontFamily: "'Rajdhani', sans-serif" }}
//               >
//                 <span style={{ color: "var(--color-primary)" }}>Stack</span>{" "}
//                 <span style={{ color: Z.gold }}>Plans</span>
//               </h1>
//               <p className="text-sm" style={{ color: Z.muted }}>
//                 Select your preferred tier and start earning today.
//               </p>
//             </div>

//             <div className="flex flex-col md:flex-row items-center gap-4">
//               {tokenPrice && (
//                 <div
//                   className="inline-flex items-center gap-2 px-4 py-2 rounded-xl"
//                   style={{
//                     background: Z.tealGlow,
//                     border: `1px solid ${Z.tealBorder}`,
//                   }}
//                 >
//                   <Coins className="w-4 h-4" style={{ color: Z.teal }} />
//                   <span className="text-sm font-bold" style={{ color: Z.teal }}>
//                     1 {tokenSymbol} = ${tokenPrice}
//                   </span>
//                   <span
//                     className="mw-pulse w-1.5 h-1.5 rounded-full inline-block"
//                     style={{ background: Z.teal }}
//                   />
//                 </div>
//               )}

//               {/* FIXED BUTTON: Uses plans[0] to directly open the modal for the primary plan */}
//               <button
//                 onClick={() => plans && plans.length > 0 && handleBuyPlan(plans[0])}
//                 disabled={topUpLoading || !plans || plans.length === 0}
//                 className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm uppercase tracking-wider transition-all hover:opacity-90 disabled:opacity-50"
//                 style={{
//                   background: Z.gold,
//                   color: "var(--color-abyss)",
//                   fontFamily: "'Rajdhani', sans-serif",
//                 }}
//               >
//                 {topUpLoading ? (
//                   <div className="w-4 h-4 rounded-full border-2 animate-spin border-black/20 border-t-black" />
//                 ) : (
//                   <>
//                     Stake Now
//                     <Zap size={14} />
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>

//       {planConfirm && (
//         <UserPlanConfirmation
//           isclose={isclose}
//           plan={plan}
//           user_id={auth?.id}
//           tokenPrice={tokenPrice}
//           tokenSymbol={tokenSymbol}
//         />
//       )}
//       {entryPlanModel && (
//         <UserEntryFeeConfirmation isclose={isclose} user_id={auth?.id} />
//       )}
//     </>
//   );
// }

// // // import { useState, useEffect } from "react";
// // // import axios from "axios";
// // // import {
// // //   Package, TrendingUp, Users, Shield, Clock,
// // //   Zap, Wallet, Award, ChevronRight, Coins,
// // //   Activity, Cpu, Lock, ArrowRight,
// // // } from "lucide-react";
// // // import { motion, AnimatePresence } from 'framer-motion';
// // // import Loader from "../../components/common/Loader";
// // // import UserPlanConfirmation from "../../components/modals/UserPlanConfirmation";
// // // import SuccessAlert from "../../components/common/SuccessAlert";
// // // import ErrorAlert from "../../components/common/ErrorAlert";
// // // import UserEntryFeeConfirmation from "../../components/modals/UserEntryFeeConfirmation";
// // // import { getAllPlans } from "../../redux/planSlice";
// // // import { getUser } from "../../redux/userSlice";
// // // import { clearErrors, clearMessage } from "../../redux/depositeSlice";
// // // import { useDispatch, useSelector } from "react-redux";
// // // import { selectUser } from "../../redux/authSlice";
// // // import { ROOT_API } from "../../baseurl";

// // // const Z = {
// // //   gold: "var(--color-primary)",
// // //   goldDim: "var(--color-primary)",
// // //   goldGlow: "rgba(46,92,255,0.15)",
// // //   goldBorder: "var(--color-border-subtle)",
// // //   navy: "var(--color-navy-light)",
// // //   navyLight: "var(--color-primary)",
// // //   navyGlow: "rgba(46,92,255,0.18)",
// // //   navyBorder: "var(--color-border-subtle)",
// // //   teal: "var(--color-accent)",
// // //   tealGlow: "rgba(0,224,198,0.14)",
// // //   tealBorder: "var(--color-border-subtle)",
// // //   bg: "var(--color-abyss)",
// // //   surface: "var(--color-navy)",
// // //   surface2: "var(--color-abyss)",
// // //   line: "var(--color-border-subtle)",
// // //   muted: "var(--color-muted)",
// // //   text: "var(--color-ink)",
// // // };

// // // const GlobalStyle = () => (
// // //   <style>{`
// // //       @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Exo+2:wght@300;400;500;600;700;900&display=swap');
// // //       .mw-root * { box-sizing: border-box; }
// // //       .mw-root { font-family: 'Exo 2', sans-serif; }
// // //       .mw-hex {
// // //         background-image:
// // //           radial-gradient(circle at 15% 25%, rgba(11,45,107,0.30) 0%, transparent 55%),
// // //           radial-gradient(circle at 85% 75%, rgba(42,109,217,0.08) 0%, transparent 50%),
// // //           radial-gradient(circle at 50% 50%, rgba(196,166,132,0.04) 0%, transparent 60%),
// // //           url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='64'%3E%3Cpolygon points='28,2 54,16 54,48 28,62 2,48 2,16' fill='none' stroke='rgba(11,45,107,0.06)' stroke-width='1'/%3E%3C/svg%3E");
// // //         background-size: auto, auto, auto, 56px 64px;
// // //       }
// // //       .mw-card-in { animation: cardIn 0.5s ease both; }
// // //       .mw-card-in:nth-child(1) { animation-delay: 0.05s; }
// // //       .mw-card-in:nth-child(2) { animation-delay: 0.13s; }
// // //       .mw-card-in:nth-child(3) { animation-delay: 0.21s; }
// // //       .mw-card-in:nth-child(4) { animation-delay: 0.29s; }
// // //       .mw-card-in:nth-child(5) { animation-delay: 0.37s; }
// // //       .mw-card-in:nth-child(6) { animation-delay: 0.45s; }
// // //       @keyframes cardIn {
// // //         from { opacity: 0; transform: translateY(20px) scale(0.97); }
// // //         to   { opacity: 1; transform: translateY(0) scale(1); }
// // //       }
// // //       .mw-scan { position: relative; overflow: hidden; }
// // //       .mw-scan::before {
// // //         content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1.5px;
// // //         background: linear-gradient(90deg, transparent, ${Z.gold}, ${Z.teal}, transparent);
// // //         transform: scaleX(0); transition: transform 0.45s ease;
// // //       }
// // //       .mw-scan:hover::before { transform: scaleX(1); }
// // //       .mw-hover-gold { transition: box-shadow 0.35s ease, border-color 0.35s ease, transform 0.35s ease; }
// // //       .mw-hover-gold:hover { border-color: ${Z.goldBorder} !important; box-shadow: 0 0 48px ${Z.goldGlow}, 0 20px 40px rgba(0,0,0,0.4); transform: translateY(-6px); }
// // //       .mw-hover-teal { transition: box-shadow 0.35s ease, border-color 0.35s ease, transform 0.35s ease; }
// // //       .mw-hover-teal:hover { border-color: ${Z.tealBorder} !important; box-shadow: 0 0 48px ${Z.tealGlow}, 0 20px 40px rgba(0,0,0,0.4); transform: translateY(-6px); }
// // //       .mw-hover-navy { transition: box-shadow 0.35s ease, border-color 0.35s ease, transform 0.35s ease; }
// // //       .mw-hover-navy:hover { border-color: ${Z.navyBorder} !important; box-shadow: 0 0 48px ${Z.navyGlow}, 0 20px 40px rgba(0,0,0,0.4); transform: translateY(-6px); }
// // //       .mw-invest-btn { position: relative; overflow: hidden; transition: all 0.25s ease; }
// // //       .mw-invest-btn::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent); transform: translateX(-100%); transition: transform 0.55s ease; }
// // //       .mw-invest-btn:hover::after { transform: translateX(100%); }
// // //       .mw-invest-btn:hover { box-shadow: 0 0 28px ${Z.goldGlow}; }
// // //       .mw-invest-btn:active { transform: scale(0.97); }
// // //       .mw-stat { transition: border-color 0.25s, box-shadow 0.25s; }
// // //       .mw-stat:hover { border-color: ${Z.goldBorder} !important; box-shadow: 0 0 20px ${Z.goldGlow}; }
// // //       .mw-spin { animation: spin 10s linear infinite; }
// // //       @keyframes spin { to { transform: rotate(360deg); } }
// // //       .mw-pulse { animation: pulse 2s ease-in-out infinite; }
// // //       @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.4;} }
// // //       .mw-feat { transition: background 0.2s; }
// // //       .mw-feat:hover { background: rgba(196,166,132,0.08) !important; }
// // //       .mw-bar { transform: scaleX(0); transition: transform 0.45s ease; transform-origin: left; }
// // //       .mw-scan:hover .mw-bar { transform: scaleX(1); }
// // //       .mw-token-badge { animation: tokenShimmer 3s ease-in-out infinite; }
// // //       @keyframes tokenShimmer {
// // //         0%,100% { box-shadow: 0 0 8px rgba(78,205,196,0.2); }
// // //         50%      { box-shadow: 0 0 18px rgba(78,205,196,0.5); }
// // //       }
// // //     `}</style>
// // // );

// // // const cardAccents = [
// // //   {
// // //     color: 'var(--color-primary)',
// // //     glow: 'rgba(196, 166, 132, 0.15)',
// // //     border: 'rgba(196, 166, 132, 0.3)',
// // //     bg: 'rgba(196, 166, 132, 0.05)',
// // //     hover: "mw-hover-gold",
// // //     btnText: "text-slate-950"
// // //   },
// // //   {
// // //     color: 'var(--color-primary)',
// // //     glow: 'rgba(42, 109, 217, 0.15)',
// // //     border: 'rgba(42, 109, 217, 0.3)',
// // //     bg: 'rgba(42, 109, 217, 0.05)',
// // //     hover: "mw-hover-teal",
// // //     btnText: "text-ink"
// // //   },
// // //   {
// // //     color: 'var(--color-muted)',
// // //     glow: 'rgba(192, 192, 192, 0.15)',
// // //     border: 'rgba(192, 192, 192, 0.3)',
// // //     bg: 'rgba(192, 192, 192, 0.05)',
// // //     hover: "mw-hover-navy",
// // //     btnText: "text-slate-950"
// // //   }
// // // ];

// // // const containerVariants = {
// // //   hidden: { opacity: 0 },
// // //   show: {
// // //     opacity: 1,
// // //     transition: {
// // //       staggerChildren: 0.15
// // //     }
// // //   }
// // // };

// // // const itemVariants = {
// // //   hidden: { opacity: 0, y: 20, scale: 0.95 },
// // //   show: {
// // //     opacity: 1,
// // //     y: 0,
// // //     scale: 1,
// // //     transition: { type: 'spring', stiffness: 100, damping: 15 }
// // //   }
// // // };

// // // const flapVariants = {
// // //   closed: { rotate: 0, y: 0, opacity: 1 },
// // //   open: { rotate: -6, y: -18, opacity: 0, transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] } },
// // // };

// // // const letterVariants = {
// // //   hidden: { x: '-50%', y: 10, scale: 0.94, opacity: 0 },
// // //   visible: { x: '-50%', y: -46, scale: 1, opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
// // // };

// // // function FeatureRow({ icon: Icon, label, value, iconColor, iconBg }) {
// // //   return (
// // //     <div className="mw-feat flex items-center justify-between p-3 rounded-xl"
// // //       style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
// // //       <div className="flex items-center gap-3">
// // //         <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: iconBg }}>
// // //           <Icon className="w-4 h-4" style={{ color: iconColor }} />
// // //         </div>
// // //         <span className="text-sm font-medium" style={{ color: Z.text }}>{label}</span>
// // //       </div>
// // //       <span className="text-base font-bold" style={{ color: iconColor, fontFamily: "'Rajdhani', sans-serif" }}>{value}</span>
// // //     </div>
// // //   );
// // // }

// // // export default function InvestmentPlans() {
// // //   const dispatch = useDispatch();
// // //   const { plans, loading } = useSelector((state) => state.plans);
// // //   const { error, message, loading: topUpLoading } = useSelector((state) => state.alltopup);
// // //   const auth = useSelector(selectUser);

// // //   const [planConfirm, setPlanConfirm] = useState(false);
// // //   const [plan, setPlan] = useState(null);
// // //   const [entryPlanModel, setEntryPlanModel] = useState(false);

// // //   // ✅ Envelope reveal state
// // //   const [plansRevealed, setPlansRevealed] = useState(false);
// // //   const [envelopeStage, setEnvelopeStage] = useState("closed"); // closed -> opening -> letterOut -> revealed

// // //   // ✅ Token state
// // //   const [tokenPrice, setTokenPrice] = useState(null);
// // //   const [tokenSymbol, setTokenSymbol] = useState("");
// // //   const [tokenLoading, setTokenLoading] = useState(false);

// // //   useEffect(() => {
// // //     dispatch(getAllPlans());
// // //     fetchTokenPrice();
// // //     if (auth?.id) dispatch(getUser(auth?.id));
// // //   }, [dispatch, auth?.id]);

// // //   useEffect(() => {
// // //     if (error) {
// // //       const t = setInterval(() => dispatch(clearErrors()), 3000);
// // //       return () => clearInterval(t);
// // //     }
// // //   }, [error, dispatch]);

// // //   useEffect(() => {
// // //     if (message) {
// // //       const t = setInterval(() => dispatch(clearMessage()), 3000);
// // //       return () => clearInterval(t);
// // //     }
// // //   }, [message, dispatch]);

// // //   // ✅ API se active token fetch
// // //   const fetchTokenPrice = async () => {
// // //     setTokenLoading(true);
// // //     try {
// // //       const res = await axios.get(`${ROOT_API}/api/v1/tokens`);
// // //       const tokens = res.data.data || [];
// // //       const active = tokens.find((t) => t.is_active === 1);
// // //       if (active) {
// // //         setTokenPrice(parseFloat(active.current_price));
// // //         setTokenSymbol(active.symbol);
// // //       } else {
// // //         setTokenPrice(1);
// // //         setTokenSymbol("TKN");
// // //       }
// // //     } catch (err) {
// // //       console.error("Token fetch error:", err);
// // //       setTokenPrice(1);
// // //       setTokenSymbol("TKN");
// // //     } finally {
// // //       setTokenLoading(false);
// // //     }
// // //   };

// // //   // ✅ tokens → dollar value
// // //   const tokensToDollar = (tokens) => {
// // //     if (!tokenPrice || !tokens) return "0.00";
// // //     return (parseFloat(tokens) * tokenPrice).toFixed(2);
// // //   };

// // //   function handleBuyPlan(p) { setPlan(p); setPlanConfirm(true); }
// // //   function isclose() { setPlan(null); setPlanConfirm(false); setEntryPlanModel(false); }

// // //   function openEnvelope() {
// // //     if (envelopeStage !== "closed") return;
// // //     setEnvelopeStage("opening");
// // //     setTimeout(() => setEnvelopeStage("letterOut"), 600);
// // //     setTimeout(() => setPlansRevealed(true), 1300);
// // //   }

// // //   if (loading || tokenLoading) return <Loader isLoading={true} />;

// // //   return (
// // //     <>
// // //       <GlobalStyle />
// // //       {message && <SuccessAlert message={message} />}
// // //       {error && <ErrorAlert error={error} />}

// // //       <div className="mw-root mw-hex min-h-screen" style={{ background: Z.bg, color: Z.text }}>
// // //         <div className="max-w-7xl mx-auto px-4 py-10 md:py-14">

// // //           {/* Header */}
// // //           <div className="text-center mb-14 relative">
// // //             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] pointer-events-none"
// // //               style={{ background: `radial-gradient(ellipse, ${Z.goldGlow} 0%, transparent 70%)` }} />

// // //             <div className="relative flex flex-col items-center justify-center mb-6">
// // //               <svg viewBox="0 0 64 64" className="w-16 h-16 mw-spin absolute" style={{ opacity: 0.5 }}>
// // //                 <circle cx="32" cy="32" r="29" fill="none" stroke={Z.navyLight} strokeWidth="1.5" strokeDasharray="8 5" />
// // //               </svg>
// // //               <div className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center"
// // //                 style={{ background: Z.goldGlow, border: `1.5px solid ${Z.goldBorder}` }}>
// // //                 <Zap className="w-6 h-6" style={{ color: Z.gold }} />
// // //               </div>
// // //             </div>

// // //             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
// // //               style={{ background: Z.goldGlow, border: `1px solid ${Z.goldBorder}` }}>
// // //               <span className="mw-pulse w-1.5 h-1.5 rounded-full inline-block" style={{ background: Z.gold }} />
// // //               <span className="text-xs font-bold uppercase tracking-widest" style={{ color: Z.gold }}>
// // //                 Start Earning Today
// // //               </span>
// // //             </div>

// // //             <h1 className="text-4xl md:text-6xl font-black mb-4 leading-none"
// // //               style={{ fontFamily: "'Rajdhani', sans-serif", letterSpacing: "-0.01em" }}>
// // //               <span style={{ color: "var(--color-primary)" }}>Stack</span>{" "}
// // //               <span style={{ color: Z.gold }}>PLANS</span>
// // //             </h1>
// // //             <p className="text-base max-w-xl mx-auto mb-5" style={{ color: Z.muted }}>
// // //               Choose the perfect plan that matches your financial goals and risk tolerance.
// // //             </p>

// // //             {/* ✅ Live Token Price Badge */}
// // //             {tokenPrice && (
// // //               <div className="mw-token-badge inline-flex items-center gap-2 px-4 py-2 rounded-full"
// // //                 style={{ background: Z.tealGlow, border: `1px solid ${Z.tealBorder}` }}>
// // //                 <Coins className="w-4 h-4" style={{ color: Z.teal }} />
// // //                 <span className="text-sm font-bold" style={{ color: Z.teal }}>
// // //                   1 {tokenSymbol} = ${tokenPrice}
// // //                 </span>
// // //                 <span className="mw-pulse w-1.5 h-1.5 rounded-full inline-block" style={{ background: Z.teal }} />
// // //               </div>
// // //             )}
// // //           </div>

// // //           {/* Stats Bar */}
// // //           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
// // //             {[
// // //               { label: "Active Plans", value: plans?.length || 0, color: Z.gold },
// // //             ].map((s) => (
// // //               <div key={s.label} className="mw-stat rounded-2xl p-4 text-center"
// // //                 style={{ background: Z.surface, border: `1px solid ${Z.line}` }}>
// // //                 <div className="text-2xl font-black mb-0.5"
// // //                   style={{ color: s.color, fontFamily: "'Rajdhani', sans-serif" }}>{s.value}</div>
// // //                 <div className="text-[11px] font-bold uppercase tracking-widest" style={{ color: Z.muted }}>{s.label}</div>
// // //               </div>
// // //             ))}
// // //           </div>

// // //           {/* Plans Grid */}
// // //           <section id="plans_grid" className="w-full max-w-5xl mx-auto">
// // //             {plans && plans.length > 0 ? (
// // //               <AnimatePresence mode="wait">
// // //                 {!plansRevealed ? (
// // //                   <motion.div
// // //                     key="envelope"
// // //                     exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.5 } }}
// // //                     className="flex flex-col items-center gap-6 py-14"
// // //                   >
// // //                     <div className="relative w-72 h-48 mx-auto">
// // //                       <motion.div
// // //                         animate={envelopeStage === "closed" ? { y: [0, -8, 0] } : { y: 0 }}
// // //                         transition={envelopeStage === "closed" ? { repeat: Infinity, duration: 3.5, ease: "easeInOut" } : { duration: 0.3 }}
// // //                         className="relative w-full h-full rounded-2xl border"
// // //                         style={{ background: `linear-gradient(145deg, ${Z.surface2}, ${Z.surface})`, borderColor: Z.goldBorder, boxShadow: "0 25px 60px rgba(0,0,0,0.45)" }}
// // //                       >
// // //                         {/* pocket seam */}
// // //                         <div
// // //                           className="absolute inset-x-0 bottom-0 h-full"
// // //                           style={{ clipPath: "polygon(0 100%, 50% 42%, 100% 100%)", background: "rgba(0,0,0,0.22)", zIndex: 1 }}
// // //                         />

// // //                         {/* letter sliding out */}
// // //                         <motion.div
// // //                           variants={letterVariants}
// // //                           animate={envelopeStage === "closed" || envelopeStage === "opening" ? "hidden" : "visible"}
// // //                           className="absolute left-1/2 top-6 w-56 rounded-xl border flex flex-col items-center justify-center gap-2 py-6"
// // //                           style={{ background: `linear-gradient(145deg, ${Z.surface2}, ${Z.surface})`, borderColor: Z.goldBorder, boxShadow: "0 20px 45px rgba(0,0,0,0.35)", zIndex: 5 }}
// // //                         >
// // //                           <Package className="w-7 h-7" style={{ color: Z.gold }} />
// // //                           <p className="text-xs font-bold uppercase tracking-widest" style={{ color: Z.text, fontFamily: "'Rajdhani', sans-serif" }}>
// // //                             Your Plans Await
// // //                           </p>
// // //                         </motion.div>

// // //                         {/* top flap */}
// // //                         <motion.div
// // //                           variants={flapVariants}
// // //                           animate={envelopeStage === "closed" ? "closed" : "open"}
// // //                           className="absolute inset-x-0 top-0"
// // //                           style={{ height: "55%", transformOrigin: "top center", zIndex: 10 }}
// // //                         >
// // //                           <div
// // //                             className="w-full h-full"
// // //                             style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", background: `linear-gradient(160deg, ${Z.gold}, ${Z.teal})` }}
// // //                           />
// // //                         </motion.div>

// // //                         {/* sparkle burst on seal-break */}
// // //                         {envelopeStage === "opening" &&
// // //                           [...Array(6)].map((_, i) => {
// // //                             const angle = (i / 6) * Math.PI * 2;
// // //                             const tx = Math.cos(angle) * 46;
// // //                             const ty = Math.sin(angle) * 46;
// // //                             return (
// // //                               <motion.span
// // //                                 key={i}
// // //                                 initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
// // //                                 animate={{ opacity: 0, scale: 0, x: tx, y: ty }}
// // //                                 transition={{ duration: 0.7, ease: "easeOut" }}
// // //                                 className="absolute left-1/2 top-1/2 w-1.5 h-1.5 rounded-full"
// // //                                 style={{ background: Z.gold, zIndex: 25 }}
// // //                               />
// // //                             );
// // //                           })}

// // //                         {/* pulsing glow ring behind the seal */}
// // //                         {envelopeStage === "closed" && (
// // //                           <motion.div
// // //                             animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0.9, 0.5] }}
// // //                             transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
// // //                             className="absolute left-1/2 top-1/2 w-16 h-16 rounded-full"
// // //                             style={{ x: "-50%", y: "-50%", background: Z.goldGlow, zIndex: 15 }}
// // //                           />
// // //                         )}

// // //                         {/* wax seal / open trigger */}
// // //                         <motion.button
// // //                           onClick={openEnvelope}
// // //                           animate={{ opacity: envelopeStage === "closed" ? 1 : 0 }}
// // //                           transition={{ duration: 0.3 }}
// // //                           whileHover={envelopeStage === "closed" ? { scale: 1.08 } : {}}
// // //                           whileTap={envelopeStage === "closed" ? { scale: 0.94 } : {}}
// // //                           aria-label="Open envelope to view investment plans"
// // //                           className="absolute left-1/2 top-1/2 w-16 h-16 rounded-full flex items-center justify-center border-2"
// // //                           style={{
// // //                             x: "-50%",
// // //                             y: "-50%",
// // //                             background: `radial-gradient(circle at 30% 30%, #fff, ${Z.gold})`,
// // //                             borderColor: Z.goldBorder,
// // //                             pointerEvents: envelopeStage === "closed" ? "auto" : "none",
// // //                             zIndex: 20,
// // //                           }}
// // //                         >
// // //                           <Lock className="w-6 h-6" style={{ color: Z.surface }} />
// // //                         </motion.button>
// // //                       </motion.div>
// // //                     </div>

// // //                     <button
// // //                       onClick={openEnvelope}
// // //                       disabled={envelopeStage !== "closed"}
// // //                       className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest disabled:opacity-60 transition-opacity duration-300"
// // //                       style={{ color: Z.gold, fontFamily: "'Rajdhani', sans-serif" }}
// // //                     >
// // //                       {{
// // //                         closed: "Click to view your plans",
// // //                         opening: "Breaking the seal...",
// // //                         letterOut: "Unlocking your vault...",
// // //                       }[envelopeStage]}
// // //                       {envelopeStage === "closed" && <ArrowRight className="w-4 h-4" />}
// // //                     </button>
// // //                   </motion.div>
// // //                 ) : (
// // //                   <motion.div
// // //                     key="plans"
// // //                     variants={containerVariants}
// // //                     initial="hidden"
// // //                     animate="show"
// // //                     className="flex flex-col gap-4"
// // //                   >
// // //                     {plans.map((p, index) => {
// // //                   const accent = cardAccents[index % cardAccents.length];

// // //                   // ✅ Token calculations
// // //                   const tokensRequired = p.monthly_price || 0;
// // //                   const dollarValue = tokensToDollar(tokensRequired);

// // //                   return (
// // //                     <motion.div
// // //                       key={p.id}
// // //                       variants={itemVariants}
// // //                       whileHover={{ y: -5, transition: { duration: 0.2 } }}
// // //                       whileTap={{ scale: 0.98 }}
// // //                       className="relative w-full group"
// // //                     >
// // //                       <div
// // //                         className={`relative overflow-hidden rounded-[2rem] border border-white/5 p-1 backdrop-blur-xl ${accent.hover}`}
// // //                         style={{ background: `linear-gradient(145deg, ${Z.surface2}, ${Z.surface})` }}
// // //                       >
// // //                         {/* Animated Glow Backdrop */}
// // //                         <div
// // //                           className="absolute -right-20 -top-20 w-64 h-64 rounded-full opacity-20 blur-[80px] transition-opacity group-hover:opacity-40"
// // //                           style={{ background: accent.color }}
// // //                         />

// // //                         <div className="relative z-10 flex flex-col lg:flex-row items-center gap-6 p-5 lg:p-4">

// // //                           {/* Icon & Name */}
// // //                           <div className="flex items-center gap-5 flex-1 w-full lg:w-auto">
// // //                             <motion.div
// // //                               initial={{ rotate: -10 }}
// // //                               animate={{ rotate: 0 }}
// // //                               whileHover={{ rotate: 5, scale: 1.1 }}
// // //                               className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 border relative"
// // //                               style={{ background: accent.bg, borderColor: accent.border }}
// // //                             >
// // //                               {index % 2 === 0
// // //                                 ? <Wallet className="w-8 h-8" style={{ color: accent.color }} />
// // //                                 : <Award className="w-8 h-8" style={{ color: accent.color }} />}
// // //                               <motion.div
// // //                                 animate={{ opacity: [0.2, 0.5, 0.2] }}
// // //                                 transition={{ repeat: Infinity, duration: 2 }}
// // //                                 className="absolute inset-0 rounded-2xl blur-md"
// // //                                 style={{ background: accent.color }}
// // //                               />
// // //                             </motion.div>

// // //                             <div className="flex-1 min-w-0">
// // //                               <h3 className="text-xl font-black text-ink uppercase tracking-tight truncate" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
// // //                                 {p.name || "Plan"}
// // //                               </h3>
// // //                               <div className="flex items-center gap-3 mt-1">
// // //                                 <p className="text-sm leading-relaxed" style={{ color: Z.muted }}>
// // //                                   {p.description || "Premium investment plan with guaranteed returns."}
// // //                                 </p>
// // //                               </div>
// // //                             </div>
// // //                           </div>

// // //                           {/* Stats */}
// // //                           <div className="grid grid-cols-2 md:grid-cols-2 gap-8 px-6 lg:border-x border-white/5 w-full lg:w-auto">
// // //                             <div className="space-y-1">
// // //                               <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
// // //                                 <TrendingUp size={12} className="text-emerald-600" /> Daily ROI
// // //                               </div>
// // //                               <div className="text-lg font-black text-ink" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
// // //                                 {p.ROI_day || 0}%
// // //                               </div>
// // //                             </div>
// // //                             <div className="space-y-1">
// // //                               <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
// // //                                 <Users size={12} className="text-amber-600" /> Sponsor Bonus
// // //                               </div>
// // //                               <div className="text-lg font-black text-ink" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
// // //                                 {p.Sponser_bonus || 0}%
// // //                               </div>
// // //                             </div>
// // //                             {/* <div className="hidden md:block space-y-1">
// // //                               <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
// // //                                 <Clock size={12} className="text-sky-400" /> Plan Period
// // //                               </div>
// // //                               <div className="text-lg font-black text-ink" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
// // //                                 {p.plan_period || 0} Mo
// // //                               </div>
// // //                             </div> */}
// // //                           </div>

// // //                           {/* Price & Action */}
// // //                           <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between w-full lg:w-auto gap-4">
// // //                             <div className="text-left lg:text-right">
// // //                               <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">Monthly Price</div>
// // //                               <div className="text-2xl font-black text-ink flex items-baseline gap-1" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
// // //                                 {tokensRequired} <span className="text-xs text-amber-500">{tokenSymbol}</span>
// // //                               </div>
// // //                               <div className="text-[10px] text-slate-500 font-medium">≈ ${dollarValue} USD</div>
// // //                             </div>

// // //                             <motion.button
// // //                               whileHover={{ scale: 1.05 }}
// // //                               whileTap={{ scale: 0.95 }}
// // //                               onClick={() => handleBuyPlan(p)}
// // //                               disabled={topUpLoading}
// // //                               className="relative group/btn overflow-hidden flex items-center gap-3 px-8 py-3 rounded-2xl transition-all duration-300 shadow-xl disabled:opacity-50"
// // //                               style={{ background: accent.color }}
// // //                             >
// // //                               <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-0 transition-transform duration-500" />
// // //                               {topUpLoading ? (
// // //                                 <div className="w-5 h-5 rounded-full border-2 animate-spin" style={{ borderColor: `rgba(15, 23, 42, 0.4)`, borderTopColor: '#0f172a' }} />
// // //                               ) : (
// // //                                 <>
// // //                                   <span className={`relative z-10 font-black text-xs uppercase tracking-[0.15em] ${accent.btnText}`} style={{ fontFamily: "'Rajdhani', sans-serif" }}>
// // //                                     Invest Now
// // //                                   </span>
// // //                                   <ChevronRight size={16} className={`relative z-10 transition-transform group-hover/btn:translate-x-1 ${accent.btnText}`} />
// // //                                 </>
// // //                               )}
// // //                             </motion.button>
// // //                           </div>
// // //                         </div>

// // //                         {/* Dynamic Interactive Border Bottom */}
// // //                         <motion.div
// // //                           className="absolute bottom-0 left-0 h-[3px]"
// // //                           initial={{ width: '10%' }}
// // //                           whileHover={{ width: '100%', transition: { duration: 0.4 } }}
// // //                           style={{ background: `linear-gradient(90deg, transparent, ${accent.color}, transparent)` }}
// // //                         />
// // //                       </div>
// // //                     </motion.div>
// // //                   );
// // //                     })}
// // //                   </motion.div>
// // //                 )}
// // //               </AnimatePresence>
// // //             ) : (
// // //               <div className="col-span-full text-center py-24">
// // //                 <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
// // //                   style={{ background: Z.goldGlow, border: `1px solid ${Z.goldBorder}` }}>
// // //                   <Package className="w-9 h-9" style={{ color: Z.gold }} />
// // //                 </div>
// // //                 <h3 className="text-2xl font-bold text-ink mb-2" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
// // //                   No Plans Available
// // //                 </h3>
// // //                 <p style={{ color: Z.muted }}>Please check back later for investment plans.</p>
// // //               </div>
// // //             )}
// // //           </section>

// // //           <div className="text-center mt-14 pt-8" style={{ borderTop: `1px solid ${Z.line}` }}>
// // //             <p className="text-xs font-bold uppercase tracking-widest" style={{ color: Z.muted }}>
// // //               🔒 Secure & Guaranteed Returns &nbsp;|&nbsp; 💎 24/7 Customer Support &nbsp;|&nbsp; ⚡ Start Earning Today
// // //             </p>
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* ✅ tokenPrice + tokenSymbol pass to modal */}
// // //       {planConfirm && (
// // //         <UserPlanConfirmation
// // //           isclose={isclose}
// // //           plan={plan}
// // //           user_id={auth?.id}
// // //           tokenPrice={tokenPrice}
// // //           tokenSymbol={tokenSymbol}
// // //         />
// // //       )}
// // //       {entryPlanModel && (
// // //         <UserEntryFeeConfirmation isclose={isclose} user_id={auth?.id} />
// // //       )}
// // //     </>
// // //   );
// // // }

// // // // import React, { useState, useEffect, memo } from "react";
// // // // import axios from "axios";
// // // // import {
// // // //   Package, TrendingUp, Users, Zap, Wallet, Award, ChevronRight, Coins, Lock, ArrowRight, Sparkles, ShieldCheck
// // // // } from "lucide-react";
// // // // import { motion, AnimatePresence } from 'framer-motion';
// // // // import Loader from "../../components/common/Loader";
// // // // import UserPlanConfirmation from "../../components/modals/UserPlanConfirmation";
// // // // import SuccessAlert from "../../components/common/SuccessAlert";
// // // // import ErrorAlert from "../../components/common/ErrorAlert";
// // // // import UserEntryFeeConfirmation from "../../components/modals/UserEntryFeeConfirmation";
// // // // import { getAllPlans } from "../../redux/planSlice";
// // // // import { getUser } from "../../redux/userSlice";
// // // // import { clearErrors, clearMessage } from "../../redux/depositeSlice";
// // // // import { useDispatch, useSelector } from "react-redux";
// // // // import { selectUser } from "../../redux/authSlice";
// // // // import { ROOT_API } from "../../baseurl";

// // // // // ==========================================
// // // // // STYLES & CONFIGURATION
// // // // // ==========================================
// // // // const FontImport = () => (
// // // //   <style>{`
// // // //       @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Exo+2:wght@300;400;500;600;700;900&display=swap');
// // // //   `}</style>
// // // // );

// // // // const cardAccents = [
// // // //   {
// // // //     theme: 'gold',
// // // //     bgLight: 'bg-[rgba(196,166,132,0.03)]',
// // // //     borderClass: 'border-[rgba(196,166,132,0.2)] hover:border-[rgba(196,166,132,0.5)]',
// // // //     shadowHover: 'hover:shadow-[0_0_40px_rgba(196,166,132,0.15)]',
// // // //     iconBg: 'bg-[rgba(196,166,132,0.1)]',
// // // //     textPrimary: 'text-[var(--color-primary)]',
// // // //     gradientLine: 'from-transparent via-[var(--color-primary)] to-transparent',
// // // //     buttonBg: 'bg-[var(--color-primary)]',
// // // //     buttonText: 'text-slate-950'
// // // //   },
// // // //   {
// // // //     theme: 'teal',
// // // //     bgLight: 'bg-[rgba(42,109,217,0.03)]',
// // // //     borderClass: 'border-[rgba(42,109,217,0.2)] hover:border-[rgba(42,109,217,0.5)]',
// // // //     shadowHover: 'hover:shadow-[0_0_40px_rgba(42,109,217,0.15)]',
// // // //     iconBg: 'bg-[rgba(42,109,217,0.1)]',
// // // //     textPrimary: 'text-[var(--color-primary)]',
// // // //     gradientLine: 'from-transparent via-[var(--color-primary)] to-transparent',
// // // //     buttonBg: 'bg-[var(--color-primary)]',
// // // //     buttonText: 'text-[var(--color-ink)]'
// // // //   },
// // // //   {
// // // //     theme: 'silver',
// // // //     bgLight: 'bg-[rgba(192,192,192,0.03)]',
// // // //     borderClass: 'border-[rgba(192,192,192,0.2)] hover:border-[rgba(192,192,192,0.5)]',
// // // //     shadowHover: 'hover:shadow-[0_0_40px_rgba(192,192,192,0.15)]',
// // // //     iconBg: 'bg-[rgba(192,192,192,0.1)]',
// // // //     textPrimary: 'text-[var(--color-muted)]',
// // // //     gradientLine: 'from-transparent via-[var(--color-muted)] to-transparent',
// // // //     buttonBg: 'bg-[var(--color-muted)]',
// // // //     buttonText: 'text-slate-950'
// // // //   }
// // // // ];

// // // // const containerVariants = {
// // // //   hidden: { opacity: 0 },
// // // //   show: { opacity: 1, transition: { staggerChildren: 0.1 } }
// // // // };

// // // // const itemVariants = {
// // // //   hidden: { opacity: 0, y: 30, scale: 0.95 },
// // // //   show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 80, damping: 15 } }
// // // // };

// // // // // ==========================================
// // // // // PURE COMPONENT: Plan Card (Highly Responsive)
// // // // // ==========================================
// // // // const PlanCard = memo(({ p, index, tokenSymbol, tokenPrice, topUpLoading, onInvest }) => {
// // // //   const accent = cardAccents[index % cardAccents.length];
// // // //   const tokensRequired = p.monthly_price || 0;
// // // //   const dollarValue = (!tokenPrice || !tokensRequired) ? "0.00" : (parseFloat(tokensRequired) * tokenPrice).toFixed(2);

// // // //   return (
// // // //     <motion.div
// // // //       variants={itemVariants}
// // // //       whileHover={{ y: -4, transition: { duration: 0.2 } }}
// // // //       className="relative w-full group"
// // // //     >
// // // //       <div className={`relative overflow-hidden rounded-[20px] md:rounded-[24px] border backdrop-blur-xl transition-all duration-300 bg-white/[0.02] ${accent.borderClass} ${accent.shadowHover}`}>

// // // //         {/* Background Glow Orb */}
// // // //         <div className={`absolute -right-16 -top-16 md:-right-32 md:-top-32 w-64 h-64 md:w-96 md:h-96 rounded-full opacity-10 blur-[80px] md:blur-[100px] transition-opacity duration-500 group-hover:opacity-30 bg-current ${accent.textPrimary}`} />

// // // //         <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-5 md:gap-6 p-5 sm:p-6 lg:p-6">

// // // //           {/* Section 1: Icon & Name */}
// // // //           <div className="flex items-center gap-4 sm:gap-5 w-full md:w-auto md:flex-[1.2] lg:flex-1">
// // // //             <motion.div
// // // //               whileHover={{ rotate: 5, scale: 1.05 }}
// // // //               className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shrink-0 border border-white/5 relative ${accent.iconBg}`}
// // // //             >
// // // //               {index % 2 === 0 ? <Wallet className={`w-6 h-6 sm:w-7 sm:h-7 ${accent.textPrimary}`} /> : <Award className={`w-6 h-6 sm:w-7 sm:h-7 ${accent.textPrimary}`} />}
// // // //               <div className={`absolute inset-0 rounded-2xl blur-md opacity-30 ${accent.bgLight}`} />
// // // //             </motion.div>

// // // //             <div className="flex-1 min-w-0">
// // // //               <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] uppercase tracking-tight truncate font-['Rajdhani',sans-serif]">
// // // //                 {p.name || "Plan"}
// // // //               </h3>
// // // //               <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-0.5 line-clamp-2 md:line-clamp-1">
// // // //                 {p.description || "Premium investment plan with guaranteed returns."}
// // // //               </p>
// // // //             </div>
// // // //           </div>

// // // //           {/* Section 2: Stats Grid */}
// // // //           <div className="grid grid-cols-2 gap-4 w-full md:w-auto md:flex-[1.5] py-4 border-y border-white/5 md:py-0 md:border-y-0 md:border-x md:border-white/10 md:px-6 lg:px-8">
// // // //             <div className="flex flex-col justify-center">
// // // //               <div className="text-[10px] font-bold text-[var(--color-muted)] uppercase tracking-widest flex items-center gap-1.5 mb-1">
// // // //                 <TrendingUp size={12} className="text-emerald-500 shrink-0" /> <span className="truncate">Daily ROI</span>
// // // //               </div>
// // // //               <div className="text-lg sm:text-xl font-bold text-[var(--color-ink)] font-['Rajdhani',sans-serif]">
// // // //                 {p.ROI_day || 0}%
// // // //               </div>
// // // //             </div>
// // // //             <div className="flex flex-col justify-center">
// // // //               <div className="text-[10px] font-bold text-[var(--color-muted)] uppercase tracking-widest flex items-center gap-1.5 mb-1">
// // // //                 <Users size={12} className="text-amber-500 shrink-0" /> <span className="truncate">Sponsor Bonus</span>
// // // //               </div>
// // // //               <div className="text-lg sm:text-xl font-bold text-[var(--color-ink)] font-['Rajdhani',sans-serif]">
// // // //                 {p.Sponser_bonus || 0}%
// // // //               </div>
// // // //             </div>
// // // //           </div>

// // // //           {/* Section 3: Price & Action */}
// // // //           <div className="flex flex-wrap sm:flex-nowrap md:flex-col items-center sm:items-end justify-between md:justify-center w-full md:w-auto md:flex-[1] gap-4">
// // // //             <div className="text-left md:text-right flex-1 sm:flex-none">
// // // //               <div className="text-[10px] font-bold text-[var(--color-muted)] uppercase tracking-widest mb-1">Monthly Price</div>
// // // //               <div className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] flex items-baseline gap-1.5 font-['Rajdhani',sans-serif]">
// // // //                 {tokensRequired} <span className="text-xs text-amber-500 font-['Exo_2',sans-serif]">{tokenSymbol}</span>
// // // //               </div>
// // // //               <div className="text-[11px] text-[var(--color-muted)] font-medium">≈ ${dollarValue} USD</div>
// // // //             </div>

// // // //             <motion.button
// // // //               whileHover={{ scale: 1.03 }}
// // // //               whileTap={{ scale: 0.97 }}
// // // //               onClick={() => onInvest(p)}
// // // //               disabled={topUpLoading}
// // // //               className={`relative group/btn overflow-hidden flex items-center justify-center gap-2 w-full sm:w-auto md:w-full px-5 py-3 sm:px-6 rounded-xl transition-all duration-300 disabled:opacity-50 ${accent.buttonBg}`}
// // // //             >
// // // //               <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-500" />
// // // //               {topUpLoading ? (
// // // //                 <div className="w-5 h-5 rounded-full border-2 border-[rgba(15,23,42,0.4)] border-t-[#0f172a] animate-spin" />
// // // //               ) : (
// // // //                 <>
// // // //                   <span className={`relative z-10 font-bold text-[11px] sm:text-xs uppercase tracking-[0.1em] font-['Rajdhani',sans-serif] whitespace-nowrap ${accent.buttonText}`}>
// // // //                     Invest Now
// // // //                   </span>
// // // //                   <ChevronRight size={16} className={`relative z-10 transition-transform group-hover/btn:translate-x-1 shrink-0 ${accent.buttonText}`} />
// // // //                 </>
// // // //               )}
// // // //             </motion.button>
// // // //           </div>
// // // //         </div>

// // // //         {/* Dynamic Interactive Border Bottom */}
// // // //         <motion.div
// // // //           className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r ${accent.gradientLine} opacity-50`}
// // // //           initial={{ width: '0%' }}
// // // //           whileHover={{ width: '100%', opacity: 1, transition: { duration: 0.4 } }}
// // // //         />
// // // //       </div>
// // // //     </motion.div>
// // // //   );
// // // // });

// // // // // ==========================================
// // // // // MAIN COMPONENT
// // // // // ==========================================
// // // // export default function InvestmentPlans() {
// // // //   const dispatch = useDispatch();
// // // //   const { plans, loading } = useSelector((state) => state.plans);
// // // //   const { error, message, loading: topUpLoading } = useSelector((state) => state.alltopup);
// // // //   const auth = useSelector(selectUser);

// // // //   const [planConfirm, setPlanConfirm] = useState(false);
// // // //   const [plan, setPlan] = useState(null);
// // // //   const [entryPlanModel, setEntryPlanModel] = useState(false);

// // // //   // Token state
// // // //   const [tokenPrice, setTokenPrice] = useState(null);
// // // //   const [tokenSymbol, setTokenSymbol] = useState("");
// // // //   const [tokenLoading, setTokenLoading] = useState(false);

// // // //   // Envelope state
// // // //   const [stage, setStage] = useState("closed");
// // // //   const [showEnvelope, setShowEnvelope] = useState(true);

// // // //   useEffect(() => {
// // // //     dispatch(getAllPlans());
// // // //     fetchTokenPrice();
// // // //     if (auth?.id) dispatch(getUser(auth?.id));
// // // //   }, [dispatch, auth?.id]);

// // // //   useEffect(() => {
// // // //     if (error) {
// // // //       const t = setInterval(() => dispatch(clearErrors()), 3000);
// // // //       return () => clearInterval(t);
// // // //     }
// // // //   }, [error, dispatch]);

// // // //   useEffect(() => {
// // // //     if (message) {
// // // //       const t = setInterval(() => dispatch(clearMessage()), 3000);
// // // //       return () => clearInterval(t);
// // // //     }
// // // //   }, [message, dispatch]);

// // // //   const fetchTokenPrice = async () => {
// // // //     setTokenLoading(true);
// // // //     try {
// // // //       const res = await axios.get(`${ROOT_API}/api/v1/tokens`);
// // // //       const tokens = res.data.data || [];
// // // //       const active = tokens.find((t) => t.is_active === 1);
// // // //       if (active) {
// // // //         setTokenPrice(parseFloat(active.current_price));
// // // //         setTokenSymbol(active.symbol);
// // // //       } else {
// // // //         setTokenPrice(1);
// // // //         setTokenSymbol("TKN");
// // // //       }
// // // //     } catch (err) {
// // // //       setTokenPrice(1);
// // // //       setTokenSymbol("TKN");
// // // //     } finally {
// // // //       setTokenLoading(false);
// // // //     }
// // // //   };

// // // //   const handleBuyPlan = (p) => {
// // // //     setPlan(p);
// // // //     setPlanConfirm(true);
// // // //   };

// // // //   const isclose = () => {
// // // //     setPlan(null);
// // // //     setPlanConfirm(false);
// // // //     setEntryPlanModel(false);
// // // //   };

// // // //   const openEnvelope = () => {
// // // //     if (stage !== "closed") return;
// // // //     setStage("opening");
// // // //     setTimeout(() => setStage("letterOut"), 600);
// // // //     setTimeout(() => {
// // // //       setStage("revealed");
// // // //       setTimeout(() => setShowEnvelope(false), 600);
// // // //     }, 1400);
// // // //   };

// // // //   if (loading || tokenLoading) return <Loader isLoading={true} />;

// // // //   return (
// // // //     <>
// // // //       <FontImport />

// // // //       {/* Toast Notifications */}
// // // //       <div className="fixed top-24 right-4 z-50 flex flex-col gap-2 pointer-events-none px-4 max-w-full">
// // // //         <AnimatePresence>
// // // //             {message && (
// // // //                 <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 50 }}>
// // // //                     <SuccessAlert message={message} />
// // // //                 </motion.div>
// // // //             )}
// // // //             {error && (
// // // //                 <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 50 }}>
// // // //                     <ErrorAlert error={error} />
// // // //                 </motion.div>
// // // //             )}
// // // //         </AnimatePresence>
// // // //       </div>

// // // //       <div className="min-h-screen relative font-['Exo_2',sans-serif] text-[var(--color-ink)] bg-[var(--color-abyss)] overflow-hidden">

// // // //         {/* Animated Background Mesh */}
// // // //         <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
// // // //             <div className="absolute top-[-10%] left-[-10%] w-[60%] sm:w-[40%] h-[40%] rounded-full bg-[rgba(46,92,255,0.15)] blur-[100px] sm:blur-[120px]" />
// // // //             <div className="absolute bottom-[-10%] right-[-10%] w-[70%] sm:w-[50%] h-[50%] rounded-full bg-[rgba(196,166,132,0.1)] blur-[120px] sm:blur-[150px]" />
// // // //             <div className="absolute top-[40%] left-[30%] w-[40%] sm:w-[30%] h-[30%] rounded-full bg-[rgba(0,224,198,0.05)] blur-[80px] sm:blur-[100px]" />
// // // //         </div>

// // // //         <div className="relative z-10 max-w-6xl mx-auto px-4 py-10 md:py-16 lg:py-20">

// // // //           {/* Header Section */}
// // // //           <div className="text-center mb-12 sm:mb-16">
// // // //             <motion.div
// // // //                 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
// // // //                 className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 rounded-full mb-5 sm:mb-6 bg-[rgba(46,92,255,0.08)] border border-[rgba(46,92,255,0.2)] backdrop-blur-md"
// // // //             >
// // // //               <Sparkles className="w-3.5 h-3.5 text-[var(--color-primary)]" />
// // // //               <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
// // // //                 Exclusive Vault Access
// // // //               </span>
// // // //             </motion.div>

// // // //             <motion.h1
// // // //                 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
// // // //                 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 font-['Rajdhani',sans-serif] tracking-tight leading-tight px-2"
// // // //             >
// // // //               <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Unlock Your</span>{" "}
// // // //               <br className="block sm:hidden" />
// // // //               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[#8ca8ff]">Potential</span>
// // // //             </motion.h1>

// // // //             <motion.p
// // // //                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
// // // //                 className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-6 sm:mb-8 text-[var(--color-muted)] leading-relaxed px-4"
// // // //             >
// // // //               Select a tier that aligns with your financial vision. Secure your assets in our automated vaults and let your portfolio thrive.
// // // //             </motion.p>

// // // //             {/* Token Badge */}
// // // //             {tokenPrice && (
// // // //               <motion.div
// // // //                 initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 }}
// // // //                 className="inline-flex items-center gap-3 px-4 py-2 sm:px-5 sm:py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg shadow-xl"
// // // //               >
// // // //                 <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[rgba(0,224,198,0.15)] flex items-center justify-center shrink-0">
// // // //                     <Coins className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--color-accent)]" />
// // // //                 </div>
// // // //                 <div className="flex flex-col text-left">
// // // //                     <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[var(--color-muted)] font-bold leading-tight">Current Rate</span>
// // // //                     <span className="text-xs sm:text-sm font-bold text-white leading-tight">1 {tokenSymbol} = ${tokenPrice}</span>
// // // //                 </div>
// // // //               </motion.div>
// // // //             )}
// // // //           </div>

// // // //           {/* Stats Bar (Glassmorphism) */}
// // // //           <motion.div
// // // //             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
// // // //             className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-12 sm:mb-16"
// // // //           >
// // // //             {[
// // // //               { label: "Active Plans", value: plans?.length || 0, icon: Package },
// // // //               { label: "Support", value: "24/7", icon: ShieldCheck },
// // // //               { label: "Security", value: "100%", icon: Lock },
// // // //               { label: "Payouts", value: "Instant", icon: Zap },
// // // //             ].map((s, i) => (
// // // //               <div key={i} className="flex flex-col items-center justify-center p-4 sm:p-5 rounded-2xl sm:rounded-[20px] bg-white/[0.02] border border-white/5 backdrop-blur-md transition-all hover:bg-white/[0.04]">
// // // //                 <s.icon className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--color-primary)] mb-2 sm:mb-3 opacity-80" />
// // // //                 <div className="text-xl sm:text-2xl font-bold mb-0.5 sm:mb-1 text-white font-['Rajdhani',sans-serif]">{s.value}</div>
// // // //                 <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted)] text-center">{s.label}</div>
// // // //               </div>
// // // //             ))}
// // // //           </motion.div>

// // // //           {/* Content Area */}
// // // //           {plans && plans.length > 0 ? (
// // // //             <div className="relative min-h-[350px] sm:min-h-[400px] flex justify-center">

// // // //               {/* The Envelope / Vault Reveal */}
// // // //               <AnimatePresence>
// // // //                 {showEnvelope && (
// // // //                   <motion.div
// // // //                     exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
// // // //                     transition={{ duration: 0.5 }}
// // // //                     className="absolute inset-0 flex flex-col items-center justify-center z-30"
// // // //                   >
// // // //                     <motion.div
// // // //                       animate={stage === "closed" ? { y: [0, -10, 0] } : { y: 0 }}
// // // //                       transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
// // // //                       className="relative w-full max-w-[280px] sm:max-w-xs h-48 sm:h-52 rounded-3xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)] bg-gradient-to-br from-[var(--color-navy)] to-[var(--color-abyss)] backdrop-blur-xl"
// // // //                     >
// // // //                       {/* Inner glowing core */}
// // // //                       <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_50%_50%,rgba(46,92,255,0.1),transparent)]" />

// // // //                       {/* Pocket Seam */}
// // // //                       <div className="absolute inset-x-0 bottom-0 h-full bg-black/30 z-[1] [clip-path:polygon(0_100%,_50%_45%,_100%_100%)] rounded-b-3xl" />

// // // //                       {/* Letter / Hologram sliding out */}
// // // //                       <div className={`absolute left-1/2 top-6 w-[80%] max-w-[256px] rounded-2xl border flex flex-col items-center justify-center gap-2 sm:gap-3 py-6 sm:py-8 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] bg-[var(--color-abyss)] border-[var(--color-primary)] shadow-[0_0_30px_rgba(46,92,255,0.2)] z-[5] ${
// // // //                           stage === "closed" || stage === "opening"
// // // //                             ? "-translate-x-1/2 translate-y-[20px] scale-[0.8] opacity-0"
// // // //                             : "-translate-x-1/2 -translate-y-[60px] scale-100 opacity-100"
// // // //                         }`}
// // // //                       >
// // // //                         <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 text-[var(--color-primary)]" />
// // // //                         <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white font-['Rajdhani',sans-serif] text-center">
// // // //                           Access Granted
// // // //                         </p>
// // // //                       </div>

// // // //                       {/* Top Flap */}
// // // //                       <div className={`absolute inset-x-0 top-0 transition-all duration-700 ease-in-out h-[60%] origin-top z-[10] ${
// // // //                           stage === "closed" ? "translate-y-0 rotate-0 opacity-100" : "-translate-y-[20px] -rotate-[10deg] opacity-0"
// // // //                         }`}
// // // //                       >
// // // //                         <div className="w-full h-full bg-gradient-to-b from-[var(--color-primary)] to-[#1e3a8a] [clip-path:polygon(0_0,_100%_0,_50%_100%)] rounded-t-3xl border-t border-white/20" />
// // // //                       </div>

// // // //                       {/* Sparkles */}
// // // //                       {stage === "opening" &&
// // // //                         [...Array(8)].map((_, i) => {
// // // //                           const angle = (i / 8) * Math.PI * 2;
// // // //                           return (
// // // //                             <motion.span
// // // //                               key={i}
// // // //                               initial={{ scale: 1, opacity: 1, x: 0, y: 0 }}
// // // //                               animate={{ scale: 0, opacity: 0, x: Math.cos(angle) * 70, y: Math.sin(angle) * 70 }}
// // // //                               transition={{ duration: 0.8, ease: "easeOut" }}
// // // //                               className="absolute left-1/2 top-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[var(--color-primary)] z-[25] shadow-[0_0_10px_var(--color-primary)]"
// // // //                             />
// // // //                           );
// // // //                         })}

// // // //                       {/* Wax Seal / Trigger */}
// // // //                       <motion.button
// // // //                         onClick={openEnvelope}
// // // //                         animate={stage === "closed" ? { boxShadow: ['0 0 0 0 rgba(46,92,255,0.4)', '0 0 0 12px rgba(46,92,255,0)', '0 0 0 0 rgba(46,92,255,0)'] } : {}}
// // // //                         transition={{ duration: 2, repeat: Infinity }}
// // // //                         className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-300 border-2 border-white/20 bg-gradient-to-br from-[#2e5cff] to-[#0b2d6b] z-[20] shadow-xl ${
// // // //                           stage === "closed" ? "cursor-pointer opacity-100 pointer-events-auto hover:scale-110" : "opacity-0 scale-50 pointer-events-none"
// // // //                         }`}
// // // //                       >
// // // //                         <Lock className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
// // // //                       </motion.button>
// // // //                     </motion.div>

// // // //                     <button
// // // //                       onClick={openEnvelope}
// // // //                       disabled={stage !== "closed"}
// // // //                       className="mt-10 sm:mt-12 flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.15em] transition-all duration-300 disabled:opacity-0 text-[var(--color-primary)] hover:text-white"
// // // //                     >
// // // //                       {stage === "closed" ? "Tap to unlock your plans" : "Decyphering..."}
// // // //                       {stage === "closed" && <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
// // // //                     </button>
// // // //                   </motion.div>
// // // //                 )}
// // // //               </AnimatePresence>

// // // //               {/* The Plans Grid */}
// // // //               <div className={`w-full transition-all duration-1000 ${stage === "revealed" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12 pointer-events-none absolute"}`}>
// // // //                 <motion.div
// // // //                   variants={containerVariants}
// // // //                   initial="hidden"
// // // //                   animate={stage === "revealed" ? "show" : "hidden"}
// // // //                   className="flex flex-col gap-4 sm:gap-5 w-full"
// // // //                 >
// // // //                   {plans.map((p, index) => (
// // // //                     <PlanCard
// // // //                         key={p.id}
// // // //                         p={p}
// // // //                         index={index}
// // // //                         tokenSymbol={tokenSymbol}
// // // //                         tokenPrice={tokenPrice}
// // // //                         topUpLoading={topUpLoading}
// // // //                         onInvest={handleBuyPlan}
// // // //                     />
// // // //                   ))}
// // // //                 </motion.div>
// // // //               </div>

// // // //             </div>
// // // //           ) : (
// // // //             <motion.div
// // // //                 initial={{ opacity: 0 }} animate={{ opacity: 1 }}
// // // //                 className="w-full text-center py-20 sm:py-24 px-4 bg-white/[0.02] border border-white/5 rounded-3xl backdrop-blur-sm"
// // // //             >
// // // //               <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full mb-5 sm:mb-6 bg-[rgba(46,92,255,0.05)] border border-[rgba(46,92,255,0.2)]">
// // // //                 <Package className="w-8 h-8 sm:w-10 sm:h-10 text-[var(--color-primary)] opacity-50" />
// // // //               </div>
// // // //               <h3 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-3 text-white font-['Rajdhani',sans-serif]">
// // // //                 Vaults are Empty
// // // //               </h3>
// // // //               <p className="text-sm sm:text-base text-[var(--color-muted)] max-w-sm mx-auto">
// // // //                 There are currently no active investment plans available. Please check back later.
// // // //               </p>
// // // //             </motion.div>
// // // //           )}

// // // //           <div className="text-center mt-16 sm:mt-20 pt-6 sm:pt-8 border-t border-white/10 px-4">
// // // //             <p className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.2em] text-[var(--color-muted)] opacity-60 flex flex-wrap justify-center gap-x-2 gap-y-1">
// // // //               <span>Secured by Smart Contracts</span>
// // // //               <span className="hidden sm:inline">•</span>
// // // //               <span>24/7 Global Support</span>
// // // //               <span className="hidden sm:inline">•</span>
// // // //               <span>Instant Settlements</span>
// // // //             </p>
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {/* Plan Modals */}
// // // //       {planConfirm && (
// // // //         <UserPlanConfirmation
// // // //           isclose={isclose}
// // // //           plan={plan}
// // // //           user_id={auth?.id}
// // // //           tokenPrice={tokenPrice}
// // // //           tokenSymbol={tokenSymbol}
// // // //         />
// // // //       )}
// // // //       {entryPlanModel && (
// // // //         <UserEntryFeeConfirmation isclose={isclose} user_id={auth?.id} />
// // // //       )}
// // // //     </>
// // // //   );
// // // // }

// // import { useState, useEffect } from "react";
// // import axios from "axios";
// // import { Package, Zap, ChevronRight, Coins, Wallet } from "lucide-react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import Loader from "../../components/common/Loader";
// // import UserPlanConfirmation from "../../components/modals/UserPlanConfirmation";
// // import SuccessAlert from "../../components/common/SuccessAlert";
// // import ErrorAlert from "../../components/common/ErrorAlert";
// // import UserEntryFeeConfirmation from "../../components/modals/UserEntryFeeConfirmation";
// // import { getAllPlans } from "../../redux/planSlice";
// // import { getUser } from "../../redux/userSlice";
// // import { clearErrors, clearMessage } from "../../redux/depositeSlice";
// // import { useDispatch, useSelector } from "react-redux";
// // import { selectUser } from "../../redux/authSlice";
// // import { ROOT_API } from "../../baseurl";

// // const Z = {
// //   gold: "var(--color-primary)",
// //   goldGlow: "rgba(46,92,255,0.15)",
// //   goldBorder: "var(--color-border-subtle)",
// //   navyLight: "var(--color-primary)",
// //   teal: "var(--color-accent)",
// //   tealGlow: "rgba(0,224,198,0.14)",
// //   tealBorder: "var(--color-border-subtle)",
// //   bg: "var(--color-abyss)",
// //   surface: "var(--color-navy)",
// //   surface2: "var(--color-abyss)",
// //   line: "var(--color-border-subtle)",
// //   muted: "var(--color-muted)",
// //   text: "var(--color-ink)",
// // };

// // const GlobalStyle = () => (
// //   <style>{`
// //       @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Exo+2:wght@300;400;500;600;700;900&display=swap');
// //       .mw-root * { box-sizing: border-box; }
// //       .mw-root { font-family: 'Exo 2', sans-serif; }
// //       .mw-hex {
// //         background-image:
// //           radial-gradient(circle at 15% 25%, rgba(11,45,107,0.15) 0%, transparent 55%),
// //           radial-gradient(circle at 85% 75%, rgba(42,109,217,0.05) 0%, transparent 50%),
// //           url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='64'%3E%3Cpolygon points='28,2 54,16 54,48 28,62 2,48 2,16' fill='none' stroke='rgba(11,45,107,0.03)' stroke-width='1'/%3E%3C/svg%3E");
// //       }
// //       .mw-pulse { animation: pulse 2s ease-in-out infinite; }
// //       @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.4;} }
// //     `}</style>
// // );

// // const itemVariants = {
// //   hidden: { opacity: 0, y: 15 },
// //   show: {
// //     opacity: 1,
// //     y: 0,
// //     transition: { type: "spring", stiffness: 100, damping: 15 },
// //   },
// // };

// // export default function InvestmentPlans() {
// //   const dispatch = useDispatch();
// //   const { plans, loading } = useSelector((state) => state.plans);
// //   const {
// //     error,
// //     message,
// //     loading: topUpLoading,
// //   } = useSelector((state) => state.alltopup);
// //   const auth = useSelector(selectUser);

// //   const [planConfirm, setPlanConfirm] = useState(false);
// //   const [plan, setPlan] = useState(null);
// //   const [entryPlanModel, setEntryPlanModel] = useState(false);

// //   // Token state
// //   const [tokenPrice, setTokenPrice] = useState(null);
// //   const [tokenSymbol, setTokenSymbol] = useState("");
// //   const [tokenLoading, setTokenLoading] = useState(false);

// //   useEffect(() => {
// //     dispatch(getAllPlans());
// //     fetchTokenPrice();
// //     if (auth?.id) dispatch(getUser(auth?.id));
// //   }, [dispatch, auth?.id]);

// //   useEffect(() => {
// //     if (error) {
// //       const t = setInterval(() => dispatch(clearErrors()), 3000);
// //       return () => clearInterval(t);
// //     }
// //   }, [error, dispatch]);

// //   useEffect(() => {
// //     if (message) {
// //       const t = setInterval(() => dispatch(clearMessage()), 3000);
// //       return () => clearInterval(t);
// //     }
// //   }, [message, dispatch]);

// //   const fetchTokenPrice = async () => {
// //     setTokenLoading(true);
// //     try {
// //       const res = await axios.get(`${ROOT_API}/api/v1/tokens`);
// //       const tokens = res.data.data || [];
// //       const active = tokens.find((t) => t.is_active === 1);
// //       if (active) {
// //         setTokenPrice(parseFloat(active.current_price));
// //         setTokenSymbol(active.symbol);
// //       } else {
// //         setTokenPrice(1);
// //         setTokenSymbol("TKN");
// //       }
// //     } catch (err) {
// //       console.error("Token fetch error:", err);
// //       setTokenPrice(1);
// //       setTokenSymbol("TKN");
// //     } finally {
// //       setTokenLoading(false);
// //     }
// //   };

// //   const tokensToDollar = (tokens) => {
// //     if (!tokenPrice || !tokens) return "0.00";
// //     return (parseFloat(tokens) * tokenPrice).toFixed(2);
// //   };

// //   function handleBuyPlan(p) {
// //     setPlan(p);
// //     setPlanConfirm(true);
// //   }
// //   function isclose() {
// //     setPlan(null);
// //     setPlanConfirm(false);
// //     setEntryPlanModel(false);
// //   }

// //   if (loading || tokenLoading) return <Loader isLoading={true} />;

// //   return (
// //     <>
// //       <GlobalStyle />
// //       {message && <SuccessAlert message={message} />}
// //       {error && <ErrorAlert error={error} />}

// //       <div
// //         className="mw-root mw-hex min-h-screen"
// //         style={{ background: Z.bg, color: Z.text }}
// //       >
// //         <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
// //           {/* Compact Header */}
// //           <div
// //             className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4 border-b pb-6"
// //             style={{ borderColor: Z.line }}
// //           >
// //             <div>
// //               <h1
// //                 className="text-3xl md:text-4xl font-black mb-1 leading-none uppercase"
// //                 style={{ fontFamily: "'Rajdhani', sans-serif" }}
// //               >
// //                 <span style={{ color: "var(--color-primary)" }}>Stack</span>{" "}
// //                 <span style={{ color: Z.gold }}>Plans</span>
// //               </h1>
// //               <p className="text-sm" style={{ color: Z.muted }}>
// //                 Select your preferred tier and start earning today.
// //               </p>
// //             </div>

// //             <div className="flex flex-col md:flex-row items-center gap-4">
// //                           {tokenPrice && (
// //               <div
// //                 className="inline-flex items-center gap-2 px-4 py-2 rounded-xl"
// //                 style={{
// //                   background: Z.tealGlow,
// //                   border: `1px solid ${Z.tealBorder}`,
// //                 }}
// //               >
// //                 <Coins className="w-4 h-4" style={{ color: Z.teal }} />
// //                 <span className="text-sm font-bold" style={{ color: Z.teal }}>
// //                   1 {tokenSymbol} = ${tokenPrice}
// //                 </span>
// //                 <span
// //                   className="mw-pulse w-1.5 h-1.5 rounded-full inline-block"
// //                   style={{ background: Z.teal }}
// //                 />
// //               </div>
// //             )}
// //             <button
// //               onClick={() => handleBuyPlan(p)}
// //               disabled={topUpLoading}
// //               className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm uppercase tracking-wider transition-all hover:opacity-90 disabled:opacity-50"
// //               style={{
// //                 background: Z.gold,
// //                 color: "var(--color-abyss)",
// //                 fontFamily: "'Rajdhani', sans-serif",
// //               }}
// //             >
// //               {topUpLoading ? (
// //                 <div className="w-4 h-4 rounded-full border-2 animate-spin border-black/20 border-t-black" />
// //               ) : (
// //                 <>
// //                   Stack Now
// //                   <Zap size={14} />
// //                 </>
// //               )}
// //             </button>
// //             </div>
// //           </div>

// //           {/* Compact Plans List */}
// //           {/* <div className="flex flex-col gap-4">
// //             {plans && plans.length > 0 ? (
// //               <AnimatePresence>
// //                 {plans.map((p, index) => {
// //                   const tokensRequired = p.monthly_price || 0;
// //                   const dollarValue = tokensToDollar(tokensRequired);

// //                   return (
// //                     <motion.div
// //                       key={p.id}
// //                       variants={itemVariants}
// //                       initial="hidden"
// //                       animate="show"
// //                       transition={{ delay: index * 0.05 }}
// //                       className="group flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl border transition-all duration-300 hover:scale-[1.01]"
// //                       style={{
// //                         background: `linear-gradient(145deg, ${Z.surface2}, ${Z.surface})`,
// //                         borderColor: 'rgba(255,255,255,0.05)'
// //                       }}
// //                     >
// //                       <div className="flex items-center gap-4 w-full md:w-auto">
// //                         <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-500/10 border border-blue-500/20 shrink-0">
// //                           <Wallet className="w-6 h-6 text-blue-500" />
// //                         </div>
// //                         <div>
// //                           <h3 className="text-lg font-black text-ink uppercase tracking-tight" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
// //                             {p.name || "Plan"}
// //                           </h3>
// //                           <div className="flex items-center gap-3 text-sm">
// //                             <span className="font-bold text-blue-400">{tokensRequired} {tokenSymbol}</span>
// //                             <span style={{ color: Z.muted }}>≈ ${dollarValue}</span>
// //                           </div>
// //                         </div>
// //                       </div>
// //                       <button
// //                         onClick={() => handleBuyPlan(p)}
// //                         disabled={topUpLoading}
// //                         className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm uppercase tracking-wider transition-all hover:opacity-90 disabled:opacity-50"
// //                         style={{ background: Z.gold, color: "var(--color-abyss)", fontFamily: "'Rajdhani', sans-serif" }}
// //                       >
// //                         {topUpLoading ? (
// //                           <div className="w-4 h-4 rounded-full border-2 animate-spin border-black/20 border-t-black" />
// //                         ) : (
// //                           <>
// //                             Stack Now
// //                             <Zap size={14} />
// //                           </>
// //                         )}
// //                       </button>
// //                     </motion.div>
// //                   );
// //                 })}
// //               </AnimatePresence>
// //             ) : (
// //               <div className="text-center py-16 rounded-2xl border" style={{ borderColor: Z.line, background: Z.surface2 }}>
// //                 <Package className="w-8 h-8 mx-auto mb-3 opacity-50" style={{ color: Z.gold }} />
// //                 <h3 className="text-lg font-bold text-ink mb-1">No Plans Available</h3>
// //                 <p className="text-sm" style={{ color: Z.muted }}>Check back later for new stacking opportunities.</p>
// //               </div>
// //             )}
// //           </div> */}
// //         </div>
// //       </div>

// //       {planConfirm && (
// //         <UserPlanConfirmation
// //           isclose={isclose}
// //           plan={plan}
// //           user_id={auth?.id}
// //           tokenPrice={tokenPrice}
// //           tokenSymbol={tokenSymbol}
// //         />
// //       )}
// //       {entryPlanModel && (
// //         <UserEntryFeeConfirmation isclose={isclose} user_id={auth?.id} />
// //       )}
// //     </>
// //   );
// // }
