// =================================is code me widthrwal ki koi condtion nhi h ===========================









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

// // Must match backend CLAIM_TYPES.roi.feePercent (claimController.js).
// // 'roi' claims are charged a 2% admin fee — NOT 10% (that's the rate
// // for working/rewards/principle only). Keep this in sync if the backend
// // value ever changes.
// const ROI_FEE_PERCENT = 2;

// export default function ROIWithdrawalConfirmation({ openModel, modelClose }) {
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

//   // NOTE: ROI withdrawals have NO date restriction on the backend
//   // (claimController.js) — only 'rewards' is locked to the 10th of the
//   // month. ROI is instead subject to a $25/day cap, applied server-side
//   // and only to accounts activated before 24 Aug 2026. Any such limit
//   // error is surfaced via the roiRaw catch block below (toast.error),
//   // so no client-side date gate is needed here.

//   const maxTokens = maxAmount;
//   const dollarValue = tokenPrice ? (maxAmount / tokenPrice).toFixed(2) : "0.00";

//   const tokensToDollar = (tokens) => {
//     if (!tokenPrice || !tokens || isNaN(parseFloat(tokens))) return null;
//     return (parseFloat(tokens) * tokenPrice).toFixed(2);
//   };

//   const dollarEquivalent = tokensToDollar(values.amount);

//   // Net amount after the 2% ROI admin fee — matches backend's
//   // getFeeBreakdown(grossAmount, 2) in claimController.js.
//   const netAfterFee = dollarEquivalent
//     ? (parseFloat(dollarEquivalent) * (1 - ROI_FEE_PERCENT / 100)).toFixed(2)
//     : null;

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
//       const nonWorking = parseFloat(singleuser?.non_working) || 0;
//       setMaxAmount(nonWorking);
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
//     try {
//       const result = await dispatch(
//         sendOTP({ userId: auth?.id, email: singleuser?.email }),
//       );
//       if (result.meta.requestStatus === "fulfilled") setIsOTPRequested(true);
//     } catch (e) {
//       console.error("❌ ROI - Failed to send OTP:", e);
//     }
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

//         // ✅ Fix: roiRaw ke liye alag try-catch
//         let roiraw;
//         try {
//           roiraw = await dispatch(
//             roiRaw({ values: { type: "roi", amount: values.amount } }),
//           ).unwrap();
//         } catch (roiError) {
//           console.log("roiError type:", typeof roiError, roiError);
//           const errMsg =
//             typeof roiError === "string"
//               ? roiError
//               : roiError?.message ||
//                 roiError?.response?.data?.message ||
//                 "Error occurred";
//           toast.error(errMsg);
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

//         dispatch(
//           roiConfirm({
//             values: {
//               type: "roi",
//               txn_hash: rawTxn.hash,
//               amount: values.amount,
//               stakeId: roiraw?.stakeId,
//             },
//           }),
//         );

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
//       const errMsg =
//         e?.message ||
//         e?.response?.data?.message ||
//         e?.error ||
//         "Error occurred";
//       toast.error(errMsg);
//       setRoiLoading(false);
//     }
//   };

//   const getButtonLabel = () => {
//     if (loading) return <Spinner />;
//     if (hasPendingWithdrawal) return "Pending Withdrawal Exists";
//     if (maxAmount <= 0) return "No Amount Available";
//     if (tokenLoading) return "Loading Token Price...";
//     return "Request OTP →";
//   };

//   return (
//     <>
//       {roiLoading && <MiracleWorldLoader isLoading={true} />}

