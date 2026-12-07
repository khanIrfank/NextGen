// import {
//   addROIWithdrawal,
//   getAllWithdrawalByid,
//   roiConfirm,
//   roiRaw,
// } from "../../redux/withdrawalSlice";
// import React, { useState, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import Spinner from "../common/Spinner";
// import { getMyProfile } from "../../redux/userSlice";
// import axios from "axios";
// import {
//   sendOTP,
//   verifyOTP,
//   clearOtpErrors,
//   clearOtpMessage,
//   resetOtpState,
// } from "../../redux/otpSlice";
// import { ROOT_API } from "../../baseurl";
// import { ethers } from "ethers";
// import { useAppKitProvider } from "@reown/appkit/react";
// import toast from "react-hot-toast";
// import MiracleWorldLoader from "../common/LoaderModal";

// export default function RewardWithdrawal({ openModel, modelClose }) {
//   const dispatch = useDispatch();
//   const { auth } = useSelector((state) => state.auth);
//   const { singleWithdrawal } = useSelector((state) => state.allwithdrawal);
//   const {
//     loading,
//     success,
//     error: otpErr,
//     message,
//   } = useSelector((state) => state.otp);
//   const { myprofile: singleuser } = useSelector((state) => state.users);

//   const withdrawalState = useSelector(
//     (state) => state.withdrawal || state.allwithdrawal || state.staff || {},
//   );
//   const withdrawalError = withdrawalState.error;
//   const withdrawalLoading = withdrawalState.loading;
//   const withdrawalMessage = withdrawalState.message;

//   const { walletProvider } = useAppKitProvider("eip155");

//   const [values, setValues] = useState({});
//   const [isOTPRequested, setIsOTPRequested] = useState(false);
//   const [otp, setOtp] = useState("");
//   const [maxAmount, setMaxAmount] = useState(0);
//   const [agreeToBep20, setAgreeToBep20] = useState(false);
//   const [bep20Address, setBep20Address] = useState("");
//   const [hasPendingWithdrawal, setHasPendingWithdrawal] = useState(false);
//   const [tokenPrice, setTokenPrice] = useState(null);
//   const [tokenSymbol, setTokenSymbol] = useState("");
//   const [focus, setFocus] = useState({});
//   const [tokenLoading, setTokenLoading] = useState(true);

//   const [roiLoading, setRoiLoading] = useState(false);

//   // Monday withdrawal restriction
//   const today = new Date();
//   const dayOfWeek = today.getDay();
//   const isAllowedDate = true; // 1 = Monday

//   const maxTokens = maxAmount;
//   const dollarValue = tokenPrice ? (maxAmount / tokenPrice).toFixed(2) : "0.00";

//   const tokensToDollar = (tokens) => {
//     if (!tokenPrice || !tokens || isNaN(parseFloat(tokens))) return null;
//     return (parseFloat(tokens) * tokenPrice).toFixed(2);
//   };

//   const dollarEquivalent = tokensToDollar(values.amount);

//   useEffect(() => {
//     const fetchTokenPrice = async () => {
//       setTokenLoading(true);
//       try {
//         const res = await axios.get(`${ROOT_API}/api/v1/tokens`);
//         const tokens = res.data.data || [];
//         const activeToken = tokens.find((t) => t.is_active === 1);
//         if (activeToken) {
//           setTokenPrice(parseFloat(activeToken.current_price));
//           setTokenSymbol(activeToken.symbol);
//         }
//       } catch (e) {
//         console.error("Token fetch error:", e);
//       } finally {
//         setTokenLoading(false);
//       }
//     };
//     fetchTokenPrice();
//   }, []);

//   useEffect(() => {
//     dispatch(getMyProfile());
//     dispatch(getAllWithdrawalByid());
//     if (otpErr) {
//       const t = setTimeout(() => dispatch(clearOtpErrors()), 3000);
//       return () => clearTimeout(t);
//     }
//     if (success) {
//       const t = setTimeout(() => dispatch(clearOtpMessage()), 3000);
//       return () => clearTimeout(t);
//     }
//   }, [dispatch, otpErr, success]);

//   useEffect(() => {
//     if (singleuser) {
//       const reward = parseFloat(singleuser?.reward) || 0;
//       setMaxAmount(reward);
//       const wa = singleuser?.wallet_address || singleuser?.bep20 || "";
//       if (wa) setBep20Address(wa);
//     }
//     if (Array.isArray(singleWithdrawal)) {
//       setHasPendingWithdrawal(
//         singleWithdrawal.some(
//           (w) =>
//             w.status === "pending" &&
//             (w.type === "ROI" || w.type === "working"),
//         ),
//       );
//     }
//   }, [singleuser, singleWithdrawal]);

//   useEffect(() => {
//     if (!openModel) {
//       setIsOTPRequested(false);
//       setOtp("");
//       setValues({});
//       setAgreeToBep20(false);
//       setBep20Address("");
//       dispatch(resetOtpState());
//     }
//   }, [openModel, dispatch]);

//   const isReady =
//     values.amount &&
//     agreeToBep20 &&
//     bep20Address &&
//     parseFloat(values.amount) >= 10 &&
//     parseFloat(values.amount) <= maxTokens &&
//     isAllowedDate &&
//     maxAmount > 0 &&
//     tokenPrice > 0 &&
//     !loading &&
//     !hasPendingWithdrawal &&
//     !tokenLoading;

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setValues((p) => ({ ...p, [name]: value }));
//   };

//   const handleOTPChange = (e) => {
//     const v = e.target.value.replace(/\D/g, "");
//     if (v.length <= 6) setOtp(v);
//   };

//   const requestOTP = async () => {
//     if (hasPendingWithdrawal) {
//       alert("You have a pending withdrawal. Please wait.");
//       return;
//     }
//     if (!isAllowedDate) {
//       alert("Withdrawals are only allowed on Monday.");
//       return;
//     }
//     try {
//       const result = await dispatch(
//         sendOTP({ userId: auth?.id, email: singleuser?.email }),
//       );
//       if (result.meta.requestStatus === "fulfilled") setIsOTPRequested(true);
//     } catch (e) {
//       console.error("❌ ROI - Failed to send OTP:", e);
//     }
//   };

