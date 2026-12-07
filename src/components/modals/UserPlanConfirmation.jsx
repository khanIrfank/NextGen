import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
 
import {
  addTopup,
  clearErrors,
  clearMessage,
  freezeConfirm,
  freezeRaw,
} from "../../redux/topupSlice";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Check, Coins, Info, Calendar, X, Zap, ChevronDown } from "lucide-react";
import { ethers } from "ethers";
import { useAppKitProvider } from "@reown/appkit/react";
import { useStableWallet } from "../../hooks/useStableWallet";
import toast from "react-hot-toast";
import MiracleWorldLoader from "../common/LoaderModal";
 
export default function UserPlanConfirmation({
  isclose,
  plan,
  user_id,
  tokenPrice,
  tokenSymbol,
}) {
  const [open, setOpen] = useState(true);
  const [tokenAmount, setTokenAmount] = useState(plan?.monthly_price || "");
  const [error, setValidationError] = useState("");
  const [duration, setDuration] = useState(18);
  const dispatch = useDispatch();
 
  const [stakeLoader, setStakeLoader] = useState(false);
  const { walletProvider } = useAppKitProvider("eip155");
  const { isConnected, address } = useStableWallet();
 
  const {
    error: apiError,
    message,
    loading,
  } = useSelector((state) => state.alltopup);
 
  const minAmount = plan?.min || 0;
  const maxAmount = plan?.max || 10000;
 
  useEffect(() => {
    if (apiError) {
      const t = setInterval(() => dispatch(clearErrors()), 3000);
      return () => clearInterval(t);
    }
    if (message) {
      const t = setInterval(() => dispatch(clearMessage()), 3000);
      return () => clearInterval(t);
    }
  }, [dispatch, apiError, message]);
 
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
  const handleDurationChange = (e) => setDuration(parseInt(e.target.value, 10));
 
  const handleSaveChanges = async (e) => {
    e.preventDefault();
 
    if (!isConnected) {
      toast.error("Please connect your wallet to proceed with staking");
      return;
    }
 
    try {
      const bnbProvider = new ethers.BrowserProvider(walletProvider);
      const bnbBalance = await bnbProvider.getBalance(address);
      if (bnbBalance === 0n) {
        toast.error("Insufficient BNB balance for gas fees.");
        return;
      }
    } catch {
      toast.error("Could not fetch BNB balance. Please try again.");
      return;
    }
 
    if (!validateAmount(tokenAmount)) return;
 
    try {
      setStakeLoader(true);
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
 
      setStakeLoader(false);
      toast.success("Transaction Successful");
      isclose();
      window.location.reload();
    } catch (error) {
      toast.error(error?.error || "Error occurred");
      console.log(error);
      setStakeLoader(false);
    }
  };
 
  const monthlyRoiRate = duration === 18 ? 0.04 : 0.05;
  const estMonthlyTokens = tokenAmount ? (parseFloat(tokenAmount) * monthlyRoiRate).toFixed(2) : "0.00";
  const estMonthlyDollars = currentDollars ? (parseFloat(currentDollars) * monthlyRoiRate).toFixed(2) : "0.00";

  return (
    <>
      {stakeLoader && <MiracleWorldLoader isLoading={true} />}
      <Dialog open={open} onClose={isclose} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity" />

        <div className="fixed inset-0 z-10 max-h-screen overflow-hidden flex items-center justify-center p-4">
          <DialogPanel
            className="relative w-full max-w-lg max-h-[92vh] flex flex-col transform overflow-hidden rounded-3xl bg-gradient-to-b from-[#130630] via-[#0b041c] to-[#05010d] border border-purple-500/40 text-white shadow-[0_0_60px_rgba(168,85,247,0.22),0_0_30px_rgba(0,242,254,0.16)] transition-all"
          >
            {/* Top Neon Accent Bar */}
            <div className="pointer-events-none h-[3px] w-full bg-gradient-to-r from-purple-500 via-[#00f2fe] to-[#eaff00] shrink-0" />

            {/* Corner HUD Brackets */}
            <div className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-[#00f2fe]/70 rounded-tl-md z-20" />
            <div className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-[#eaff00]/70 rounded-tr-md z-20" />
            <div className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-purple-400/70 rounded-bl-md z-20" />
            <div className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-[#00f2fe]/70 rounded-br-md z-20" />

            {/* Ambient Gradient Glows */}
            <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br from-[#00f2fe]/15 via-purple-600/15 to-transparent blur-3xl z-0" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-gradient-to-tr from-[#eaff00]/10 via-purple-600/15 to-transparent blur-3xl z-0" />

            {/* Header */}
            <div className="px-6 py-4 border-b border-purple-500/20 bg-[#05010d]/60 flex items-center justify-between gap-3 shrink-0 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#00f2fe]/15 text-[#00f2fe] shrink-0 border border-[#00f2fe]/35 shadow-[0_0_15px_rgba(0,242,254,0.25)]">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <DialogTitle as="h3" className="text-base sm:text-lg font-black uppercase tracking-wider font-heading text-white">
                      Confirm Purchase
                    </DialogTitle>
                  </div>
                  <p className="text-[10px] font-mono text-zinc-400 flex items-center gap-2 mt-0.5 uppercase tracking-wider">
                    <span>Protocol:</span>
                    <span className="font-bold px-2 py-0.5 rounded-md bg-purple-500/20 text-[#00f2fe] border border-purple-400/35">
                      {plan?.name}
                    </span>
                  </p>
                </div>
              </div>
              <button
                onClick={isclose}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 border border-purple-500/20 transition-all cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-4 overflow-y-auto space-y-4 flex-1 relative z-10">
              {/* Interactive Lock Duration Cards */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-[1.5px] text-zinc-400">
                    Select Staking Lock Cycle
                  </label>
                  <span className="text-[10px] font-mono text-[#00f2fe]">
                    Monthly Yield Tier
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { months: 18, roi: "4%", label: "Standard Lock" },
                    { months: 24, roi: "5%", label: "Extended Boost" },
                  ].map((tier) => {
                    const active = duration === tier.months;
                    return (
                      <button
                        key={tier.months}
                        type="button"
                        onClick={() => handleDurationChange({ target: { value: String(tier.months) } })}
                        className={`relative text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          active
                            ? "bg-[#00f2fe]/10 border-[#00f2fe]/70 shadow-[0_0_20px_rgba(0,242,254,0.18)]"
                            : "bg-[#05010d]/70 border-purple-500/25 hover:border-purple-400/50"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-white">
                            <Calendar className={`w-3.5 h-3.5 ${active ? "text-[#00f2fe]" : "text-zinc-400"}`} />
                            {tier.months} Months
                          </span>
                          <span
                            className={`text-xs font-mono font-black px-2 py-0.5 rounded-lg ${
                              active
                                ? "bg-[#eaff00]/20 text-[#eaff00] border border-[#eaff00]/40"
                                : "bg-white/5 text-zinc-400 border border-white/10"
                            }`}
                          >
                            {tier.roi} ROI
                          </span>
                        </div>
                        <p className="text-[10px] font-mono text-zinc-400 mt-1.5 m-0">
                          {tier.label}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hero Stake Amount Terminal */}
              <div className="bg-[#05010d]/85 border border-purple-500/30 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-mono font-bold uppercase tracking-[1.5px] text-zinc-400">
                    Stake Amount ({tokenSymbol})
                  </label>
                  <span className="text-[11px] font-mono text-zinc-400">
                    1 {tokenSymbol} = <span className="text-[#00f2fe] font-semibold">${tokenPrice}</span>
                  </span>
                </div>

                <div className="relative flex items-center">
                  <Coins className="absolute left-3.5 w-5 h-5 text-[#00f2fe] pointer-events-none" />
                  <input
                    type="number"
                    value={tokenAmount}
                    onChange={handleAmountChange}
                    placeholder={`${minAmount}`}
                    className="w-full pl-11 pr-28 py-3 bg-[#0b041c] border border-purple-500/35 rounded-xl text-base sm:text-lg font-mono font-black text-white outline-none focus:border-[#00f2fe] transition-all"
                  />
                  <div className="absolute right-3 text-right pointer-events-none">
                    <span className="block text-xs font-mono font-black text-[#eaff00]">
                      ≈ ${currentDollars}
                    </span>
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-mono text-rose-400 font-medium m-0">
                    {error}
                  </p>
                )}
              </div>

              {/* 3-Column Protocol Telemetry Strip */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="bg-[#05010d]/70 border border-purple-500/25 rounded-xl px-3 py-2.5">
                  <span className="block text-[9px] font-mono uppercase tracking-wider text-zinc-400">
                    Min Stake
                  </span>
                  <span className="block text-xs font-mono font-bold text-white mt-0.5">
                    {minAmount} {tokenSymbol}
                  </span>
                  <span className="block text-[10px] font-mono text-zinc-500">
                    ≈${minDollars}
                  </span>
                </div>

                <div className="bg-[#05010d]/70 border border-purple-500/25 rounded-xl px-3 py-2.5">
                  <span className="block text-[9px] font-mono uppercase tracking-wider text-zinc-400">
                    Max Stake
                  </span>
                  <span className="block text-xs font-mono font-bold text-white mt-0.5 truncate">
                    {maxAmount} {tokenSymbol}
                  </span>
                  <span className="block text-[10px] font-mono text-zinc-500 truncate">
                    ≈${maxDollars}
                  </span>
                </div>

                <div className="bg-[#05010d]/70 border border-[#eaff00]/25 rounded-xl px-3 py-2.5">
                  <span className="block text-[9px] font-mono uppercase tracking-wider text-zinc-400">
                    Est. Monthly
                  </span>
                  <span className="block text-xs font-mono font-bold text-[#eaff00] mt-0.5">
                    {estMonthlyTokens} {tokenSymbol}
                  </span>
                  <span className="block text-[10px] font-mono text-[#00f2fe]">
                    ≈${estMonthlyDollars}/mo
                  </span>
                </div>
              </div>

              {apiError && (
                <div className="p-3 rounded-xl text-xs font-mono bg-rose-500/15 border border-rose-500/40 text-rose-300">
                  {apiError}
                </div>
              )}
              {message && (
                <div className="p-3 rounded-xl text-xs font-mono bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">
                  {message}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-purple-500/20 flex gap-3 shrink-0 bg-[#05010d]/80 relative z-10">
              <button
                type="button"
                onClick={isclose}
                className="flex-1 py-3 rounded-xl text-xs sm:text-sm font-mono font-bold bg-white/[0.04] hover:bg-white/[0.08] border border-purple-500/30 text-zinc-300 active:scale-[0.98] transition-all cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSaveChanges}
                disabled={loading}
                className="flex-1 py-3 rounded-xl text-xs sm:text-sm font-mono font-black uppercase tracking-[1.5px] flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_0_25px_rgba(0,242,254,0.35)] disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <Zap className="w-4 h-4 fill-current" />
                    <span>Staking</span>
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