import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { getMyProfile } from "../../redux/userSlice";
import { selectUser } from "../../redux/authSlice";
import { getAllPlans } from "../../redux/planSlice";
import { addReTopup, clearErrors, clearMessage, freezeConfirm, freezeRaw } from "../../redux/topupSlice";
import {
  Check,
  Coins,
  Info,
  X,
  Zap,
  ChevronDown,
  Calendar,
} from "lucide-react";
import { ROOT_API } from "../../baseurl";
import { useAppKitProvider } from "@reown/appkit/react";
import MiracleWorldLoader from "../common/LoaderModal";
import toast from "react-hot-toast";
import { ethers } from "ethers";

export default function UserTopupModel({ openModel, modelClose }) {
  const dispatch = useDispatch();
  const { plans } = useSelector((state) => state.plans);
  const auth = useSelector(selectUser);
  const { loading, error, message } = useSelector((state) => state.alltopup);

  const [reStakeLoader, setReStakeLoader] = useState(false);
  const { walletProvider } = useAppKitProvider("eip155");

  const [tokenAmount, setTokenAmount] = useState("");
  const [plan, setPlan] = useState(null);
  const [duration, setDuration] = useState(18);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [validationError, setValidationError] = useState("");

  const [tokenPrice, setTokenPrice] = useState(null);
  const [tokenSymbol, setTokenSymbol] = useState("TXT");
  const [tokenLoading, setTokenLoading] = useState(false);

  const minAmount = plan?.min || 0;
  const maxAmount = plan?.max || 10000;

  const fetchTokens = async () => {
    setTokenLoading(true);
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
    } catch (err) {
      console.error("Error fetching tokens:", err);
      setTokenPrice(1);
      setTokenSymbol("TKN");
    } finally {
      setTokenLoading(false);
    }
  };

  useEffect(() => {
    dispatch(getAllPlans());
    dispatch(getMyProfile());
    fetchTokens();
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const t = setTimeout(() => dispatch(clearErrors()), 3000);
      return () => clearTimeout(t);
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (message) {
      const t = setTimeout(() => dispatch(clearMessage()), 3000);
      return () => clearTimeout(t);
    }
  }, [dispatch, message]);

  const handlePlanChange = (e) => {
    if (e.target.value === "") {
      setPlan(null);
      setTokenAmount("");
      return;
    }
    const selectedPlan = plans.find(
      (p) => p.id === parseInt(e.target.value, 10),
    );
    setPlan(selectedPlan || null);
    setTokenAmount(selectedPlan?.monthly_price || "");
    setValidationError("");
  };

  const handleDurationChange = (e) => setDuration(parseInt(e.target.value, 10));

  const tokensToDollar = (tokens) => {
    if (!tokenPrice || !tokens) return "0.00";
    return (parseFloat(tokens) * tokenPrice).toFixed(2);
  };

  const currentDollars = tokensToDollar(tokenAmount);
  const minDollars = tokensToDollar(minAmount);
  const maxDollars = tokensToDollar(maxAmount);

  const validateAmount = (value) => {
    const n = parseFloat(value);
    if (isNaN(n) || value === "") {
      setValidationError("Please enter a valid number");
      return false;
    }
    if (n < minAmount) {
      setValidationError(`Minimum amount is ${minAmount} ${tokenSymbol}`);
      return false;
    }
    if (n > maxAmount) {
      setValidationError(`Maximum amount is ${maxAmount} ${tokenSymbol}`);
      return false;
    }
    setValidationError("");
    return true;
  };

  const handleAmountChange = (e) => {
    setTokenAmount(e.target.value);
    validateAmount(e.target.value);
  };

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    setValidationError("");

    if (!plan) {
      setValidationError("Please select a plan");
      return;
    }
    if (!termsAccepted) {
      setValidationError("You must accept the terms and conditions");
      return;
    }
    if (!validateAmount(tokenAmount)) return;

    try {
      setReStakeLoader(true);
      const result = await dispatch(
        freezeRaw({
          values: {
            amount: tokenAmount,
            duration,
          },
        }),
      ).unwrap();

      const provider = new ethers.BrowserProvider(walletProvider);
      const signer = await provider.getSigner();
      if (result?.approvalNeeded) {
        const approval = await signer.sendTransaction({
          to: result?.approveTransaction?.to,
          from: result?.approveTransaction?.from,
          data: result?.approveTransaction?.data,
          value: result?.approveTransaction?.value,
        });

        await approval.wait();
      }

      const rawTxn = await signer.sendTransaction({
        to: result?.rawTransaction?.to,
        from: result?.rawTransaction?.from,
        data: result?.rawTransaction?.data,
        value: result?.rawTransaction?.value,
      });

      await rawTxn.wait();

      await dispatch(
        freezeConfirm({
          values: {
            txn_hash: rawTxn.hash,
            amount: tokenAmount,
            duration,
          },
        }),
      ).unwrap();
      setReStakeLoader(false);
      toast.success("Transaction Successful");
      modelClose();
      window.location.reload();
    } catch (error) {
      toast.error(error?.error || "Error occurred");
      console.log(error);
      setReStakeLoader(false);
    }
  };

  return (
    <>
      {reStakeLoader && <MiracleWorldLoader isLoading={true} />}
      <Dialog open={openModel} onClose={modelClose} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity" />

        <div className="fixed inset-0 z-10 max-h-screen overflow-hidden flex items-center justify-center p-3 sm:p-4">
          <DialogPanel
            className="relative w-full max-w-xs sm:max-w-md max-h-[90vh] flex flex-col transform overflow-hidden rounded-3xl bg-gradient-to-b from-[#130630] via-[#0b041c] to-[#06020e] border border-purple-500/40 text-white shadow-[0_25px_70px_rgba(0,0,0,0.95)] transition-all"
          >
            {/* Top gradient line */}
            <div className="h-[2.5px] bg-gradient-to-r from-transparent via-[#7e22ce] via-[#00f2fe] via-[#eaff00] to-transparent shrink-0" />

            {/* Header */}
            <div className="px-4 sm:px-6 py-4 border-b border-purple-500/20 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-cyan-500/15 border border-cyan-400/35 text-[#00f2fe] shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <DialogTitle as="h3" className="text-base sm:text-lg font-black font-heading leading-tight text-white">
                    Upgrade Your Plan
                  </DialogTitle>
                  <p className="text-[11px] font-mono text-zinc-400">
                    Take your experience to the next level
                  </p>
                </div>
              </div>

              <button
                onClick={modelClose}
                className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-3.5 flex-1">
              {validationError && (
                <div className="p-2.5 rounded-xl text-xs font-mono bg-rose-500/15 border border-rose-500/40 text-rose-300">
                  {validationError}
                </div>
              )}

              {/* Plan Select */}
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Select Upgrade Plan
                </label>
                <div className="relative">
                  <select
                    className="w-full px-3.5 py-2.5 bg-[#05010d]/90 border border-purple-500/35 rounded-xl text-xs sm:text-sm font-mono font-semibold text-white outline-none focus:border-[#00f2fe] transition-all cursor-pointer appearance-none"
                    onChange={handlePlanChange}
                    value={plan?.id || ""}
                  >
                    <option value="" className="bg-[#0b041c]">Choose a plan</option>
                    {plans.map((p) => (
                      <option key={p.id} value={p.id} className="bg-[#0b041c]">
                        {p.monthly_price} {p.symbol || "mw"}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-zinc-400" />
                </div>
              </div>

              {/* Duration Select */}
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Select Duration
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00f2fe] pointer-events-none" />
                  <select
                    value={duration}
                    onChange={handleDurationChange}
                    className="w-full pl-9 pr-8 py-2.5 bg-[#05010d]/90 border border-purple-500/35 rounded-xl text-xs sm:text-sm font-mono font-semibold text-white outline-none focus:border-[#00f2fe] transition-all cursor-pointer appearance-none"
                  >
                    <option value={18} className="bg-[#0b041c]">18 Months</option>
                    <option value={24} className="bg-[#0b041c]">24 Months</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-zinc-400" />
                </div>
              </div>

              {/* Token Amount Input */}
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Enter Amount ({tokenSymbol})
                </label>
                <div className="relative">
                  <Coins className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00f2fe] pointer-events-none" />
                  <input
                    type="number"
                    value={tokenAmount}
                    onChange={handleAmountChange}
                    placeholder={`${minAmount}`}
                    className="w-full pl-9 pr-12 py-2.5 bg-[#05010d]/90 border border-purple-500/35 rounded-xl text-xs sm:text-sm font-mono font-bold text-white outline-none focus:border-[#00f2fe] transition-all"
                    disabled={!plan}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[#00f2fe] pointer-events-none">
                    {tokenSymbol}
                  </span>
                </div>
              </div>

              {/* Dollar Value Card */}
              {plan && (
                <div className="rounded-xl p-3 bg-[#05010d]/85 border border-purple-500/30 flex items-center justify-between font-mono">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-0.5">
                      Dollar Value
                    </p>
                    <p className="text-xl sm:text-2xl font-black text-[#eaff00]">
                      ≈ ${currentDollars}
                    </p>
                  </div>
                  <div className="text-right text-[11px] text-zinc-400 font-medium">
                    1 {tokenSymbol} = ${tokenPrice}
                  </div>
                </div>
              )}

              {/* Min/Max Info */}
              {plan && (
                <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center gap-2 text-[11px] font-mono text-zinc-300">
                  <Info className="w-4 h-4 text-[#00f2fe] shrink-0" />
                  <div>
                    <span className="font-semibold text-white">Min:</span> {minAmount} {tokenSymbol} | <span className="font-semibold text-white">Max:</span> {maxAmount} {tokenSymbol} (≈${minDollars} – ≈${maxDollars})
                  </div>
                </div>
              )}

              {/* Terms Checkbox */}
              <div className="p-3 rounded-xl bg-[#05010d]/80 border border-purple-500/30 flex items-center gap-2.5">
                <input
                  id="terms"
                  type="checkbox"
                  className="w-4 h-4 rounded border-purple-500/40 bg-[#05010d] text-[#00f2fe] accent-[#00f2fe] cursor-pointer"
                  checked={termsAccepted}
                  onChange={() => setTermsAccepted(!termsAccepted)}
                />
                <label htmlFor="terms" className="text-xs text-zinc-300 cursor-pointer select-none">
                  I accept the <span className="text-[#00f2fe] font-bold">Terms and Conditions</span>
                </label>
              </div>

              {error && (
                <div className="p-2.5 rounded-xl text-xs font-mono bg-rose-500/15 border border-rose-500/40 text-rose-300">
                  {error}
                </div>
              )}
              {message && (
                <div className="p-2.5 rounded-xl text-xs font-mono bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">
                  {message}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-4 sm:px-6 py-3.5 border-t border-purple-500/20 flex gap-2.5 shrink-0 bg-[#05010d]/70">
              <button
                onClick={modelClose}
                className="flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-semibold border border-rose-500/40 text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
              >
                Cancel
              </button>

              <button
                onClick={handleSaveChanges}
                disabled={loading || !termsAccepted || !plan}
                className="flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-black uppercase tracking-wider flex items-center justify-center gap-1.5 bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,242,254,0.35)] disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Confirm Upgrade</span>
                  </>
                )}
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}


// import {
//   Dialog,
//   DialogBackdrop,
//   DialogPanel,
//   DialogTitle,
// } from "@headlessui/react";
// import React, { useState, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import axios from "axios";
// import { getMyProfile } from "../../redux/userSlice";
// import { selectUser } from "../../redux/authSlice";
// import { getAllPlans } from "../../redux/planSlice";
// import { addReTopup, clearErrors, clearMessage, freezeConfirm, freezeRaw } from "../../redux/topupSlice";
// import {
//   Check,
//   Coins,
//   Info,
//   X,
//   Zap,
//   ChevronDown,
//   Calendar,
// } from "lucide-react";
// import { ROOT_API } from "../../baseurl";
// import { useAppKitProvider } from "@reown/appkit-controllers/react";
// import MiracleWorldLoader from "../common/LoaderModal";
// import toast from "react-hot-toast";
// import { ethers } from "ethers";

// /* ── Mirace World Tokens ─────────────────────────────────────────────── */
// /* ── Mirace World Tokens ─────────────────────────────────────────────── */
// const Z = {
//   gold: "var(--color-primary)", // user-champagne-gold
//   goldGlow: "var(--color-primary-light)",
//   goldBorder: "var(--color-border-subtle)",
//   navy: "var(--color-navy)", // user-deep-sapphire
//   teal: "var(--color-accent)", // user-cobalt
//   tealGlow: "var(--color-accent-light)",
//   tealBorder: "var(--color-border-subtle)",
//   bg: "var(--color-abyss)", // user-bg-deep-1
//   surface: "var(--color-navy)", // user-bg-deep-2
//   surface2: "var(--color-abyss)", // user-bg-deep-1
//   line: "var(--color-border-subtle)", // user-cobalt/20
//   muted: "var(--color-muted)", // user-brushed-silver
//   text: "var(--color-ink)",
// };

// const GlobalStyle = () => (
//   <style>{`
//     @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Exo+2:wght@400;500;600;700&display=swap');
//     .mw-modal * { box-sizing: border-box; font-family: 'Exo 2', sans-serif; }

//     .mw-input {
//       width: 100%;
//       background: ${Z.surface2};
//       border: 1px solid ${Z.line};
//       color: var(--color-ink);
//       border-radius: 12px;
//       padding: 12px 60px 12px 42px;
//       font-size: 16px;
//       font-weight: 700;
//       outline: none;
//       transition: border-color 0.2s, box-shadow 0.2s;
//       font-family: 'Exo 2', sans-serif;
//       appearance: none;
//       -webkit-appearance: none;
//     }
//     .mw-input:focus {
//       border-color: ${Z.tealBorder};
//       box-shadow: 0 0 0 3px ${Z.tealGlow};
//     }
//     .mw-input option { background: ${Z.surface2}; color: var(--color-ink); }
//     .mw-input::-webkit-outer-spin-button,
//     .mw-input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
//     .mw-input[type=number] { -moz-appearance: textfield; }

//     .mw-select {
//       width: 100%;
//       background: ${Z.surface2};
//       border: 1px solid ${Z.line};
//       color: var(--color-ink);
//       border-radius: 12px;
//       padding: 12px 42px 12px 42px;
//       font-size: 15px;
//       font-weight: 600;
//       outline: none;
//       transition: border-color 0.2s, box-shadow 0.2s;
//       font-family: 'Exo 2', sans-serif;
//       appearance: none;
//       -webkit-appearance: none;
//       cursor: pointer;
//     }
//     .mw-select:focus {
//       border-color: ${Z.tealBorder};
//       box-shadow: 0 0 0 3px ${Z.tealGlow};
//     }
//     .mw-select option { background: ${Z.surface2}; color: var(--color-ink); }

//     .mw-btn-confirm {
//       position: relative; overflow: hidden;
//       transition: all 0.25s ease;
//       font-family: 'Rajdhani', sans-serif;
//       letter-spacing: 0.06em;
//     }
//     .mw-btn-confirm::after {
//       content: '';
//       position: absolute; inset: 0;
//       background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
//       transform: translateX(-100%);
//       transition: transform 0.5s ease;
//     }
//     .mw-btn-confirm:hover::after { transform: translateX(100%); }
//     .mw-btn-confirm:hover { box-shadow: 0 0 24px ${Z.goldGlow}; }
//     .mw-btn-confirm:active { transform: scale(0.97); }

//     .mw-btn-cancel {
//       transition: all 0.2s ease;
//       font-family: 'Rajdhani', sans-serif;
//       letter-spacing: 0.06em;
//     }
//     .mw-btn-cancel:hover {
//       background: var(--color-error-bg) !important;
//       border-color: var(--color-error) !important;
//       color: var(--color-error-text) !important;
//     }

//     .mw-spin { animation: spin 0.9s linear infinite; }
//     @keyframes spin { to { transform: rotate(360deg); } }

//     .mw-slide-in { animation: slideIn 0.25s ease both; }
//     @keyframes slideIn {
//       from { opacity: 0; transform: translateY(12px) scale(0.97); }
//       to   { opacity: 1; transform: translateY(0)    scale(1);    }
//     }

//     .mw-dollar-card { transition: box-shadow 0.3s ease; }
//     .mw-dollar-card:hover { box-shadow: 0 0 20px ${Z.tealGlow}; }

//     .mw-checkbox {
//       width: 18px; height: 18px;
//       border-radius: 5px;
//       border: 2px solid ${Z.muted};
//       background: ${Z.surface2};
//       cursor: pointer;
//       appearance: none;
//       -webkit-appearance: none;
//       transition: all 0.2s ease;
//       flex-shrink: 0;
//       position: relative;
//     }
//     .mw-checkbox:checked {
//       background: ${Z.teal};
//       border-color: ${Z.teal};
//     }
//     .mw-checkbox:checked::after {
//       content: '';
//       position: absolute;
//       left: 4px; top: 1px;
//       width: 6px; height: 10px;
//       border: 2px solid var(--color-ink);
//       border-top: none;
//       border-left: none;
//       transform: rotate(45deg);
//     }
//     .mw-checkbox:focus { outline: none; box-shadow: 0 0 0 3px ${Z.tealGlow}; }
//   `}</style>
// );

// export default function UserTopupModel({ openModel, modelClose }) {
//   const dispatch = useDispatch();
//   const { plans } = useSelector((state) => state.plans);
//   const auth = useSelector(selectUser);
//   const { loading, error, message } = useSelector((state) => state.alltopup);

//   const [reStakeLoader, setReStakeLoader] = useState(false);

//   const { walletProvider } = useAppKitProvider("eip155");

//   const [tokenAmount, setTokenAmount] = useState("");
//   const [plan, setPlan] = useState(null);
//   // ✅ duration mandatory hai — sirf 18/24, backend FREEZE_DURATIONS_RETOPUP se match
//   const [duration, setDuration] = useState(18);
//   const [termsAccepted, setTermsAccepted] = useState(false);
//   const [validationError, setValidationError] = useState("");

//   // Token API state
//   const [tokenPrice, setTokenPrice] = useState(null);
//   const [tokenSymbol, setTokenSymbol] = useState("TXT");
//   const [tokenLoading, setTokenLoading] = useState(false);

//   const minAmount = plan?.min || 0;
//   const maxAmount = plan?.max || 10000;

//   // Same API call jaise InvestmentPlans mein hai
//   const fetchTokens = async () => {
//     setTokenLoading(true);
//     try {
//       const res = await axios.get(`${ROOT_API}/api/v1/tokens`);
//       const tokens = res.data.data || [];
//       const activeToken = tokens.find((token) => token.is_active === 1);
//       if (activeToken) {
//         setTokenPrice(parseFloat(activeToken.current_price));
//         setTokenSymbol(activeToken.symbol);
//       } else {
//         setTokenPrice(1);
//         setTokenSymbol("TKN");
//       }
//     } catch (err) {
//       console.error("Error fetching tokens:", err);
//       setTokenPrice(1);
//       setTokenSymbol("TKN");
//     } finally {
//       setTokenLoading(false);
//     }
//   };

//   useEffect(() => {
//     dispatch(getAllPlans());
//     dispatch(getMyProfile());
//     fetchTokens();
//   }, [dispatch]);

//   useEffect(() => {
//     if (error) {
//       const t = setTimeout(() => dispatch(clearErrors()), 3000);
//       return () => clearTimeout(t);
//     }
//   }, [dispatch, error]);

//   useEffect(() => {
//     if (message) {
//       const t = setTimeout(() => dispatch(clearMessage()), 3000);
//       return () => clearTimeout(t);
//     }
//   }, [dispatch, message]);

//   const handlePlanChange = (e) => {
//     if (e.target.value === "") {
//       setPlan(null);
//       setTokenAmount("");
//       return;
//     }
//     const selectedPlan = plans.find(
//       (p) => p.id === parseInt(e.target.value, 10),
//     );
//     setPlan(selectedPlan || null);
//     setTokenAmount(selectedPlan?.monthly_price || "");
//     setValidationError("");
//   };

//   // ✅ Duration change handler
//   const handleDurationChange = (e) => setDuration(parseInt(e.target.value, 10));

//   const tokensToDollar = (tokens) => {
//     if (!tokenPrice || !tokens) return "0.00";
//     return (parseFloat(tokens) * tokenPrice).toFixed(2);
//   };

//   const currentDollars = tokensToDollar(tokenAmount);
//   const minDollars = tokensToDollar(minAmount);
//   const maxDollars = tokensToDollar(maxAmount);

//   const validateAmount = (value) => {
//     const n = parseFloat(value);
//     if (isNaN(n) || value === "") {
//       setValidationError("Please enter a valid number");
//       return false;
//     }
//     if (n < minAmount) {
//       setValidationError(`Minimum amount is ${minAmount} ${tokenSymbol}`);
//       return false;
//     }
//     if (n > maxAmount) {
//       setValidationError(`Maximum amount is ${maxAmount} ${tokenSymbol}`);
//       return false;
//     }
//     setValidationError("");
//     return true;
//   };

//   const handleAmountChange = (e) => {
//     setTokenAmount(e.target.value);
//     validateAmount(e.target.value);
//   };

//   const handleSaveChanges = async (e) => {
//     e.preventDefault();
//     setValidationError("");

//     if (!plan) {
//       setValidationError("Please select a plan");
//       return;
//     }
//     if (!termsAccepted) {
//       setValidationError("You must accept the terms and conditions");
//       return;
//     }
//     if (!validateAmount(tokenAmount)) return;

//     // ✅ addReTopup thunk + investment_amount field — processReTopup path
//     // trigger karega backend pe, jisse source = "ReTopup" store hoga
//     // (na ki addTopup wala "Topup")
//     // dispatch(addReTopup({
//     //   values: {
//     //     id: plan?.id,
//     //     userby_id: auth?.id,
//     //     userto_id: auth?.id,
//     //     investment_amount: tokenAmount,
//     //     duration,
//     //   },
//     // }));

//     try {
//       setReStakeLoader(true);
//       const result = await dispatch(
//         freezeRaw({
//           values: {
//             // id: plan?.id,
//             // userby_id: user_id,
//             // userto_id: user_id,
//             amount: tokenAmount, // ✅ tokens backend ko jaate hain
//             duration, // ✅ ab hamesha bhejo — backend me mandatory hai (18/24)
//           },
//         }),
//       ).unwrap();

//       const provider = new ethers.BrowserProvider(walletProvider);
//       const signer = await provider.getSigner();
//       if (result?.approvalNeeded) {
//         const approval = await signer.sendTransaction({
//           to: result?.approveTransaction?.to,
//           from: result?.approveTransaction?.from,
//           data: result?.approveTransaction?.data,
//           value: result?.approveTransaction?.value,
//         });

//         await approval.wait();
//       }

//       const rawTxn = await signer.sendTransaction({
//         to: result?.rawTransaction?.to,
//         from: result?.rawTransaction?.from,
//         data: result?.rawTransaction?.data,
//         value: result?.rawTransaction?.value,
//       });

//       await rawTxn.wait();

//       await dispatch(
//         freezeConfirm({
//           values: {
//             txn_hash: rawTxn.hash,
//             amount: tokenAmount, // ✅ tokens backend ko jaate hain
//             duration, // ✅ ab hamesha bhejo — backend me mandatory hai (18/24)
//           },
//         }),
//       ).unwrap();
//       setReStakeLoader(false);
//       toast.success("Transaction Successful");
//       modelClose();
//       window.location.reload();
//     } catch (error) {
//       toast.error(error?.error || "Error occurred");
//       console.log(error);
//       setReStakeLoader(false);
//     }
//   };

//   return (
//     <>
//       {reStakeLoader && <MiracleWorldLoader isLoading={true} />}
//       <Dialog open={openModel} onClose={modelClose} className="relative z-50">
//         <GlobalStyle />

//         <DialogBackdrop className="fixed inset-0 bg-[var(--color-abyss)] backdrop-blur-sm transition-opacity" />

//         <div className="fixed inset-0 z-10 overflow-y-auto flex items-center justify-center p-4">
//           <DialogPanel
//             className="mw-modal mw-slide-in w-full max-w-md rounded-[2rem] overflow-hidden"
//             style={{
//               background: Z.surface,
//               border: `1px solid ${Z.line}`,
//               boxShadow: `0 0 60px ${Z.goldGlow}, 0 30px 60px rgba(0,0,0,0.6)`,
//             }}
//           >
//             {/* Top gradient bar */}
//             <div
//               className="h-[2px]"
//               style={{
//                 background: `linear-gradient(90deg, ${Z.gold}, ${Z.teal})`,
//               }}
//             />

//             {/* ── Header ── */}
//             <div
//               className="px-6 pt-5 pb-4 flex items-start justify-between"
//               style={{ borderBottom: `1px solid ${Z.line}` }}
//             >
//               <div className="flex items-center gap-3">
//                 <div
//                   className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
//                   style={{
//                     background: Z.goldGlow,
//                     border: `1px solid ${Z.goldBorder}`,
//                   }}
//                 >
//                   <Check className="w-5 h-5" style={{ color: Z.gold }} />
//                 </div>
//                 <div>
//                   <DialogTitle
//                     as="h3"
//                     className="text-lg font-black leading-tight"
//                     style={{
//                       fontFamily: "'Rajdhani', sans-serif",
//                       color: "var(--color-ink)",
//                       letterSpacing: "0.03em",
//                     }}
//                   >
//                     Upgrade Your Plan
//                   </DialogTitle>
//                   <p className="text-xs mt-0.5" style={{ color: Z.muted }}>
//                     Take your experience to the next level
//                   </p>
//                 </div>
//               </div>

//               <button
//                 onClick={modelClose}
//                 className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
//                 style={{ background: "var(--color-surface)", color: Z.muted }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.background =
//                     "var(--color-border-subtle)";
//                   e.currentTarget.style.color = "var(--color-ink)";
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.background = "var(--color-surface)";
//                   e.currentTarget.style.color = Z.muted;
//                 }}
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             </div>

//             {/* ── Body ── */}
//             <div className="px-6 py-5 space-y-4">
//               {/* Validation Error */}
//               {validationError && (
//                 <div
//                   className="p-3 rounded-xl text-sm"
//                   style={{
//                     background: "var(--color-error-bg)",
//                     border: "1px solid var(--color-error)",
//                     color: "var(--color-error-text)",
//                   }}
//                 >
//                   {validationError}
//                 </div>
//               )}

//               {/* ── Plan Select ── */}
//               <div>
//                 <label
//                   className="block text-xs font-bold uppercase tracking-widest mb-2"
//                   style={{ color: Z.muted }}
//                 >
//                   Select Upgrade Plan
//                 </label>
//                 <div className="relative">
//                   {/* left icon */}
//                   <div
//                     className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded flex items-center justify-center"
//                     style={{ background: Z.goldGlow }}
//                   >
//                     <span
//                       style={{ color: Z.gold, fontSize: 11, fontWeight: 700 }}
//                     >
//                       ★
//                     </span>
//                   </div>
//                   <select
//                     className="mw-select"
//                     onChange={handlePlanChange}
//                     value={plan?.id || ""}
//                   >
//                     <option value="">Choose a plan</option>
//                     {plans.map((p) => (
//                       <option key={p.id} value={p.id}>
//                         {p.monthly_price} {p.symbol || "mw"}
//                       </option>
//                     ))}
//                   </select>
//                   {/* right chevron */}
//                   <ChevronDown
//                     className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
//                     style={{ color: Z.muted }}
//                   />
//                 </div>
//               </div>

//               {/* ── Duration Select — sirf 18/24 valid options ── */}
//               <div>
//                 <label
//                   className="block text-xs font-bold uppercase tracking-widest mb-2"
//                   style={{ color: Z.muted }}
//                 >
//                   Select Duration
//                 </label>
//                 <div className="relative">
//                   <Calendar
//                     className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
//                     style={{ color: Z.muted }}
//                   />
//                   <select
//                     value={duration}
//                     onChange={handleDurationChange}
//                     className="mw-select"
//                   >
//                     <option value={18}>18 Months</option>
//                     <option value={24}>24 Months</option>
//                   </select>
//                   <ChevronDown
//                     className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
//                     style={{ color: Z.muted }}
//                   />
//                 </div>
//               </div>

//               {/* ── Token Amount Input ── */}
//               <div>
//                 <label
//                   className="block text-xs font-bold uppercase tracking-widest mb-2"
//                   style={{ color: Z.muted }}
//                 >
//                   Enter Amount ({tokenSymbol})
//                 </label>
//                 <div className="relative">
//                   <Coins
//                     className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
//                     style={{ color: Z.teal }}
//                   />
//                   <input
//                     type="number"
//                     value={tokenAmount}
//                     onChange={handleAmountChange}
//                     placeholder={`${minAmount}`}
//                     className="mw-input"
//                     disabled={!plan}
//                   />
//                   <span
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-bold"
//                     style={{ color: Z.teal }}
//                   >
//                     {tokenSymbol}
//                   </span>
//                 </div>
//               </div>

//               {/* ── Dollar Value Card ── */}
//               {plan && (
//                 <div
//                   className="mw-dollar-card rounded-xl p-4"
//                   style={{
//                     background: Z.surface2,
//                     border: `1px solid ${Z.tealBorder}`,
//                   }}
//                 >
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <p
//                         className="text-xs font-bold uppercase tracking-widest mb-1"
//                         style={{ color: Z.muted }}
//                       >
//                         Dollar Value
//                       </p>
//                       <p
//                         className="text-3xl font-black"
//                         style={{
//                           color: "var(--color-ink)",
//                           fontFamily: "'Rajdhani', sans-serif",
//                         }}
//                       >
//                         ≈{" "}
//                         <span style={{ color: Z.teal }}>${currentDollars}</span>
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-xs" style={{ color: Z.muted }}>
//                         1 {tokenSymbol} = ${tokenPrice}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* ── Min / Max Info ── */}
//               {plan && (
//                 <div
//                   className="p-3 rounded-xl flex items-start gap-2"
//                   style={{
//                     background: "var(--color-surface)",
//                     border: `1px solid ${Z.line}`,
//                   }}
//                 >
//                   <Info
//                     className="w-4 h-4 flex-shrink-0 mt-0.5"
//                     style={{ color: Z.teal }}
//                   />
//                   <div className="text-xs" style={{ color: Z.muted }}>
//                     <span
//                       style={{ color: "var(--color-ink)", fontWeight: 700 }}
//                     >
//                       Min:
//                     </span>{" "}
//                     {minAmount} {tokenSymbol}
//                     <span className="mx-1" style={{ color: Z.muted }}>
//                       |
//                     </span>
//                     <span
//                       style={{ color: "var(--color-ink)", fontWeight: 700 }}
//                     >
//                       Max:
//                     </span>{" "}
//                     {maxAmount} {tokenSymbol}
//                     <br />
//                     <span style={{ color: Z.muted }}>
//                       (≈${minDollars} – ≈${maxDollars})
//                     </span>
//                   </div>
//                 </div>
//               )}

//               {/* ── Terms & Conditions ── */}
//               <div
//                 className="p-4 rounded-xl flex items-start gap-3"
//                 style={{
//                   background: Z.surface2,
//                   border: `1px solid ${Z.line}`,
//                 }}
//               >
//                 <input
//                   id="terms"
//                   type="checkbox"
//                   className="mw-checkbox mt-0.5"
//                   checked={termsAccepted}
//                   onChange={() => setTermsAccepted(!termsAccepted)}
//                 />
//                 <label
//                   htmlFor="terms"
//                   className="text-sm cursor-pointer"
//                   style={{ color: Z.text }}
//                 >
//                   I accept the{" "}
//                   <span style={{ color: Z.teal, fontWeight: 700 }}>
//                     Terms and Conditions
//                   </span>
//                 </label>
//               </div>

//               {/* API Error */}
//               {error && (
//                 <div
//                   className="p-3 rounded-xl text-sm"
//                   style={{
//                     background: "var(--color-error-bg)",
//                     border: "1px solid var(--color-error)",
//                     color: "var(--color-error-text)",
//                   }}
//                 >
//                   {error}
//                 </div>
//               )}

//               {/* API Success */}
//               {message && (
//                 <div
//                   className="p-3 rounded-xl text-sm"
//                   style={{
//                     background: Z.tealGlow,
//                     border: `1px solid ${Z.tealBorder}`,
//                     color: Z.teal,
//                   }}
//                 >
//                   {message}
//                 </div>
//               )}
//             </div>

//             {/* ── Footer ── */}
//             <div
//               className="px-6 pb-6 flex gap-3"
//               style={{ borderTop: `1px solid ${Z.line}`, paddingTop: "16px" }}
//             >
//               <button
//                 onClick={modelClose}
//                 className="mw-btn-cancel flex-1 py-3.5 rounded-xl text-sm font-bold"
//                 style={{
//                   background: "transparent",
//                   border: "1px solid var(--color-error)",
//                   color: "var(--color-error)",
//                 }}
//               >
//                 Cancel
//               </button>

//               <button
//                 onClick={handleSaveChanges}
//                 disabled={loading || !termsAccepted || !plan}
//                 className="mw-btn-confirm flex-1 py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
//                 style={{ background: Z.gold, color: Z.navy, fontSize: "14px" }}
//               >
//                 {loading ? (
//                   <>
//                     <div
//                       className="mw-spin w-4 h-4 rounded-full border-2"
//                       style={{
//                         borderColor: `${Z.navy}40`,
//                         borderTopColor: Z.navy,
//                       }}
//                     />
//                     Processing...
//                   </>
//                 ) : (
//                   <>
//                     <Zap className="w-4 h-4" />
//                     Confirm Upgrade
//                   </>
//                 )}
//               </button>
//             </div>
//           </DialogPanel>
//         </div>
//       </Dialog>
//     </>
//   );
// }