//   // Helper: pull the real backend message out of whatever shape
//   // the thunk / axios error comes back as.
//   const extractErrorMessage = (e) => {
//     return (
//       (typeof e === "string" ? e : null) || // withdrawalSlice rejectWithValue(string) -> most common case here
//       e?.response?.data?.message || // raw (unhandled) axios error
//       e?.message || // rejectWithValue(error.response.data) -> {success:false, message:"..."}
//       e?.error || // some slices reject with {error: "..."}
//       "Error occurred"
//     );
//   };

//   const verifyAndSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const result = await dispatch(verifyOTP({ userId: auth?.id, otp }));
//       if (result.meta.requestStatus === "fulfilled") {
//         const allValues = {
//           ...values,
//           bep20usdt: bep20Address,
//           user_id: auth?.id,
//           type: "ROI",
//           income_type: "non_working",
//         };

//         setRoiLoading(true);

//         let roiraw;
//         try {
//           roiraw = await dispatch(
//             roiRaw({ values: { type: "rewards", amount: values.amount } }),
//           ).unwrap();
//         } catch (rawErr) {
//           console.error("❌ ROI - raw txn error:", rawErr);
//           toast.error(extractErrorMessage(rawErr));
//           setRoiLoading(false);
//           return;
//         }

//         const provider = new ethers.BrowserProvider(walletProvider);
//         const signer = await provider.getSigner();
//         const rawTxn = await signer.sendTransaction({
//           to: roiraw?.rawTransaction?.to,
//           from: roiraw?.rawTransaction?.from,
//           data: roiraw?.rawTransaction?.data,
//           value: roiraw?.rawTransaction?.value,
//         });

//         await rawTxn.wait();

//         try {
//           await dispatch(
//             roiConfirm({
//               values: {
//                 type: "rewards",
//                 txn_hash: rawTxn.hash,
//                 amount: values.amount,
//                 stakeId: roiraw?.stakeId,
//               },
//             }),
//           ).unwrap();
//         } catch (confirmErr) {
//           console.error("❌ ROI - confirm error:", confirmErr);
//           toast.error(extractErrorMessage(confirmErr));
//           setRoiLoading(false);
//           return;
//         }

//         modelClose();
//         setOtp("");
//         setIsOTPRequested(false);
//         setValues({});
//         setAgreeToBep20(false);
//         setBep20Address("");
//         setRoiLoading(false);
//         toast.success("Transaction Successful");
//       }
//     } catch (e) {
//       console.error("❌ ROI - An error occurred:", e);
//       toast.error(extractErrorMessage(e));
//       setRoiLoading(false);
//     }
//   };

//   const getButtonLabel = () => {
//     if (loading) return <Spinner />;
//     if (hasPendingWithdrawal) return "Pending Withdrawal Exists";
//     if (maxAmount <= 0) return "No Amount Available";
//     if (tokenLoading) return "Loading Token Price...";
//     if (!isAllowedDate) return "Only Allowed on Monday";
//     return "Request OTP →";
//   };

//   return (
//     <>
//       {roiLoading && <MiracleWorldLoader isLoading={true} />}

//       {/* Side-Slide Drawer */}
//       <div
//         className={`fixed inset-0 z-50 bg-[var(--color-bg)]/30 backdrop-blur-sm transition-opacity duration-300 flex justify-end items-stretch ${openModel ? 'opacity-100' : 'opacity-0 pointer-events-none'
//           }`}
//         onClick={(e) => {
//           if (e.target === e.currentTarget) {
//             modelClose();
//           }
//         }}
//       >
//         <div
//           className={`relative w-full max-w-md bg-[var(--color-surface)] border-l border-[var(--color-primary)]/30 rounded-l-[2.5rem] shadow-[-25px_0_60px_-10px_rgba(0,153,255,0.35),-10px_0_20px_-5px_rgba(0,224,198,0.2)] transform transition-transform duration-300 ease-out h-full flex flex-col overflow-hidden ${openModel ? 'translate-x-0' : 'translate-x-full'
//             }`}
//         >
//           {/* Ambient Right-Side Gradient Glows */}
//           <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br from-[var(--color-primary)]/20 via-blue-500/10 to-transparent blur-3xl z-0" />
//           <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-tl from-user-cobalt/20 via-[var(--color-accent)]/10 to-transparent blur-3xl z-0" />
//           {/* Left Border Gradient Accent Line */}
//           <div className="pointer-events-none absolute top-0 left-0 bottom-0 w-[3px] bg-gradient-to-b from-[var(--color-primary)] via-user-champagne-gold/70 to-[var(--color-primary)]/30 z-20" />

//           {/* Header */}
//           <div className="px-6 py-5 border-b border-[var(--color-primary)]/10 flex items-center justify-between shrink-0 relative z-10">
//             <div className="flex items-center space-x-3">
//               <div className="w-10 h-10 rounded-xl bg-user-cobalt/10 text-[var(--color-primary)] flex items-center justify-center text-lg font-bold">
//                 🎁
//               </div>
//               <div>
//                 <h3 className="text-lg font-black uppercase tracking-wider font-['Rajdhani',sans-serif] text-[var(--color-ink)]">
//                   Rewards Withdrawal
//                 </h3>
//                 <p className="text-[11px] text-[var(--color-primary)] tracking-[3px] uppercase opacity-80">
//                   SECURE TRANSACTION
//                 </p>
//               </div>
//             </div>
//             <button
//               onClick={modelClose}
//               className="w-10 h-10 flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-bg)]/40 rounded-xl transition-colors font-bold text-xl"
//             >
//               ✕
//             </button>
//           </div>

