import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllWithdrawalByid,
  deleteWithdrawal,
  clearErrors,
  clearMessage,
  getAllClaim,
} from "../../redux/withdrawalSlice";
import { getMyProfile, getMyInvestments } from "../../redux/userSlice";
import { selectUser } from "../../redux/authSlice";
import { useAppKitAccount } from "@reown/appkit/react";
import {
  Banknote,
  Clock as ClockIcon,
  Search,
  ArrowUpRight,
  History,
  ShieldCheck,
  TrendingUp,
  AlertCircle,
  Zap,
  Landmark,
  Sparkles,
  Wallet,
  CheckCircle2,
  ArrowRight,
  Filter,
  Lock,
  Hourglass,
  CalendarClock,
  Layers,
  ChevronRight,
  Activity,
  Radio,
} from "lucide-react";
import Loader from "../../components/common/Loader";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import WithdrawalModel from "../../components/modals/WithdrawalModel";
import ROIWithdrawalConfirmation from "../../components/modals/ROIWithdrawalConfirmation";
import PrincipleWithdrawal from "../../components/modals/PrincipleWithdrawal";
import BebModal from "../../components/modals/BebModal";
import RewardWithdrawal from "../../components/modals/RewardWithdrawal";
import ConnectWalletModal from "../../components/modals/ConnectWalletModal";

/* ─── Status Badge ────────────────────────────────────────────────────────── */
const getStatusBadge = (status) => {
  const s = status?.toLowerCase();
  if (s === "pending") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold font-mono bg-amber-500/15 text-amber-400 border border-amber-500/30 animate-pulse">
        <ClockIcon className="w-3 h-3" /> Pending
      </span>
    );
  }
  if (s === "approved" || s === "complete" || s === "success") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
        <ShieldCheck className="w-3 h-3" /> Approved
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold font-mono bg-red-500/15 text-red-400 border border-red-500/30">
      <AlertCircle className="w-3 h-3" /> {status || "Failed"}
    </span>
  );
};

/* ─── Helper: is today the Rewards claim day (10th of month, IST) ───────── */
const REWARDS_WITHDRAWAL_DAY = 10;
const isRewardsClaimWindowOpen = () => {
  const istDateString = new Date().toLocaleString("en-US", {
    timeZone: "Asia/Kolkata",
  });
  const istDate = new Date(istDateString).getDate();
  return istDate === REWARDS_WITHDRAWAL_DAY;
};

/* ─── Helper: days/hours remaining until a given end_date ───────────────── */
const getTimeRemaining = (endDateStr) => {
  if (!endDateStr) return null;
  const end = new Date(endDateStr).getTime();
  if (isNaN(end)) return null;

  const now = Date.now();
  const diffMs = end - now;
  if (diffMs <= 0) return { matured: true, days: 0, hours: 0 };

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  return { matured: false, days, hours };
};