//       <div
//         className={`fixed inset-0 z-50 bg-[var(--color-bg)]/30 backdrop-blur-sm transition-opacity duration-300 flex justify-end items-stretch ${openModel ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
//         onClick={(e) => {
//           if (e.target === e.currentTarget) modelClose();
//         }}
//       >
//         <div
//           className={`relative w-full max-w-md bg-[var(--color-surface)] border-l border-[var(--color-primary)]/30 rounded-l-[2.5rem] shadow-[-25px_0_60px_-10px_rgba(0,153,255,0.35),-10px_0_20px_-5px_rgba(0,224,198,0.2)] transform transition-transform duration-300 ease-out h-full flex flex-col overflow-hidden ${openModel ? 'translate-x-0' : 'translate-x-full'}`}
//         >
//           <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br from-[var(--color-primary)]/20 via-blue-500/10 to-transparent blur-3xl z-0" />
//           <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-tl from-user-cobalt/20 via-[var(--color-accent)]/10 to-transparent blur-3xl z-0" />
//           <div className="pointer-events-none absolute top-0 left-0 bottom-0 w-[3px] bg-gradient-to-b from-[var(--color-primary)] via-user-champagne-gold/70 to-[var(--color-primary)]/30 z-20" />

//           {/* Header */}
//           <div className="px-6 py-5 border-b border-[var(--color-primary)]/10 flex items-center justify-between shrink-0 relative z-10">
//             <div className="flex items-center space-x-3">
//               <div className="w-10 h-10 rounded-xl bg-user-cobalt/10 text-[var(--color-primary)] flex items-center justify-center text-lg font-bold">
//                 📊
//               </div>
//               <div>
//                 <h3 className="text-lg font-black uppercase tracking-wider font-['Rajdhani',sans-serif] text-[var(--color-ink)]">
//                   ROI Withdrawal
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
//           <div className="p-6 space-y-2 overflow-y-auto flex-1 relative z-10">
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
//               <div className="bg-[var(--color-warning-bg)] border border-[var(--color-warning)] rounded-xl p-2 flex gap-1 items-start">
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

//             {/* Wallet Balance Pill */}
//             <div className="flex items-center gap-2 bg-user-cobalt/10 border border-[var(--color-primary)]/20 rounded-full px-4 py-1 w-fit">
//               <div className="w-[7px] h-[7px] rounded-full bg-user-cobalt shadow-[0_0_6px_var(--color-primary)]" />
//               <span className="text-xs text-[var(--color-text-secondary)] tracking-wider">
//                 ROI WALLET:{" "}
//                 {tokenLoading ? (
//                   <span style={{ color: "var(--color-primary)" }}>Loading...</span>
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
//                 <div className="bg-[var(--color-surface)] border border-[var(--color-primary)]/15 border-l-3 border-l-[var(--color-primary)] rounded-r-xl p-4 flex gap-3 items-start">
//                   <svg className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
//                   </svg>
//                   <div>
//                     <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed m-0">
//                       Min. Withdrawal: <span className="text-[var(--color-primary)] font-semibold">10 USDT</span>
//                       {"  ·  "}Admin Fee: <span className="text-[var(--color-primary)] font-semibold">{ROI_FEE_PERCENT}%</span>
//                       {"  ·  "}Processing: <span className="text-[var(--color-primary)] font-semibold">24–72 hrs</span>
//                     </p>
//                   </div>
//                 </div>