//           {/* Body */}
//           <div className="px-6 py-3 space-y-2 overflow-y-auto flex-1 relative z-10">
//             {/* Alerts */}
//             {message && (
//               <div className="bg-[var(--color-success-bg)] border border-[var(--color-success)] rounded-xl p-4">
//                 <p className="text-sm text-[var(--color-primary)] m-0">{message}</p>
//               </div>
//             )}
//             {withdrawalMessage && (
//               <div className="bg-[var(--color-success-bg)] border border-[var(--color-success)] rounded-xl p-4">
//                 <p className="text-sm text-[var(--color-primary)] m-0">{withdrawalMessage}</p>
//               </div>
//             )}
//             {otpErr && (
//               <div className="bg-[var(--color-error)]/10 border border-[var(--color-error)]/30 rounded-xl p-4">
//                 <p className="text-sm text-[var(--color-error)] m-0">{otpErr}</p>
//               </div>
//             )}
//             {withdrawalError && (
//               <div className="bg-[var(--color-error)]/10 border border-[var(--color-error)]/30 rounded-xl p-4">
//                 <p className="text-sm text-[var(--color-error)] m-0">{withdrawalError}</p>
//               </div>
//             )}
//             {hasPendingWithdrawal && (
//               <div className="bg-[var(--color-warning-bg)] border border-[var(--color-warning)] rounded-xl p-4 flex gap-3 items-start">
//                 <svg className="w-5 h-5 text-[var(--color-warning)] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//                 </svg>
//                 <div>
//                   <h4 className="text-[13px] font-bold text-[var(--color-warning)] m-0">Pending Withdrawal</h4>
//                   <p className="text-xs text-[var(--color-muted)] mt-1 leading-relaxed">
//                     Please wait for your existing request to be processed.
//                   </p>
//                 </div>
//               </div>
//             )}

//             {/* Date restriction alert */}
//             {!isAllowedDate && (
//               <div className="bg-[var(--color-warning-bg)] border border-[var(--color-warning)] rounded-xl p-4 flex gap-3 items-start">
//                 <svg className="w-5 h-5 text-[var(--color-warning)] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//                 </svg>
//                 <div>
//                   <h4 className="text-[13px] font-bold text-[var(--color-warning)] m-0">Monday Only</h4>
//                   <p className="text-xs text-[var(--color-muted)] mt-1 leading-relaxed">
//                     Rewards withdrawals are only allowed on <span className="text-[var(--color-warning)] font-semibold">Monday</span>.
//                   </p>
//                 </div>
//               </div>
//             )}

//             {/* Wallet Balance Pill */}
//             <div className="flex items-center gap-2 bg-user-cobalt/10 border border-[var(--color-primary)]/20 rounded-full px-4 py-2 w-fit">
//               <div className="w-[7px] h-[7px] rounded-full bg-user-cobalt shadow-[0_0_6px_var(--color-primary)]" />
//               <span className="text-xs text-[var(--color-text-secondary)] tracking-wider">
//                 REWARDS WALLET:{" "}
//                 {tokenLoading ? (
//                   <span className="text-[var(--color-primary)]">Loading...</span>
//                 ) : (
//                   <>
//                     <span className="text-[var(--color-primary)] font-bold">USDT {maxTokens}</span>
//                     <span className="text-[var(--color-text-secondary)]"> · </span>
//                     <span className="text-[var(--color-primary)] font-bold">MW {dollarValue}</span>
//                   </>
//                 )}
//               </span>
//             </div>

//             {!isOTPRequested ? (
//               <form className="space-y-2">
//                 {/* Info strip */}
//                 <div className="bg-[var(--color-surface)] border border-[var(--color-primary)]/15 border-l-4 border-l-[var(--color-primary)] rounded-r-xl p-4 flex gap-3 items-start">
//                   <svg className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
//                   </svg>
//                   <div>
//                     <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed m-0">
//                       Min. Withdrawal: <span className="text-[var(--color-primary)] font-semibold">10 USDT</span>
//                       {"  ·  "}Admin Fee: <span className="text-[var(--color-primary)] font-semibold">5%</span>
//                       {"  ·  "}Processing: <span className="text-[var(--color-primary)] font-semibold">24–72 hrs</span>
//                     </p>
//                   </div>
//                 </div>

//                 {/* BEP20 Address */}
//                 <div>
//                   <label htmlFor="bep20usdt" className="block text-[11px] font-bold text-[var(--color-text-secondary)] uppercase tracking-[1.5px] mb-2">
//                     BEP-20 USDT Address
//                   </label>
//                   <input
//                     type="text"
//                     name="bep20usdt"
//                     value={bep20Address}
//                     onChange={(e) => setBep20Address(e.target.value)}
//                     disabled={true}
//                     className="w-full bg-[var(--color-bg)]/50 border border-[var(--color-primary)]/20 rounded-xl px-4 py-3.5 text-sm text-[var(--color-ink)] outline-none cursor-not-allowed font-mono transition duration-200 shadow-inner opacity-50"
//                     placeholder="0x..."
//                   />
//                   <div className="flex items-center gap-3 mt-3 px-3 py-2.5 bg-user-cobalt/5 border border-[var(--color-primary)]/15 rounded-xl">
//                     <input
//                       id="agreeToBep20"
//                       type="checkbox"
//                       checked={agreeToBep20}
//                       onChange={(e) => setAgreeToBep20(e.target.checked)}
//                       disabled={hasPendingWithdrawal}
//                       className="w-4 h-4 rounded border-[var(--color-primary)]/20 bg-[var(--color-bg)] text-[var(--color-primary)] focus:ring-user-cobalt accent-user-cobalt cursor-pointer"
//                     />
//                     <label htmlFor="agreeToBep20" className="text-xs text-[var(--color-text-secondary)] cursor-pointer select-none">
//                       I confirm my BEP-20 USDT address is correct
//                     </label>
//                   </div>
//                 </div>

//                 {/* Amount */}
//                 <div>
//                   <label htmlFor="amount" className="block text-[11px] font-bold text-[var(--color-text-secondary)] uppercase tracking-[1.5px] mb-2">
//                     Withdrawal Amount (USDT)
//                   </label>
//                   <div className="relative">
//                     <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[var(--color-primary)] pointer-events-none">USDT</span>
//                     <input
//                       type="number"
//                       name="amount"
//                       placeholder="0.00"
//                       value={values.amount || ""}
//                       onChange={handleChange}
//                       onFocus={() => setFocus((p) => ({ ...p, amount: true }))}
//                       onBlur={() => setFocus((p) => ({ ...p, amount: false }))}
//                       min={10}
//                       step={1}
//                       max={maxTokens}
//                       disabled={hasPendingWithdrawal || !isAllowedDate || maxAmount <= 0 || tokenLoading}
//                       className={`w-full bg-[var(--color-bg)]/50 border border-[var(--color-primary)]/20 rounded-xl px-24 pr-4 py-3.5 text-lg font-semibold text-[var(--color-warning)] outline-none transition duration-200 shadow-inner ${focus.amount ? 'border-user-champagne-gold ring-4 ring-user-champagne-gold/10' : ''
//                         } ${hasPendingWithdrawal || !isAllowedDate || maxAmount <= 0 || tokenLoading
//                           ? 'opacity-50 cursor-not-allowed'
//                           : ''
//                         }`}
//                     />
//                     <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[var(--color-primary)] pointer-events-none">
//                       MAX: {tokenLoading ? "..." : maxTokens}
//                     </span>
//                   </div>