/* ─── Main Component ─────────────────────────────────────────────────────── */
export default function Withdrawals() {
  const dispatch = useDispatch();
  const [filterquery, setFilterquery] = useState("");
  const [typeQuery, setTypeQuery] = useState("");

  const { singleWithdrawal, allClaim, loading, error, message } = useSelector(
    (state) => state.allwithdrawal,
  );

  const { myprofile, myinvestments } = useSelector((state) => state.users || {});
  const auth = useSelector(selectUser);

  const [bebModal, setBebModal] = useState(false);
  const [openModel, setOpenModel] = useState(false);
  const [withdrawalROIModel, setWithdrawalROIModel] = useState(false);
  const [rewardsWithdrawalModel, setRewardsWithdrawalModel] = useState(false);
  const [withdrawalPrincipleModel, setWithdrawalPrincipleModel] = useState(false);

  // Active wallet tab state
  const [activeWalletTab, setActiveWalletTab] = useState("income");

  // Ref for scrolling down smoothly
  const detailsCardRef = useRef(null);

  const { isConnected } = useAppKitAccount();
  const [openWalletModal, setOpenWalletModal] = useState(false);

  const isRewardsClaimDay = isRewardsClaimWindowOpen();

  useEffect(() => {
    if (!isConnected) {
      setOpenWalletModal(true);
    }
  }, [isConnected]);

  useEffect(() => {
    dispatch(getMyProfile());
    dispatch(getMyInvestments());
    dispatch(getAllWithdrawalByid());
    dispatch(getAllClaim({ values: { type: typeQuery, status: filterquery } }));
  }, [dispatch, filterquery, typeQuery]);

  useEffect(() => {
    if (error || message) {
      const t = setTimeout(() => {
        if (error) dispatch(clearErrors());
        if (message) dispatch(clearMessage());
      }, 3000);
      return () => clearTimeout(t);
    }
  }, [dispatch, error, message]);

  const closeAllModals = () => {
    setOpenModel(false);
    setWithdrawalROIModel(false);
    setRewardsWithdrawalModel(false);
    setWithdrawalPrincipleModel(false);
  };

  const openWithdrawalModal = (type) => {
    if (type === "rewards" && !isRewardsClaimDay) {
      return;
    }

    if (myprofile?.bep20 || myprofile?.trc20) {
      if (type === "income") setOpenModel(true);
      else if (type === "roi") setWithdrawalROIModel(true);
      else if (type === "rewards") setRewardsWithdrawalModel(true);
      else if (type === "principle") setWithdrawalPrincipleModel(true);
    } else {
      setBebModal(true);
    }
  };

  const handleSelectWalletTab = (tabKey) => {
    setActiveWalletTab(tabKey);
    if (detailsCardRef.current) {
      detailsCardRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  };

  const filteredWithdrawals = allClaim || [];

  const totalCount = filteredWithdrawals.length;
  const approvedCount = filteredWithdrawals.filter(
    (w) =>
      w?.status?.toLowerCase() === "approved" ||
      w?.status?.toLowerCase() === "complete" ||
      w?.status?.toLowerCase() === "success",
  ).length;
  const pendingCount = filteredWithdrawals.filter(
    (w) => w?.status?.toLowerCase() === "pending",
  ).length;
  const totalAmount =
    singleWithdrawal?.success && singleWithdrawal?.data
      ? parseFloat(singleWithdrawal?.data || 0)
      : filteredWithdrawals.reduce(
          (acc, curr) =>
            acc + parseFloat(curr?.amount_in_tokens || curr?.amount || 0),
          0,
        ) || 0;

  const handleClearFilters = () => {
    setFilterquery("");
    setTypeQuery("");
  };

  return (
    <div className="min-h-screen bg-[#06020e] text-zinc-100 font-body relative overflow-x-hidden">
      
      {/* ── Ambient Glow Backdrops ── */}
      <div className="pointer-events-none fixed -top-40 -left-40 w-96 h-96 sm:w-[600px] sm:h-[600px] rounded-full bg-purple-600/15 blur-[180px] -z-10" />
      <div className="pointer-events-none fixed top-1/2 -right-20 w-80 h-80 sm:w-[500px] sm:h-[500px] rounded-full bg-cyan-500/12 blur-[170px] -z-10" />
      <div className="pointer-events-none fixed bottom-10 left-10 w-80 h-80 sm:w-[500px] sm:h-[500px] rounded-full bg-[#eaff00]/8 blur-[160px] -z-10" />

      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}
      <Loader isLoading={loading} />

      {/* ── MAIN DUAL-WING VAULT TERMINAL WORKSPACE ── */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-6">

        {/* ── Section 1: Asymmetric Split Header + 2x2 Telemetry Pods ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch pb-6 border-b border-purple-500/20">
          {/* Left (6 cols): Brand & Live Status */}
          <div className="xl:col-span-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-purple-500/20 text-[#00f2fe] border border-purple-500/40 font-mono shadow-[0_0_12px_rgba(0,242,254,0.25)]">
                <Zap className="w-3.5 h-3.5 text-[#00f2fe] animate-pulse" /> NEXTGEN FINANCIAL PROTOCOL
              </div>
              <h1 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight m-0">
                Withdraw <span className="bg-gradient-to-r from-[#00f2fe] via-purple-300 to-[#eaff00] bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,242,254,0.4)]">Assets</span>
              </h1>
              <p className="text-xs sm:text-sm text-zinc-300 max-w-xl leading-relaxed m-0 font-medium">
                Access and manage instant payouts across your Working, ROI, and Capital wallets securely from anywhere.
              </p>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-emerald-400 font-bold uppercase tracking-wider">NETWORK SYNCHRONIZED</span>
            </div>
          </div>

          {/* Right (6 cols): 2x2 Compact Glass Telemetry Pods */}
          <div className="xl:col-span-6 grid grid-cols-2 gap-3.5">
            {/* 1. TOTAL REQUESTS */}
            <div className="relative p-4 rounded-2xl bg-gradient-to-br from-[#120729]/90 to-[#06020e]/95 border border-purple-500/30 flex items-center justify-between overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] to-transparent opacity-70" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono block">TOTAL REQUESTS</span>
                <div className="text-2xl sm:text-3xl font-black font-mono text-white mt-0.5">{totalCount}</div>
                <div className="text-[10px] text-zinc-400 font-mono">Lifetime logs</div>
              </div>
              <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/30 text-[#00f2fe] flex items-center justify-center shrink-0">
                <History className="w-4 h-4" />
              </div>
            </div>

            {/* 2. APPROVED */}
            <div className="relative p-4 rounded-2xl bg-gradient-to-br from-[#120729]/90 to-[#06020e]/95 border border-emerald-500/30 flex items-center justify-between overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-70" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono block">APPROVED</span>
                <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400 mt-0.5">{approvedCount}</div>
                <div className="text-[10px] text-zinc-400 font-mono">Successful payouts</div>
              </div>
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>

            {/* 3. PENDING */}
            <div className="relative p-4 rounded-2xl bg-gradient-to-br from-[#120729]/90 to-[#06020e]/95 border border-amber-500/30 flex items-center justify-between overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-70" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono block">PENDING</span>
                <div className="text-2xl sm:text-3xl font-black font-mono text-amber-400 mt-0.5">{pendingCount}</div>
                <div className="text-[10px] text-zinc-400 font-mono">In progress</div>
              </div>
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
                <ClockIcon className="w-4 h-4" />
              </div>
            </div>

            {/* 4. VOLUME */}
            <div className="relative p-4 rounded-2xl bg-gradient-to-br from-[#120729]/90 to-[#06020e]/95 border border-[#eaff00]/35 flex items-center justify-between overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00] to-transparent opacity-80" />
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono block">VOLUME</span>
                <div className="text-xl sm:text-2xl font-black font-mono text-[#eaff00] truncate mt-0.5">
                  {totalAmount.toFixed(2)} MW
                </div>
                <div className="text-[10px] text-zinc-400 font-mono">Processed volume</div>
              </div>
              <div className="w-9 h-9 rounded-xl bg-[#eaff00]/15 border border-[#eaff00]/35 text-[#eaff00] flex items-center justify-center shrink-0">
                <Wallet className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* ── Maturity Countdown Banner (If investments exist) ─────────────── */}
        {myinvestments?.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold font-heading text-white flex items-center gap-2 m-0">
              <Hourglass className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 animate-pulse" /> Maturity Countdown
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {myinvestments.map((inv) => {
                const remaining = getTimeRemaining(inv.end_date);
                const maturityDate = inv.end_date
                  ? new Date(inv.end_date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })
                  : "N/A";

                return (
                  <div
                    key={inv.id}
                    className="p-4 rounded-2xl bg-[#0b041c]/90 border border-purple-500/25 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 font-mono">
                        Stake #{inv.stake_id ?? inv.id} &middot; {parseFloat(inv.invested_amount || 0).toFixed(2)} MW
                      </span>
                      {remaining?.matured ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Hourglass className="w-4 h-4 text-amber-400 animate-pulse" />
                      )}
                    </div>

                    {remaining?.matured ? (
                      <div className="text-base font-black font-heading text-emerald-400">
                        Maturity Complete 🎉
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1.5 font-mono">
                        <span className="text-2xl font-black text-amber-400">
                          {remaining?.days ?? 0}
                          <span className="text-sm font-bold text-amber-400/70">d</span>{" "}
                          {remaining?.hours ?? 0}
                          <span className="text-sm font-bold text-amber-400/70">h</span>
                        </span>
                        <span className="text-xs text-zinc-400">left</span>
                      </div>
                    )}

                    <div className="flex items-center gap-2 text-xs text-zinc-400 pt-2 border-t border-purple-500/20 font-mono">
                      <CalendarClock className="w-3.5 h-3.5 text-[#00f2fe]" />
                      Maturity Date: <span className="font-bold text-white">{maturityDate}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Section 2: TOP 4-VAULT PROTOCOL STRIP ── */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-black font-heading text-white flex items-center gap-2.5 m-0">
              <Wallet className="w-5 h-5 text-[#00f2fe]" />
              Wallet Control Center
            </h2>
            <div className="text-[10px] font-mono text-[#00f2fe] flex items-center gap-1.5 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-ping" />
              <span>SELECT PROTOCOL VAULT</span>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {/* 1. WORKING TAB */}
            <button
              onClick={() => handleSelectWalletTab("income")}
              className={`p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden border ${
                activeWalletTab === "income"
                  ? "bg-gradient-to-br from-purple-900/60 to-[#00f2fe]/20 text-white border-[#00f2fe]/60 shadow-[0_0_20px_rgba(0,242,254,0.2)]"
                  : "bg-[#090417]/90 border-purple-500/25 text-zinc-400 hover:text-white hover:border-purple-400/50"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400">WORKING</span>
                <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-cyan-500/20 text-[#00f2fe]">PRIMARY</span>
              </div>
              <div className="text-base sm:text-lg font-mono font-black text-white truncate">
                {parseFloat(myprofile?.working || 0).toFixed(2)} MW
              </div>
            </button>

            {/* 2. ROI TAB */}
            <button
              onClick={() => handleSelectWalletTab("roi")}
              className={`p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden border ${
                activeWalletTab === "roi"
                  ? "bg-gradient-to-br from-purple-900/60 to-[#eaff00]/20 text-white border-[#eaff00]/60 shadow-[0_0_20px_rgba(234,255,0,0.2)]"
                  : "bg-[#090417]/90 border-purple-500/25 text-zinc-400 hover:text-white hover:border-purple-400/50"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400">ROI</span>
                <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#eaff00]/20 text-[#eaff00]">OPEN</span>
              </div>
              <div className="text-base sm:text-lg font-mono font-black text-white truncate">
                {parseFloat(myprofile?.non_working || 0).toFixed(2)} MW
              </div>
            </button>

            {/* 3. REWARDS TAB */}
            <button
              onClick={() => handleSelectWalletTab("rewards")}
              className={`p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden border ${
                activeWalletTab === "rewards"
                  ? "bg-gradient-to-br from-purple-900/60 to-amber-500/20 text-white border-amber-400/60 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                  : "bg-[#090417]/90 border-purple-500/25 text-zinc-400 hover:text-white hover:border-purple-400/50"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400">REWARDS</span>
                {!isRewardsClaimDay ? (
                  <Lock className="w-3 h-3 text-amber-400" />
                ) : (
                  <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-400">PERKS</span>
                )}
              </div>
              <div className="text-base sm:text-lg font-mono font-black text-white truncate">
                {parseFloat(myprofile?.reward || 0).toFixed(2)} MW
              </div>
            </button>

            {/* 4. PRINCIPLE TAB */}
            <button
              onClick={() => handleSelectWalletTab("principle")}
              className={`p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden border ${
                activeWalletTab === "principle"
                  ? "bg-gradient-to-br from-purple-900/60 to-fuchsia-500/20 text-white border-purple-400/60 shadow-[0_0_20px_rgba(168,85,247,0.2)]"
                  : "bg-[#090417]/90 border-purple-500/25 text-zinc-400 hover:text-white hover:border-purple-400/50"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400">PRINCIPLE</span>
                <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">RELEASE</span>
              </div>
              <div className="text-base sm:text-lg font-mono font-black text-white truncate">
                {parseFloat(myprofile?.principle || 0).toFixed(2)} MW
              </div>
            </button>
          </div>
        </div>

        {/* ── Section 3: PARALLEL EXECUTION CHAMBER (5 Cols) + CYBER PAYOUT STREAM (7 Cols) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">

          {/* LEFT WING (5 Cols): Active Execution Chamber */}
          <div ref={detailsCardRef} className="xl:col-span-5 flex flex-col">
            {/* WORKING WALLET */}
            {activeWalletTab === "income" && (
              <div className="relative h-full flex-1 flex flex-col justify-between gap-6 p-6 rounded-3xl bg-gradient-to-br from-[#140730]/95 via-[#0b041c]/95 to-[#06020e]/95 border border-[#00f2fe]/35 shadow-[0_20px_50px_rgba(0,0,0,0.75)] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
                <span className="pointer-events-none absolute top-3 left-3 w-2 h-2 border-t-2 border-l-2 border-[#00f2fe]" />
                <span className="pointer-events-none absolute bottom-3 right-3 w-2 h-2 border-b-2 border-r-2 border-[#eaff00]" />

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/35 text-[#00f2fe] flex items-center justify-center">
                      <Banknote className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-cyan-500/15 text-[#00f2fe] border border-cyan-400/30">
                        PRIMARY NODE
                      </span>
                      <h3 className="text-2xl font-black font-heading text-white m-0 mt-0.5">Working Wallet</h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-medium m-0">
                    Referral earnings, binary matching bonuses, and dynamic network commissions.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#05010d]/90 border border-purple-500/25 font-mono">
                    <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">Available Balance:</span>
                    <div className="text-3xl sm:text-4xl font-black text-[#eaff00] drop-shadow-[0_0_15px_rgba(234,255,0,0.4)] mt-1">
                      {parseFloat(myprofile?.working || 0).toFixed(2)} MW
                    </div>
                  </div>

                  <button
                    onClick={() => openWithdrawalModal("income")}
                    className="w-full py-4 px-6 rounded-2xl font-mono text-xs sm:text-sm font-black uppercase tracking-widest bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00] text-slate-950 hover:brightness-110 shadow-[0_0_25px_rgba(0,242,254,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    CLAIM WORKING BALANCE <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* ROI WALLET */}
            {activeWalletTab === "roi" && (
              <div className="relative h-full flex-1 flex flex-col justify-between gap-6 p-6 rounded-3xl bg-gradient-to-br from-[#140730]/95 via-[#0b041c]/95 to-[#06020e]/95 border border-[#eaff00]/35 shadow-[0_20px_50px_rgba(0,0,0,0.75)] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#eaff00] via-purple-500 to-[#00f2fe]" />
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#eaff00]/15 border border-[#eaff00]/35 text-[#eaff00] flex items-center justify-center">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-[#eaff00]/15 text-[#eaff00] border border-[#eaff00]/30">
                        ROI STREAM
                      </span>
                      <h3 className="text-2xl font-black font-heading text-white m-0 mt-0.5">Roi Wallet</h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-medium m-0">
                    ROI returns, daily interest payouts, and automated investment performance gains.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#05010d]/90 border border-purple-500/25 font-mono">
                    <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">Available ROI:</span>
                    <div className="text-3xl sm:text-4xl font-black text-[#eaff00] drop-shadow-[0_0_15px_rgba(234,255,0,0.4)] mt-1">
                      {parseFloat(myprofile?.non_working || 0).toFixed(2)} MW
                    </div>
                  </div>

                  <button
                    onClick={() => openWithdrawalModal("roi")}
                    className="w-full py-4 px-6 rounded-2xl font-mono text-xs sm:text-sm font-black uppercase tracking-widest bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00] text-slate-950 hover:brightness-110 shadow-[0_0_25px_rgba(0,242,254,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    CLAIM ROI <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* REWARDS WALLET */}
            {activeWalletTab === "rewards" && (
              <div className="relative h-full flex-1 flex flex-col justify-between gap-6 p-6 rounded-3xl bg-gradient-to-br from-[#140730]/95 via-[#0b041c]/95 to-[#06020e]/95 border border-amber-400/35 shadow-[0_20px_50px_rgba(0,0,0,0.75)] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-amber-400 via-purple-500 to-[#eaff00]" />
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-400 flex items-center justify-center">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30">
                        MILESTONES
                      </span>
                      <h3 className="text-2xl font-black font-heading text-white m-0 mt-0.5">Reward Wallet</h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-medium m-0">
                    Earn perks, promotional cashback bonuses, and special leadership milestone achievements.
                  </p>
                  {!isRewardsClaimDay && (
                    <p className="text-xs font-mono font-medium text-amber-400 flex items-center gap-1.5 m-0 pt-1">
                      <Lock className="w-3.5 h-3.5 shrink-0" /> Rewards can only be withdrawn on the {REWARDS_WITHDRAWAL_DAY}th of each month
                    </p>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#05010d]/90 border border-purple-500/25 font-mono">
                    <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">Available Rewards:</span>
                    <div className="text-3xl sm:text-4xl font-black text-[#eaff00] drop-shadow-[0_0_15px_rgba(234,255,0,0.4)] mt-1">
                      {parseFloat(myprofile?.reward || 0).toFixed(2)} MW
                    </div>
                  </div>

                  <button
                    disabled={!isRewardsClaimDay}
                    onClick={() => openWithdrawalModal("rewards")}
                    className={`w-full py-4 px-6 rounded-2xl font-mono text-xs sm:text-sm font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                      isRewardsClaimDay
                        ? "bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00] text-slate-950 hover:brightness-110 shadow-[0_0_25px_rgba(0,242,254,0.35)] cursor-pointer"
                        : "bg-zinc-800 text-zinc-500 border border-zinc-700/50 cursor-not-allowed shadow-none"
                    }`}
                  >
                    {isRewardsClaimDay ? "CLAIM REWARD BONUS" : "LOCKED"} {isRewardsClaimDay ? <ArrowUpRight className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* PRINCIPLE WALLET */}
            {activeWalletTab === "principle" && (
              <div className="relative h-full flex-1 flex flex-col justify-between gap-6 p-6 rounded-3xl bg-gradient-to-br from-[#140730]/95 via-[#0b041c]/95 to-[#06020e]/95 border border-purple-400/35 shadow-[0_20px_50px_rgba(0,0,0,0.75)] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-purple-500 via-[#00f2fe] to-[#eaff00]" />
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-purple-500/15 border border-purple-400/35 text-purple-300 flex items-center justify-center">
                      <Landmark className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-400/30">
                        CAPITAL RELEASE
                      </span>
                      <h3 className="text-2xl font-black font-heading text-white m-0 mt-0.5">Principle Wallet</h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-medium m-0">
                    Withdraw your original invested capital and securely release matured deposit holdings.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#05010d]/90 border border-purple-500/25 font-mono">
                    <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">Available Capital:</span>
                    <div className="text-3xl sm:text-4xl font-black text-[#eaff00] drop-shadow-[0_0_15px_rgba(234,255,0,0.4)] mt-1">
                      {parseFloat(myprofile?.principle || 0).toFixed(2)} MW
                    </div>
                  </div>

                  <button
                    onClick={() => openWithdrawalModal("principle")}
                    className="w-full py-4 px-6 rounded-2xl font-mono text-xs sm:text-sm font-black uppercase tracking-widest bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00] text-slate-950 hover:brightness-110 shadow-[0_0_25px_rgba(0,242,254,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    RELEASE CAPITAL <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT WING (7 Cols): CYBER PAYOUT STREAM (100% PARALLEL HEIGHT) */}
          <div className="xl:col-span-7 flex flex-col justify-between rounded-3xl bg-gradient-to-b from-[#110729]/95 via-[#0b041c]/95 to-[#06020e]/95 border border-purple-500/30 p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] min-h-[380px] overflow-hidden relative">
            <div className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] to-transparent" />

            <div className="shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-500/20">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#00f2fe]/15 border border-[#00f2fe]/35 flex items-center justify-center text-[#00f2fe]">
                  <History className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-heading text-base sm:text-lg font-black text-white m-0">
                    Withdrawal Activity Log
                  </h3>
                  <p className="text-[11px] font-mono text-zinc-400 m-0">
                    Real-time history of past payouts and network statuses
                  </p>
                </div>
              </div>

              {/* Filter Dropdowns */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative min-w-[115px]">
                  <select
                    value={filterquery}
                    onChange={(e) => setFilterquery(e.target.value)}
                    className="w-full pl-3 pr-7 py-1.5 bg-[#05010d] border border-purple-500/30 rounded-xl text-xs font-mono text-zinc-100 outline-none focus:border-[#00f2fe] cursor-pointer appearance-none"
                  >
                    <option value="" className="bg-[#0b051b] text-zinc-100">All Status</option>
                    <option value="approved" className="bg-[#0b051b] text-emerald-400">Approved</option>
                    <option value="pending" className="bg-[#0b051b] text-amber-400">Pending</option>
                    <option value="rejected" className="bg-[#0b051b] text-red-400">Rejected</option>
                  </select>
                  <Filter className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-400 pointer-events-none" />
                </div>

                <div className="relative min-w-[115px]">
                  <select
                    value={typeQuery}
                    onChange={(e) => setTypeQuery(e.target.value)}
                    className="w-full pl-3 pr-7 py-1.5 bg-[#05010d] border border-purple-500/30 rounded-xl text-xs font-mono text-zinc-100 outline-none focus:border-[#00f2fe] cursor-pointer appearance-none"
                  >
                    <option value="" className="bg-[#0b051b] text-zinc-100">All Types</option>
                    <option value="working" className="bg-[#0b051b] text-cyan-400">Working</option>
                    <option value="roi" className="bg-[#0b051b] text-[#eaff00]">Roi</option>
                    <option value="rewards" className="bg-[#0b051b] text-amber-400">Rewards</option>
                    <option value="principle" className="bg-[#0b051b] text-purple-300">Principle</option>
                  </select>
                  <Filter className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-400 pointer-events-none" />
                </div>

                {(filterquery || typeQuery) && (
                  <button
                    onClick={handleClearFilters}
                    className="px-2 py-1 text-xs font-mono text-purple-400 hover:text-[#00f2fe] transition-colors underline cursor-pointer"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            {/* Cyber Payout Timeline Stream (Replaces Old Table) */}
            {filteredWithdrawals?.length > 0 ? (
              <div className="flex-1 max-h-[320px] overflow-y-auto custom-scroll mt-4 space-y-2.5 pr-1">
                {filteredWithdrawals
                  .slice()
                  .reverse()
                  .map((item, index) => {
                    const formattedDate = item?.created_at
                      ? new Date(item.created_at).toLocaleString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "N/A";

                    return (
                      <div
                        key={index}
                        className="group rounded-2xl bg-[#05010d]/90 border border-purple-500/25 hover:border-[#00f2fe]/55 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-[#00f2fe]/30 flex items-center justify-center text-[#00f2fe] shrink-0">
                            <ArrowUpRight className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-white group-hover:text-[#00f2fe] transition-colors">
                                #WDL-{1000 + (filteredWithdrawals.length - 1 - index)}
                              </span>
                              <span className="text-[10px] font-mono font-bold text-purple-300 px-2 py-0.5 rounded-full bg-purple-500/15 border border-purple-500/30 uppercase">
                                {item?.type || "Transfer"}
                              </span>
                            </div>
                            <div className="text-[11px] font-mono text-zinc-400 mt-0.5">{formattedDate}</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                          <span className="font-mono text-sm sm:text-base font-extrabold text-[#eaff00]">
                            {parseFloat(item?.amount_in_tokens || item?.amount || 0).toFixed(2)} MW
                          </span>
                          {getStatusBadge(item?.status)}
                        </div>
                      </div>
                    );
                  })}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                <div className="relative mb-4">
                  <div className="w-20 h-20 rounded-full border border-dashed border-[#00f2fe]/40 animate-[spin_14s_linear_infinite]" />
                  <div className="absolute inset-2 rounded-full border border-purple-500/40 bg-[#05010d] flex items-center justify-center text-[#00f2fe]">
                    <History className="w-7 h-7" />
                  </div>
                </div>
                <p className="text-sm font-bold text-white m-0">
                  No Withdrawal Activity Found
                </p>
                <p className="text-xs text-zinc-400 font-mono m-0 mt-1">
                  Your processed or pending payout transactions will show up here.
                </p>
              </div>
            )}

            <div className="pt-3 mt-3 border-t border-purple-500/20 flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span>Records: {filteredWithdrawals?.length || 0}</span>
              <span className="text-[#00f2fe]">LIVE PAYOUT STREAM</span>
            </div>
          </div>

        </div>

      </div>

      {/* ── Modals (100% Functionally Preserved) ─────────────────────────── */}
      {openModel && (
        <WithdrawalModel openModel={openModel} modelClose={closeAllModals} />
      )}
      {withdrawalROIModel && (
        <ROIWithdrawalConfirmation
          openModel={withdrawalROIModel}
          modelClose={closeAllModals}
          id={auth?.id}
        />
      )}
      {rewardsWithdrawalModel && (
        <RewardWithdrawal
          openModel={rewardsWithdrawalModel}
          modelClose={closeAllModals}
          id={auth?.id}
        />
      )}
      {withdrawalPrincipleModel && (
        <PrincipleWithdrawal
          openModel={withdrawalPrincipleModel}
          modelClose={closeAllModals}
        />
      )}
      {bebModal && <BebModal handleBebClose={() => setBebModal(false)} />}
      {openWalletModal && (
        <ConnectWalletModal
          openmdoal={openWalletModal}
          setOpenWalletModal={setOpenWalletModal}
          action={"Withdraw"}
        />
      )}
    </div>
  );
}