//                 <div>
//                   <label htmlFor="bep20usdt" className="block text-[11px] font-bold text-[var(--color-text-secondary)] uppercase tracking-[1.5px] mb-1">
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
//                       id="agreeToBep20ROI"
//                       type="checkbox"
//                       checked={agreeToBep20}
//                       onChange={(e) => setAgreeToBep20(e.target.checked)}
//                       disabled={hasPendingWithdrawal}
//                       className="w-4 h-4 rounded border-[var(--color-primary)]/20 bg-[var(--color-bg)] text-[var(--color-primary)] focus:ring-user-cobalt accent-user-cobalt cursor-pointer"
//                     />
//                     <label htmlFor="agreeToBep20ROI" className="text-xs text-[var(--color-text-secondary)] cursor-pointer select-none">
//                       I confirm my BEP-20 USDT address is correct
//                     </label>
//                   </div>
//                 </div>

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
//                       disabled={hasPendingWithdrawal || maxAmount <= 0 || tokenLoading}
//                       className={`w-full bg-[var(--color-bg)]/50 border border-[var(--color-primary)]/20 rounded-xl px-24 pr-4 py-3.5 text-lg font-semibold text-[var(--color-warning)] outline-none focus:border-user-champagne-gold transition duration-200 shadow-inner ${hasPendingWithdrawal || maxAmount <= 0 || tokenLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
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
//                         <p className="text-xs text-[var(--color-text-secondary)] mt-1">After {ROI_FEE_PERCENT}% fee: ${netAfterFee}</p>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </form>
//             ) : (
//               <form className="space-y-6" onSubmit={verifyAndSubmit}>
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
//                     className={`w-full bg-[var(--color-bg)]/50 border border-[var(--color-primary)]/20 rounded-2xl p-5 text-3xl text-[var(--color-primary)] font-bold tracking-[12px] text-center outline-none transition-all placeholder-[var(--color-border-subtle)] ${focus.otp ? 'ring-4 ring-user-champagne-gold/10 border-user-champagne-gold' : ''}`}
//                   />
//                   <div className="flex justify-center gap-2.5 mt-4">
//                     {[0, 1, 2, 3, 4, 5].map((i) => (
//                       <div
//                         key={i}
//                         className={`w-2 h-2 rounded-full transition-all duration-300 ${i < otp.length ? "bg-user-champagne-gold shadow-[0_0_8px_var(--color-warning)]" : "bg-[var(--color-bg)]"}`}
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
//           <div className="px-6 border-t border-[var(--color-primary)]/10 bg-[var(--color-bg)]/30 flex space-x-1 shrink-0 relative z-10">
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
















// =================================is code me widthrwal ki condtion 1 se 5 date vali h ===========================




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
import api from "../../api/axiosInstance";

// Must match backend CLAIM_TYPES.roi.feePercent (claimController.js).
// 'roi' claims are charged a 2% admin fee — NOT 10% (that's the rate
// for working/rewards/principle only). Keep this in sync if the backend
// value ever changes.
const ROI_FEE_PERCENT = 2;

// ─── ROI withdrawal window: 1st to 5th of every month (IST) ───────────────
const ROI_WINDOW_START_DAY = 1;
const ROI_WINDOW_END_DAY = 30;
const ROI_WINDOW_MESSAGE =
  "ROI withdrawal is only allowed from the 1st to the 30th of each month.";

const getIstParts = () => {
  const d = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
  );
  return { day: d.getDate(), month: d.getMonth(), year: d.getFullYear() };
};

const isRoiWindowOpen = () => {
  const { day } = getIstParts();
  return day >= ROI_WINDOW_START_DAY && day <= ROI_WINDOW_END_DAY;
};

const isInCurrentMonthIST = (dateStr) => {
  if (!dateStr) return false;
  const { month, year } = getIstParts();
  const d = new Date(
    new Date(dateStr).toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
  );
  return d.getMonth() === month && d.getFullYear() === year;
};