//                   {dollarEquivalent && (
//                     <div className="mt-3 bg-[var(--color-surface)] border border-[var(--color-primary)]/15 rounded-xl p-4 flex justify-between items-center">
//                       <div>
//                         <p className="text-sm font-bold text-[var(--color-primary)] m-0">≈ ${dollarEquivalent}</p>
//                         <p className="text-xs text-[var(--color-text-secondary)] mt-1">will be withdrawn</p>
//                       </div>
//                       <div className="text-right">
//                         <p className="text-xs text-[var(--color-primary)] m-0">1 {tokenSymbol} = ${tokenPrice}</p>
//                         <p className="text-xs text-[var(--color-text-secondary)] mt-1">After 10% fee: ${(parseFloat(dollarEquivalent) * 0.9).toFixed(2)}</p>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </form>
//             ) : (
//               <form className="space-y-6" onSubmit={verifyAndSubmit}>
//                 {/* OTP Sent Card */}
//                 <div className="bg-[var(--color-surface)] border border-[var(--color-success)] rounded-xl p-4 flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-full bg-[var(--color-success-bg)] border border-[var(--color-success)] flex items-center justify-center shrink-0">
//                     <svg className="w-5 h-5 text-[var(--color-success)]" fill="currentColor" viewBox="0 0 20 20">
//                       <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
//                       <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
//                     </svg>
//                   </div>
//                   <div>
//                     <p className="text-sm font-semibold text-[var(--color-primary)] m-0">OTP Sent Successfully</p>
//                     <p className="text-xs text-[var(--color-text-secondary)] mt-1">Sent to {singleuser?.email}</p>
//                   </div>
//                 </div>

//                 {/* Summary Card */}
//                 <div className="bg-[var(--color-bg)]/40 border border-[var(--color-primary)]/15 rounded-xl p-5 space-y-3">
//                   <div className="flex justify-between items-center text-sm">
//                     <span className="text-[var(--color-text-secondary)]">Withdrawal Amount:</span>
//                     <span className="text-[var(--color-primary)] font-bold">
//                       {values.amount} {tokenSymbol}
//                       {dollarEquivalent && ` ≈ $${dollarEquivalent}`}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center text-sm">
//                     <span className="text-[var(--color-text-secondary)]">BEP-20 Address:</span>
//                     <span className="text-[var(--color-primary)] font-mono text-xs font-semibold">
//                       {bep20Address?.substring(0, 8)}...{bep20Address?.substring(bep20Address.length - 6)}
//                     </span>
//                   </div>
//                 </div>

//                 {/* OTP Input */}
//                 <div className="text-center">
//                   <label htmlFor="otp" className="block text-[11px] font-bold text-[var(--color-text-secondary)] uppercase tracking-[1.5px] mb-4">
//                     Enter 6-Digit OTP
//                   </label>
//                   <input
//                     id="otp"
//                     type="text"
//                     placeholder="· · · · · ·"
//                     value={otp}
//                     onChange={handleOTPChange}
//                     maxLength={6}
//                     onFocus={() => setFocus((p) => ({ ...p, otp: true }))}
//                     onBlur={() => setFocus((p) => ({ ...p, otp: false }))}
//                     className={`w-full bg-[var(--color-bg)]/50 border border-[var(--color-primary)]/20 rounded-2xl p-5 text-3xl text-[var(--color-primary)] font-bold tracking-[12px] text-center outline-none transition-all placeholder-[var(--color-border-subtle)] ${focus.otp ? 'ring-4 ring-user-champagne-gold/10 border-user-champagne-gold' : ''
//                       }`}
//                   />
//                   <div className="flex justify-center gap-2.5 mt-4">
//                     {[0, 1, 2, 3, 4, 5].map((i) => (
//                       <div
//                         key={i}
//                         className={`w-2 h-2 rounded-full transition-all duration-300 ${i < otp.length
//                           ? "bg-user-champagne-gold shadow-[0_0_8px_var(--color-warning)]"
//                           : "bg-[var(--color-bg)]"
//                           }`}
//                       />
//                     ))}
//                   </div>
//                   <p className="mt-4 text-xs text-[var(--color-text-secondary)]">
//                     OTP sent to <span className="text-[var(--color-primary)] font-semibold">{singleuser?.email}</span>
//                   </p>
//                 </div>

//                 {otpErr && (
//                   <div className="bg-[var(--color-error)]/10 border border-[var(--color-error)]/30 rounded-xl p-4">
//                     <p className="text-sm text-[var(--color-error)] m-0">{otpErr}</p>
//                   </div>
//                 )}
//               </form>
//             )}
//           </div>

//           {/* Footer */}
//           <div className="p-6 border-t border-[var(--color-primary)]/10 bg-[var(--color-bg)]/30 flex space-x-3 shrink-0 relative z-10">
//             {!isOTPRequested ? (
//               <>
//                 <button
//                   type="button"
//                   onClick={modelClose}
//                   className="flex-1 py-3 px-4 bg-[var(--color-bg)] hover:bg-[var(--color-surface)] border border-[var(--color-primary)]/15 text-[var(--color-text-secondary)] font-semibold rounded-xl transition-colors"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="button"
//                   disabled={!isReady}
//                   onClick={requestOTP}
//                   className="flex-1 py-3 px-4 bg-user-cobalt hover:bg-user-cobalt/85 text-[var(--color-ink)] font-bold text-xs tracking-[1.5px] uppercase rounded-xl shadow-lg shadow-user-cobalt/25 transition-all disabled:bg-[var(--color-bg)] disabled:border disabled:border-[var(--color-primary)]/15 disabled:text-[var(--color-text-secondary)]/40 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
//                 >
//                   {getButtonLabel()}
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setIsOTPRequested(false);
//                     setOtp("");
//                   }}
//                   className="flex-1 py-3 px-4 bg-[var(--color-bg)] hover:bg-[var(--color-surface)] border border-[var(--color-primary)]/15 text-[var(--color-primary)] font-semibold rounded-xl transition-colors"
//                 >
//                   ← Back
//                 </button>
//                 <button
//                   type="button"
//                   disabled={otp.length !== 6 || loading || withdrawalLoading}
//                   onClick={verifyAndSubmit}
//                   className="flex-1 py-3 px-4 bg-user-cobalt hover:bg-user-cobalt/85 text-[var(--color-ink)] font-bold text-xs tracking-[1.5px] uppercase rounded-xl shadow-lg shadow-user-cobalt/25 transition-all disabled:bg-[var(--color-bg)] disabled:border disabled:border-[var(--color-primary)]/15 disabled:text-[var(--color-text-secondary)]/40 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
//                 >
//                   {loading || withdrawalLoading ? <Spinner /> : "Submit Withdrawal →"}
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

import {
  addROIWithdrawal,
  getAllWithdrawalByid,
  roiConfirm,
  roiRaw,
} from "../../redux/withdrawalSlice";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Spinner from "../common/Spinner";
import { getMyProfile } from "../../redux/userSlice";
import axios from "axios";
import {
  sendOTP,
  verifyOTP,
  clearOtpErrors,
  clearOtpMessage,
  resetOtpState,
} from "../../redux/otpSlice";
import { ROOT_API } from "../../baseurl";
import { ethers } from "ethers";
import { useAppKitProvider } from "@reown/appkit/react";
import toast from "react-hot-toast";
import MiracleWorldLoader from "../common/LoaderModal";