export default function ROIWithdrawalConfirmation({ openModel, modelClose }) {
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

  // ROI earned in the current month (locked). null = fetch failed -> lock everything.
  const [currentMonthRoi, setCurrentMonthRoi] = useState(0);
  const isRoiDay = isRoiWindowOpen();

  const maxTokens = maxAmount;
  const dollarValue = tokenPrice ? (maxAmount / tokenPrice).toFixed(2) : "0.00";
  const toMw = (usdt) =>
    tokenPrice ? (usdt / tokenPrice).toFixed(2) : "0.00";

  const totalRoiBalance = parseFloat(singleuser?.non_working) || 0;
  const lockedRoi = Math.max(0, totalRoiBalance - maxAmount);

  const tokensToDollar = (tokens) => {
    if (!tokenPrice || !tokens || isNaN(parseFloat(tokens))) return null;
    return (parseFloat(tokens) * tokenPrice).toFixed(2);
  };

  const dollarEquivalent = tokensToDollar(values.amount);

  // Net amount after the 2% ROI admin fee — matches backend's
  // getFeeBreakdown(grossAmount, 2) in claimController.js.
  const netAfterFee = dollarEquivalent
    ? (parseFloat(dollarEquivalent) * (1 - ROI_FEE_PERCENT / 100)).toFixed(2)
    : null;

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

  // Current month's ROI (credits from roi_transaction) -> locked, cannot be withdrawn
  useEffect(() => {
    if (!auth?.id) return;
    const fetchRoiHistory = async () => {
      try {
        const res = await api.post(`/tr/tr/${auth.id}`, {
          table_name: "roi_transaction",
        });
        const raw = res.data?.transaction;
        const rows = Array.isArray(raw) ? raw : raw ? [raw] : [];
        const sum = rows
          .filter(
            (r) =>
              r.tr_type === "credit" &&
              isInCurrentMonthIST(r.createdAt || r.created_at),
          )
          .reduce((acc, r) => acc + (Number(r.amount) || 0), 0);
        setCurrentMonthRoi(sum);
      } catch (e) {
        console.error("ROI history fetch error:", e);
        setCurrentMonthRoi(null); // fail-safe: lock everything
      }
    };
    fetchRoiHistory();
  }, [auth?.id]);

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
      const total = parseFloat(singleuser?.non_working) || 0;
      const locked = currentMonthRoi ?? total;
      setMaxAmount(Math.max(0, Number((total - locked).toFixed(2))));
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
  }, [singleuser, singleWithdrawal, currentMonthRoi]);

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
    isRoiDay &&
    values.amount &&
    agreeToBep20 &&
    bep20Address &&
    parseFloat(values.amount) >= 10 &&
    parseFloat(values.amount) <= maxTokens &&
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
    if (!isRoiWindowOpen()) {
      toast.error(ROI_WINDOW_MESSAGE);
      return;
    }
    if (hasPendingWithdrawal) {
      alert("You have a pending withdrawal. Please wait.");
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

  const verifyAndSubmit = async (e) => {
    e.preventDefault();
    if (!isRoiWindowOpen()) {
      toast.error(ROI_WINDOW_MESSAGE);
      return;
    }
    try {
      const result = await dispatch(verifyOTP({ userId: auth?.id, otp }));
      if (result.meta.requestStatus === "fulfilled") {
        const allValues = {
          ...values,
          bep20usdt: bep20Address,
          user_id: auth?.id,
          type: "ROI",
          income_type: "non_working",
        };

        setRoiLoading(true);

        // roiRaw has its own try-catch
        let roiraw;
        try {
          roiraw = await dispatch(
            roiRaw({ values: { type: "roi", amount: values.amount } }),
          ).unwrap();
        } catch (roiError) {
          console.log("roiError type:", typeof roiError, roiError);
          const errMsg =
            typeof roiError === "string"
              ? roiError
              : roiError?.message ||
                roiError?.response?.data?.message ||
                "Error occurred";
          toast.error(errMsg);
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

        dispatch(
          roiConfirm({
            values: {
              type: "roi",
              txn_hash: rawTxn.hash,
              amount: values.amount,
              stakeId: roiraw?.stakeId,
            },
          }),
        );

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
      const errMsg =
        e?.message ||
        e?.response?.data?.message ||
        e?.error ||
        "Error occurred";
      toast.error(errMsg);
      setRoiLoading(false);
    }
  };

  const getButtonLabel = () => {
    if (loading) return <Spinner />;
    if (!isRoiDay) return "Locked (1st-5th only)";
    if (hasPendingWithdrawal) return "Pending Withdrawal Exists";
    if (maxAmount <= 0) return "No Amount Available";
    if (tokenLoading) return "Loading Token Price...";
    return "Request OTP →";
  };

  return (
    <>
      {roiLoading && <MiracleWorldLoader isLoading={true} />}

      <div
        className={`fixed inset-0 z-50 bg-[#04010a]/80 backdrop-blur-md transition-opacity duration-300 flex justify-center items-center p-4 ${openModel ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) modelClose();
        }}
      >
        <div
          className={`relative w-full max-w-xl bg-gradient-to-br from-[#130630] via-[#0b041c] to-[#06020e] border border-[#eaff00]/40 rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.9),0_0_40px_rgba(234,255,0,0.15)] transform transition-all duration-300 max-h-[90vh] flex flex-col overflow-hidden ${openModel ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`}
        >
          <div className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#eaff00] via-[#00f2fe] to-purple-500 z-20" />
          <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#eaff00]/80 rounded-tl-sm z-20" />
          <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#00f2fe]/80 rounded-br-sm z-20" />

          {/* Header */}
          <div className="px-6 py-4 border-b border-purple-500/25 flex items-center justify-between shrink-0 relative z-10 bg-[#0e0524]/70">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#eaff00]/15 border border-[#eaff00]/35 text-[#eaff00] flex items-center justify-center text-lg font-bold shadow-[0_0_15px_rgba(234,255,0,0.25)]">
                📊
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black uppercase tracking-wider font-heading text-white m-0">
                  ROI Withdrawal
                </h3>
                <p className="text-[10px] font-mono text-[#eaff00] tracking-[2.5px] uppercase m-0">
                  SECURE TRANSACTION
                </p>
              </div>
            </div>
            <button
              onClick={modelClose}
              className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-white bg-[#05010d] border border-purple-500/30 hover:border-[#eaff00]/60 rounded-xl transition-colors font-bold text-base cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1 relative z-10 custom-scroll">
            {message && (
              <div className="bg-emerald-500/15 border border-emerald-500/40 rounded-xl p-3">
                <p className="text-xs text-emerald-300 m-0">{message}</p>
              </div>
            )}
            {withdrawalMessage && (
              <div className="bg-emerald-500/15 border border-emerald-500/40 rounded-xl p-3">
                <p className="text-xs text-emerald-300 m-0">{withdrawalMessage}</p>
              </div>
            )}
            {otpErr && (
              <div className="bg-rose-500/15 border border-rose-500/40 rounded-xl p-3">
                <p className="text-xs text-rose-300 m-0">{otpErr}</p>
              </div>
            )}
            {withdrawalError && (
              <div className="bg-rose-500/15 border border-rose-500/40 rounded-xl p-3">
                <p className="text-xs text-rose-300 m-0">{withdrawalError}</p>
              </div>
            )}

            {!isRoiDay && (
              <div className="bg-amber-500/15 border border-amber-500/40 rounded-xl p-3">
                <p className="text-xs font-semibold text-amber-300 m-0">
                  ROI withdrawal is only available from the 1st to the 5th of each month.
                </p>
              </div>
            )}

            {hasPendingWithdrawal && (
              <div className="bg-amber-500/15 border border-amber-500/40 rounded-xl p-3.5 flex gap-3 items-start">
                <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <div>
                  <h4 className="text-xs font-bold text-amber-300 m-0">Pending Withdrawal</h4>
                  <p className="text-xs text-slate-300 mt-0.5 leading-relaxed m-0">
                    Please wait for your existing request to be processed.
                  </p>
                </div>
              </div>
            )}

            {/* ROI Breakdown 3-Pill HUD */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {tokenLoading ? (
                <div className="sm:col-span-3 rounded-xl bg-[#05010d] border border-purple-500/25 p-3 text-xs text-[#00f2fe]">Loading...</div>
              ) : (
                <>
                  <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3">
                    <span className="text-[9px] font-mono uppercase text-slate-400 block">Total ROI</span>
                    <span className="text-xs font-bold text-white">USDT {totalRoiBalance.toFixed(2)}</span>
                    <span className="text-[10px] font-mono text-slate-400 block">MW {toMw(totalRoiBalance)}</span>
                  </div>
                  <div className="rounded-xl bg-[#05010d]/90 border border-amber-500/25 p-3">
                    <span className="text-[9px] font-mono uppercase text-slate-400 block">Locked (this month)</span>
                    <span className="text-xs font-bold text-amber-300">USDT {lockedRoi.toFixed(2)}</span>
                    <span className="text-[10px] font-mono text-slate-400 block">MW {toMw(lockedRoi)}</span>
                  </div>
                  <div className="rounded-xl bg-[#05010d]/90 border border-[#eaff00]/35 p-3">
                    <span className="text-[9px] font-mono uppercase text-[#eaff00] block">You can withdraw</span>
                    <span className="text-xs font-black text-[#eaff00]">USDT {maxTokens.toFixed(2)}</span>
                    <span className="text-[10px] font-mono text-[#00f2fe] block">MW {dollarValue}</span>
                  </div>
                </>
              )}
            </div>
            {lockedRoi > 0 && (
              <p className="text-[11px] text-amber-300 m-0">
                This month's ROI becomes withdrawable next month.
              </p>
            )}

            {!isOTPRequested ? (
              <form className="space-y-4">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-2.5">
                    <span className="text-[9px] font-mono uppercase text-slate-400 block">Min. Withdrawal</span>
                    <span className="text-xs font-bold text-[#00f2fe]">10 USDT</span>
                  </div>
                  <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-2.5">
                    <span className="text-[9px] font-mono uppercase text-slate-400 block">Admin Fee</span>
                    <span className="text-xs font-bold text-[#eaff00]">{ROI_FEE_PERCENT}%</span>
                  </div>
                  <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-2.5">
                    <span className="text-[9px] font-mono uppercase text-slate-400 block">Processing</span>
                    <span className="text-xs font-bold text-white">24–72 hrs</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#05010d]/85 border border-purple-500/25 p-4 space-y-3">
                  <label htmlFor="bep20usdt" className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-[1.5px]">
                    BEP-20 USDT Address
                  </label>
                  <input
                    type="text"
                    name="bep20usdt"
                    value={bep20Address}
                    onChange={(e) => setBep20Address(e.target.value)}
                    disabled={true}
                    className="w-full bg-[#0b041c] border border-purple-500/30 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-300 outline-none cursor-not-allowed font-mono opacity-80"
                    placeholder="0x..."
                  />
                  <label htmlFor="agreeToBep20ROI" className="flex items-center gap-2.5 px-3 py-2 bg-purple-500/10 border border-purple-500/25 rounded-xl cursor-pointer select-none">
                    <input
                      id="agreeToBep20ROI"
                      type="checkbox"
                      checked={agreeToBep20}
                      onChange={(e) => setAgreeToBep20(e.target.checked)}
                      disabled={hasPendingWithdrawal}
                      className="w-4 h-4 accent-[#eaff00] cursor-pointer"
                    />
                    <span className="text-xs text-slate-200">
                      I confirm my BEP-20 USDT address is correct
                    </span>
                  </label>
                </div>

                <div className="rounded-2xl bg-[#05010d]/85 border border-purple-500/25 p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="amount" className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-[1.5px]">
                      Withdrawal Amount (USDT)
                    </label>
                    <span className="text-[11px] font-mono font-bold text-[#eaff00]">
                      MAX: {tokenLoading ? "..." : maxTokens.toFixed(2)}
                    </span>
                  </div>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[#00f2fe] pointer-events-none">USDT</span>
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
                      disabled={!isRoiDay || hasPendingWithdrawal || maxAmount <= 0 || tokenLoading}
                      className={`w-full bg-[#0b041c] border border-purple-500/35 rounded-xl pl-16 pr-4 py-3 text-lg font-mono font-bold text-[#eaff00] outline-none transition duration-200 ${!isRoiDay || hasPendingWithdrawal || maxAmount <= 0 || tokenLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    />
                  </div>

                  {dollarEquivalent && (
                    <div className="mt-2 bg-[#0b041c] border border-[#eaff00]/25 rounded-xl p-3 flex justify-between items-center text-xs">
                      <div>
                        <p className="text-sm font-extrabold text-[#eaff00] m-0">≈ ${dollarEquivalent}</p>
                        <p className="text-[11px] text-slate-400 m-0">will be withdrawn</p>
                      </div>
                      <div className="text-right font-mono">
                        <p className="text-[#00f2fe] m-0">1 {tokenSymbol} = ${tokenPrice}</p>
                        <p className="text-slate-400 m-0">After {ROI_FEE_PERCENT}% fee: ${netAfterFee}</p>
                      </div>
                    </div>
                  )}
                </div>
              </form>
            ) : (
              <form className="space-y-5" onSubmit={verifyAndSubmit}>
                <div className="bg-emerald-500/10 border border-emerald-500/35 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 text-emerald-400">
                    ✓
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white m-0">OTP Sent Successfully</p>
                    <p className="text-xs text-slate-400 m-0 mt-0.5">Sent to {singleuser?.email}</p>
                  </div>
                </div>

                <div className="bg-[#05010d]/90 border border-purple-500/25 rounded-xl p-4 space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Withdrawal Amount:</span>
                    <span className="text-[#eaff00] font-bold font-mono">
                      {values.amount} {tokenSymbol} {dollarEquivalent && `≈ $${dollarEquivalent}`}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">BEP-20 Address:</span>
                    <span className="text-[#00f2fe] font-mono font-semibold">
                      {bep20Address?.substring(0, 8)}...{bep20Address?.substring(bep20Address.length - 6)}
                    </span>
                  </div>
                </div>

                <div className="text-center space-y-3">
                  <label htmlFor="otp" className="block text-[11px] font-mono font-bold text-slate-400 uppercase tracking-[1.5px]">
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
                    className={`w-full bg-[#05010d] border border-purple-500/35 rounded-2xl p-4 text-3xl text-[#eaff00] font-mono font-bold tracking-[12px] text-center outline-none transition-all placeholder-slate-600 ${focus.otp ? 'border-[#eaff00] ring-2 ring-[#eaff00]/20' : ''}`}
                  />
                  <div className="flex justify-center gap-2.5">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${i < otp.length ? "bg-[#eaff00] shadow-[0_0_8px_#eaff00]" : "bg-slate-800"}`}
                      />
                    ))}
                  </div>
                </div>

                {otpErr && (
                  <div className="bg-rose-500/15 border border-rose-500/40 rounded-xl p-3">
                    <p className="text-xs text-rose-300 m-0">{otpErr}</p>
                  </div>
                )}
              </form>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-purple-500/25 bg-[#05010d]/85 flex gap-3 shrink-0 relative z-10">
            {!isOTPRequested ? (
              <>
                <button
                  type="button"
                  onClick={modelClose}
                  className="flex-1 py-3 px-4 bg-white/[0.04] hover:bg-white/[0.08] border border-purple-500/30 text-slate-300 font-mono text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!isReady}
                  onClick={requestOTP}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] hover:brightness-110 text-slate-950 font-mono font-black text-xs tracking-[1.5px] uppercase rounded-xl shadow-[0_0_20px_rgba(234,255,0,0.3)] transition-all disabled:bg-zinc-800 disabled:bg-none disabled:border disabled:border-purple-500/20 disabled:text-zinc-500 disabled:cursor-not-allowed disabled:shadow-none cursor-pointer"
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
                  disabled={otp.length !== 6 || loading || withdrawalLoading || !isRoiDay}
                  onClick={verifyAndSubmit}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] hover:brightness-110 text-slate-950 font-mono font-black text-xs tracking-[1.5px] uppercase rounded-xl shadow-[0_0_20px_rgba(234,255,0,0.3)] transition-all disabled:bg-zinc-800 disabled:bg-none disabled:border disabled:border-purple-500/20 disabled:text-zinc-500 disabled:cursor-not-allowed disabled:shadow-none cursor-pointer"
                >
                  {loading || withdrawalLoading ? <Spinner /> : "Submit Withdrawal →"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}