export default function RewardWithdrawal({ openModel, modelClose }) {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { singleWithdrawal } = useSelector((state) => state.allwithdrawal);
  const {
    loading,
    success,
    error: otpErr,
    message,
  } = useSelector((state) => state.otp);
  const { myprofile: singleuser } = useSelector((state) => state.users);

  const withdrawalState = useSelector(
    (state) => state.withdrawal || state.allwithdrawal || state.staff || {},
  );
  const withdrawalError = withdrawalState.error;
  const withdrawalLoading = withdrawalState.loading;
  const withdrawalMessage = withdrawalState.message;

  const { walletProvider } = useAppKitProvider("eip155");

  const [values, setValues] = useState({});
  const [isOTPRequested, setIsOTPRequested] = useState(false);
  const [otp, setOtp] = useState("");
  const [maxAmount, setMaxAmount] = useState(0);
  const [agreeToBep20, setAgreeToBep20] = useState(false);
  const [bep20Address, setBep20Address] = useState("");
  const [hasPendingWithdrawal, setHasPendingWithdrawal] = useState(false);
  const [tokenPrice, setTokenPrice] = useState(null);
  const [tokenSymbol, setTokenSymbol] = useState("");
  const [focus, setFocus] = useState({});
  const [tokenLoading, setTokenLoading] = useState(true);

  const [roiLoading, setRoiLoading] = useState(false);

  // Withdrawal allowed only on the 10th of every month
  const today = new Date();
  const dateOfMonth = today.getDate();
  const isAllowedDate = dateOfMonth === 10;

  const maxTokens = maxAmount;
  const dollarValue = tokenPrice ? (maxAmount / tokenPrice).toFixed(2) : "0.00";

  const tokensToDollar = (tokens) => {
    if (!tokenPrice || !tokens || isNaN(parseFloat(tokens))) return null;
    return (parseFloat(tokens) * tokenPrice).toFixed(2);
  };

  const dollarEquivalent = tokensToDollar(values.amount);

  useEffect(() => {
    const fetchTokenPrice = async () => {
      setTokenLoading(true);
      try {
        const res = await axios.get(`${ROOT_API}/api/v1/tokens`);
        const tokens = res.data.data || [];
        const activeToken = tokens.find((t) => t.is_active === 1);
        if (activeToken) {
          setTokenPrice(parseFloat(activeToken.current_price));
          setTokenSymbol(activeToken.symbol);
        }
      } catch (e) {
        console.error("Token fetch error:", e);
      } finally {
        setTokenLoading(false);
      }
    };
    fetchTokenPrice();
  }, []);

  useEffect(() => {
    dispatch(getMyProfile());
    dispatch(getAllWithdrawalByid());
    if (otpErr) {
      const t = setTimeout(() => dispatch(clearOtpErrors()), 3000);
      return () => clearTimeout(t);
    }
    if (success) {
      const t = setTimeout(() => dispatch(clearOtpMessage()), 3000);
      return () => clearTimeout(t);
    }
  }, [dispatch, otpErr, success]);

  useEffect(() => {
    if (singleuser) {
      const reward = parseFloat(singleuser?.reward) || 0;
      setMaxAmount(reward);
      const wa = singleuser?.wallet_address || singleuser?.bep20 || "";
      if (wa) setBep20Address(wa);
    }
    if (Array.isArray(singleWithdrawal)) {
      setHasPendingWithdrawal(
        singleWithdrawal.some(
          (w) =>
            w.status === "pending" &&
            (w.type === "ROI" || w.type === "working"),
        ),
      );
    }
  }, [singleuser, singleWithdrawal]);

  useEffect(() => {
    if (!openModel) {
      setIsOTPRequested(false);
      setOtp("");
      setValues({});
      setAgreeToBep20(false);
      setBep20Address("");
      dispatch(resetOtpState());
    }
  }, [openModel, dispatch]);

  const isReady =
    values.amount &&
    agreeToBep20 &&
    bep20Address &&
    parseFloat(values.amount) >= 10 &&
    parseFloat(values.amount) <= maxTokens &&
    isAllowedDate &&
    maxAmount > 0 &&
    tokenPrice > 0 &&
    !loading &&
    !hasPendingWithdrawal &&
    !tokenLoading;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((p) => ({ ...p, [name]: value }));
  };

  const handleOTPChange = (e) => {
    const v = e.target.value.replace(/\D/g, "");
    if (v.length <= 6) setOtp(v);
  };

  const requestOTP = async () => {
    if (hasPendingWithdrawal) {
      alert("You have a pending withdrawal. Please wait.");
      return;
    }
    if (!isAllowedDate) {
      alert("Withdrawals are only allowed on the 10th of every month.");
      return;
    }
    try {
      const result = await dispatch(
        sendOTP({ userId: auth?.id, email: singleuser?.email }),
      );
      if (result.meta.requestStatus === "fulfilled") setIsOTPRequested(true);
    } catch (e) {
      console.error("❌ ROI - Failed to send OTP:", e);
    }
  };

  // Helper: pull the real backend message out of whatever shape
  // the thunk / axios error comes back as.
  const extractErrorMessage = (e) => {
    return (
      (typeof e === "string" ? e : null) || // withdrawalSlice rejectWithValue(string) -> most common case here
      e?.response?.data?.message || // raw (unhandled) axios error
      e?.message || // rejectWithValue(error.response.data) -> {success:false, message:"..."}
      e?.error || // some slices reject with {error: "..."}
      "Error occurred"
    );
  };

  const verifyAndSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await dispatch(verifyOTP({ userId: auth?.id, otp }));
      if (result.meta.requestStatus === "fulfilled") {
        const allValues = {
          ...values,
          bep20usdt: bep20Address,
          user_id: auth?.id,
          type: "rewards",
          income_type: "reward",
        };

        setRoiLoading(true);

        let roiraw;
        try {
          roiraw = await dispatch(
            roiRaw({ values: { type: "rewards", amount: values.amount } }),
          ).unwrap();
        } catch (rawErr) {
          console.error("❌ ROI - raw txn error:", rawErr);
          toast.error(extractErrorMessage(rawErr));
          setRoiLoading(false);
          return;
        }

        const provider = new ethers.BrowserProvider(walletProvider);
        const signer = await provider.getSigner();
        const rawTxn = await signer.sendTransaction({
          to: roiraw?.rawTransaction?.to,
          from: roiraw?.rawTransaction?.from,
          data: roiraw?.rawTransaction?.data,
          value: roiraw?.rawTransaction?.value,
        });

        await rawTxn.wait();

        try {
          await dispatch(
            roiConfirm({
              values: {
                type: "rewards",
                txn_hash: rawTxn.hash,
                amount: values.amount,
                stakeId: roiraw?.stakeId,
              },
            }),
          ).unwrap();
        } catch (confirmErr) {
          console.error("❌ ROI - confirm error:", confirmErr);
          toast.error(extractErrorMessage(confirmErr));
          setRoiLoading(false);
          return;
        }

        modelClose();
        setOtp("");
        setIsOTPRequested(false);
        setValues({});
        setAgreeToBep20(false);
        setBep20Address("");
        setRoiLoading(false);
        toast.success("Transaction Successful");
      }
    } catch (e) {
      console.error("❌ ROI - An error occurred:", e);
      toast.error(extractErrorMessage(e));
      setRoiLoading(false);
    }
  };

  const getButtonLabel = () => {
    if (loading) return <Spinner />;
    if (hasPendingWithdrawal) return "Pending Withdrawal Exists";
    if (maxAmount <= 0) return "No Amount Available";
    if (tokenLoading) return "Loading Token Price...";
    if (!isAllowedDate) return "Only Allowed on 10th of Month";
    return "Request OTP →";
  };

  return (
    <>
      {roiLoading && <MiracleWorldLoader isLoading={true} />}

      {/* Centered Cyber Command Dialog */}
      <div
        className={`fixed inset-0 z-50 bg-black/75 backdrop-blur-md transition-opacity duration-300 flex items-center justify-center p-4 ${
          openModel ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            modelClose();
          }
        }}
      >
        <div
          className={`relative w-full max-w-xl bg-gradient-to-b from-[#130630] via-[#0b041c] to-[#05010d] border border-amber-500/35 rounded-3xl shadow-[0_0_60px_rgba(245,158,11,0.18),0_0_30px_rgba(168,85,247,0.22)] transform transition-all duration-300 ease-out max-h-[90vh] flex flex-col overflow-hidden ${
            openModel ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
          }`}
        >
          {/* Top Neon Accent Bar */}
          <div className="pointer-events-none h-[3px] w-full bg-gradient-to-r from-amber-400 via-purple-500 to-[#00f2fe] shrink-0" />

          {/* Corner HUD Brackets */}
          <div className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-amber-400/70 rounded-tl-md z-20" />
          <div className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-[#00f2fe]/70 rounded-tr-md z-20" />
          <div className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-[#00f2fe]/70 rounded-bl-md z-20" />
          <div className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-amber-400/70 rounded-br-md z-20" />

          {/* Ambient Gradient Glows */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-amber-500/15 via-purple-500/15 to-transparent blur-3xl z-0" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-gradient-to-tr from-[#00f2fe]/10 via-amber-500/10 to-transparent blur-3xl z-0" />

          {/* Header */}
          <div className="px-6 py-4 border-b border-purple-500/20 bg-[#05010d]/60 flex items-center justify-between gap-3 shrink-0 relative z-10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-400 flex items-center justify-center text-lg font-bold shadow-[0_0_15px_rgba(245,158,11,0.25)]">
                🎁
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase tracking-wider font-heading text-white">
                  Rewards Withdrawal
                </h3>
                <p className="text-[10px] font-mono text-amber-400 tracking-[2.5px] uppercase opacity-90">
                  SECURE TRANSACTION
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Header Balance Pill */}
              <div className="hidden sm:flex items-center gap-2 bg-[#05010d]/80 border border-amber-400/30 rounded-full px-3.5 py-1.5">
                <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
                <span className="text-[11px] font-mono text-zinc-300 tracking-wide">
                  REWARDS:{" "}
                  {tokenLoading ? (
                    <span className="text-[#00f2fe]">Loading...</span>
                  ) : (
                    <>
                      <span className="text-amber-300 font-bold">
                        USDT {maxTokens}
                      </span>
                      <span className="text-zinc-500"> · </span>
                      <span className="text-[#00f2fe] font-bold">
                        MW {dollarValue}
                      </span>
                    </>
                  )}
                </span>
              </div>

              <button
                onClick={modelClose}
                className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 border border-purple-500/20 rounded-xl transition-colors font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="px-6 py-4 space-y-4 overflow-y-auto flex-1 relative z-10">
            {/* Mobile Balance Pill */}
            <div className="flex sm:hidden items-center gap-2 bg-[#05010d]/80 border border-amber-400/30 rounded-full px-4 py-2 w-fit">
              <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
              <span className="text-xs font-mono text-zinc-300 tracking-wider">
                REWARDS WALLET:{" "}
                {tokenLoading ? (
                  <span className="text-[#00f2fe]">Loading...</span>
                ) : (
                  <>
                    <span className="text-amber-300 font-bold">
                      USDT {maxTokens}
                    </span>
                    <span className="text-zinc-500"> · </span>
                    <span className="text-[#00f2fe] font-bold">
                      MW {dollarValue}
                    </span>
                  </>
                )}
              </span>
            </div>

            {/* Alerts */}
            {message && (
              <div className="bg-emerald-500/10 border border-emerald-500/35 rounded-xl p-3.5">
                <p className="text-xs sm:text-sm text-emerald-300 m-0 font-medium">
                  {message}
                </p>
              </div>
            )}
            {withdrawalMessage && (
              <div className="bg-emerald-500/10 border border-emerald-500/35 rounded-xl p-3.5">
                <p className="text-xs sm:text-sm text-emerald-300 m-0 font-medium">
                  {withdrawalMessage}
                </p>
              </div>
            )}
            {otpErr && (
              <div className="bg-rose-500/10 border border-rose-500/35 rounded-xl p-3.5">
                <p className="text-xs sm:text-sm text-rose-400 m-0 font-medium">
                  {otpErr}
                </p>
              </div>
            )}
            {withdrawalError && (
              <div className="bg-rose-500/10 border border-rose-500/35 rounded-xl p-3.5">
                <p className="text-xs sm:text-sm text-rose-400 m-0 font-medium">
                  {withdrawalError}
                </p>
              </div>
            )}
            {hasPendingWithdrawal && (
              <div className="bg-amber-500/10 border border-amber-500/35 rounded-xl p-3.5 flex gap-3 items-start">
                <svg
                  className="w-5 h-5 text-amber-400 shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                <div>
                  <h4 className="text-[13px] font-bold text-amber-300 m-0">
                    Pending Withdrawal
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    Please wait for your existing request to be processed.
                  </p>
                </div>
              </div>
            )}

            {/* Date restriction alert */}
            {!isAllowedDate && (
              <div className="bg-amber-500/10 border border-amber-500/35 rounded-xl p-3.5 flex gap-3 items-start">
                <svg
                  className="w-5 h-5 text-amber-400 shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                <div>
                  <h4 className="text-[13px] font-bold text-amber-300 m-0">
                    10th of Month Only
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    Rewards withdrawals are only allowed on the{" "}
                    <span className="text-amber-300 font-semibold">
                      10th
                    </span>{" "}
                    of every month.
                  </p>
                </div>
              </div>
            )}

            {!isOTPRequested ? (
              <form className="space-y-4">
                {/* Rules Telemetry Grid */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="bg-[#05010d]/70 border border-purple-500/25 rounded-xl px-3 py-2.5">
                    <span className="block text-[9px] font-mono uppercase tracking-wider text-zinc-400">
                      Min. Withdraw
                    </span>
                    <span className="text-xs font-mono font-bold text-[#00f2fe]">
                      10 USDT
                    </span>
                  </div>
                  <div className="bg-[#05010d]/70 border border-purple-500/25 rounded-xl px-3 py-2.5">
                    <span className="block text-[9px] font-mono uppercase tracking-wider text-zinc-400">
                      Admin Fee
                    </span>
                    <span className="text-xs font-mono font-bold text-amber-300">
                      10%
                    </span>
                  </div>
                  <div className="bg-[#05010d]/70 border border-purple-500/25 rounded-xl px-3 py-2.5">
                    <span className="block text-[9px] font-mono uppercase tracking-wider text-zinc-400">
                      Daily Limit
                    </span>
                    <span className="text-xs font-mono font-bold text-[#eaff00]">
                      $500 · 24–72h
                    </span>
                  </div>
                </div>

                {/* BEP20 Address */}
                <div>
                  <label
                    htmlFor="bep20usdt"
                    className="block text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-[1.5px] mb-2"
                  >
                    BEP-20 USDT Address
                  </label>
                  <input
                    type="text"
                    name="bep20usdt"
                    value={bep20Address}
                    onChange={(e) => setBep20Address(e.target.value)}
                    disabled={true}
                    className="w-full bg-[#05010d]/90 border border-purple-500/30 rounded-xl px-4 py-3 text-sm text-amber-200 outline-none cursor-not-allowed font-mono transition duration-200 opacity-75"
                    placeholder="0x..."
                  />
                  <div className="flex items-center gap-3 mt-2.5 px-3.5 py-2.5 bg-white/[0.03] border border-purple-500/20 rounded-xl">
                    <input
                      id="agreeToBep20"
                      type="checkbox"
                      checked={agreeToBep20}
                      onChange={(e) => setAgreeToBep20(e.target.checked)}
                      disabled={hasPendingWithdrawal}
                      className="w-4 h-4 rounded border-purple-500/40 bg-[#05010d] text-amber-400 focus:ring-amber-400 accent-amber-400 cursor-pointer"
                    />
                    <label
                      htmlFor="agreeToBep20"
                      className="text-xs text-zinc-300 cursor-pointer select-none"
                    >
                      I confirm my BEP-20 USDT address is correct
                    </label>
                  </div>
                </div>

                {/* Amount */}
                <div>
                  <label
                    htmlFor="amount"
                    className="block text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-[1.5px] mb-2"
                  >
                    Withdrawal Amount (USDT)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[#00f2fe] pointer-events-none">
                      USDT
                    </span>
                    <input
                      type="number"
                      name="amount"
                      placeholder="0.00"
                      value={values.amount || ""}
                      onChange={handleChange}
                      onFocus={() => setFocus((p) => ({ ...p, amount: true }))}
                      onBlur={() => setFocus((p) => ({ ...p, amount: false }))}
                      min={10}
                      step={1}
                      max={maxTokens}
                      disabled={
                        hasPendingWithdrawal ||
                        !isAllowedDate ||
                        maxAmount <= 0 ||
                        tokenLoading
                      }
                      className={`w-full bg-[#05010d]/90 border border-purple-500/30 rounded-xl pl-16 pr-28 py-3.5 text-lg font-mono font-bold text-[#eaff00] outline-none transition duration-200 ${
                        focus.amount
                          ? "border-amber-400 ring-2 ring-amber-400/20"
                          : ""
                      } ${
                        hasPendingWithdrawal ||
                        !isAllowedDate ||
                        maxAmount <= 0 ||
                        tokenLoading
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                    />
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] font-mono font-semibold text-amber-300 bg-amber-500/10 border border-amber-400/25 px-2.5 py-1 rounded-lg pointer-events-none">
                      MAX: {tokenLoading ? "..." : maxTokens}
                    </span>
                  </div>

                  {dollarEquivalent && (
                    <div className="mt-3 bg-[#05010d]/80 border border-amber-400/25 rounded-xl p-3.5 flex justify-between items-center">
                      <div>
                        <p className="text-sm font-mono font-bold text-amber-300 m-0">
                          ≈ ${dollarEquivalent}
                        </p>
                        <p className="text-[11px] text-zinc-400 mt-0.5">
                          will be withdrawn
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-mono text-[#00f2fe] m-0">
                          1 {tokenSymbol} = ${tokenPrice}
                        </p>
                        <p className="text-[11px] text-zinc-400 mt-0.5">
                          After 10% fee: $
                          {(parseFloat(dollarEquivalent) * 0.9).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </form>
            ) : (
              <form className="space-y-5" onSubmit={verifyAndSubmit}>
                {/* OTP Sent Card */}
                <div className="bg-emerald-500/10 border border-emerald-500/35 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
                    <svg
                      className="w-5 h-5 text-emerald-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-emerald-300 m-0">
                      OTP Sent Successfully
                    </p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Sent to {singleuser?.email}
                    </p>
                  </div>
                </div>

                {/* Summary Card */}
                <div className="bg-[#05010d]/80 border border-purple-500/25 rounded-xl p-4 space-y-2.5">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-zinc-400">
                      Withdrawal Amount:
                    </span>
                    <span className="text-[#eaff00] font-mono font-bold">
                      {values.amount} {tokenSymbol}
                      {dollarEquivalent && ` ≈ $${dollarEquivalent}`}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-zinc-400">
                      BEP-20 Address:
                    </span>
                    <span className="text-[#00f2fe] font-mono text-xs font-semibold">
                      {bep20Address?.substring(0, 8)}...
                      {bep20Address?.substring(bep20Address.length - 6)}
                    </span>
                  </div>
                </div>

                {/* OTP Input */}
                <div className="text-center">
                  <label
                    htmlFor="otp"
                    className="block text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-[1.5px] mb-3"
                  >
                    Enter 6-Digit OTP
                  </label>
                  <input
                    id="otp"
                    type="text"
                    placeholder="· · · · · ·"
                    value={otp}
                    onChange={handleOTPChange}
                    maxLength={6}
                    onFocus={() => setFocus((p) => ({ ...p, otp: true }))}
                    onBlur={() => setFocus((p) => ({ ...p, otp: false }))}
                    className={`w-full bg-[#05010d]/90 border border-purple-500/35 rounded-2xl p-4 text-3xl text-[#00f2fe] font-mono font-bold tracking-[12px] text-center outline-none transition-all placeholder-zinc-700 ${
                      focus.otp
                        ? "ring-2 ring-amber-400/25 border-amber-400"
                        : ""
                    }`}
                  />
                  <div className="flex justify-center gap-2.5 mt-3.5">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          i < otp.length
                            ? "bg-amber-400 shadow-[0_0_8px_#f59e0b]"
                            : "bg-zinc-800"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-zinc-400">
                    OTP sent to{" "}
                    <span className="text-amber-300 font-semibold">
                      {singleuser?.email}
                    </span>
                  </p>
                </div>

                {otpErr && (
                  <div className="bg-rose-500/10 border border-rose-500/35 rounded-xl p-3.5">
                    <p className="text-xs sm:text-sm text-rose-400 m-0">
                      {otpErr}
                    </p>
                  </div>
                )}
              </form>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-purple-500/20 bg-[#05010d]/80 flex space-x-3 shrink-0 relative z-10">
            {!isOTPRequested ? (
              <>
                <button
                  type="button"
                  onClick={modelClose}
                  className="flex-1 py-3 px-4 bg-white/[0.04] hover:bg-white/[0.08] border border-purple-500/30 text-zinc-300 font-mono text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!isReady}
                  onClick={requestOTP}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-amber-400 via-purple-500 to-[#00f2fe] hover:brightness-110 text-slate-950 font-mono font-black text-xs tracking-[1.5px] uppercase rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all disabled:bg-zinc-800 disabled:bg-none disabled:border disabled:border-purple-500/20 disabled:text-zinc-500 disabled:cursor-not-allowed disabled:shadow-none cursor-pointer"
                >
                  {getButtonLabel()}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setIsOTPRequested(false);
                    setOtp("");
                  }}
                  className="flex-1 py-3 px-4 bg-white/[0.04] hover:bg-white/[0.08] border border-purple-500/30 text-[#00f2fe] font-mono text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  disabled={otp.length !== 6 || loading || withdrawalLoading}
                  onClick={verifyAndSubmit}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-amber-400 via-purple-500 to-[#00f2fe] hover:brightness-110 text-slate-950 font-mono font-black text-xs tracking-[1.5px] uppercase rounded-xl shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all disabled:bg-zinc-800 disabled:bg-none disabled:border disabled:border-purple-500/20 disabled:text-zinc-500 disabled:cursor-not-allowed disabled:shadow-none cursor-pointer"
                >
                  {loading || withdrawalLoading ? (
                    <Spinner />
                  ) : (
                    "Submit Withdrawal →"
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
