import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import {
  Wallet,
  Activity,
  History,
  FileClock,
  Coins,
  Ticket,
  Landmark,
  ChevronDown,
  Sparkles,
  Zap,
  ArrowUpRight,
  ShieldCheck,
  Radio,
} from "lucide-react";
import StatsGrid from "../../components/user/StatsGrid";
import ReferralCard from "../../components/user/ReferralCard";
import UserOverview from "../../components/user/UserOverview";
import IncomeDetails from "../../components/user/IncomeDetails";
import UserTransactions from "../../components/user/UserTransactions";
import { HeroSection } from "./RankDashboard";
import TradeNow from "../../components/user/TradeNow";
import Loader from "../../components/common/Loader";

import { getAllDepositeByid } from "../../redux/depositeSlice";
import { getAllWithdrawalByid } from "../../redux/withdrawalSlice";
import { getTreeData } from "../../redux/referralSlice";
import { getUserRank } from "../../redux/rankSlice";
import { getMyProfile, selectMyProfile } from "../../redux/userSlice";
import { ROOT_API } from "../../baseurl";
import {
  calculateTotalEarnings,
  calculateBusinessForLegs,
  countTotalTeamWithActiveInactive,
} from "../../utils/dashboardUtils";
import { selectUser } from "../../redux/authSlice";
import { useAppKitAccount } from "@reown/appkit/react";

export default function Dashboard() {
  const dispatch = useDispatch();
  const [totalBusiness, setTotalBusiness] = useState(0);
  const [tokenPrice, setTokenPrice] = useState(null);
  const [tokenSymbol, setTokenSymbol] = useState("");
  const [isWalletExpanded, setIsWalletExpanded] = useState(false);
  const { isConnected, address } = useAppKitAccount();

  const fmt = (val) => parseFloat(val || 0).toFixed(2);

  const { singleDeposite, loading } = useSelector((state) => state.alldeposite);
  const { singleWithdrawal } = useSelector((state) => state.allwithdrawal);
  const { treeData } = useSelector((state) => state.referralTree);
  const { rankData } = useSelector((state) => state.rank);
  const user = useSelector(selectUser);
  const singleuser = useSelector(selectMyProfile);

  // Seamless User Data Resolver: pulls from profile or active session auth
  const currentUser = useMemo(() => {
    if (singleuser && (singleuser.id || singleuser.username || singleuser.email)) return singleuser;
    if (user && (user.id || user.username || user.email)) return user;
    return singleuser || user || {};
  }, [singleuser, user]);

  const activeUserId = currentUser?.id || currentUser?._id;
  const activeReferralCode =
    currentUser?.refferal_code ||
    currentUser?.referral_code ||
    "";

  // Memoized Calculations
  const totalEarning = useMemo(() => calculateTotalEarnings(currentUser), [currentUser]);
  const limit = useMemo(() => (currentUser?.limit_plan || 0) * 3, [currentUser]);
  const usedLimit = totalEarning;
  const percentage = Math.min(
    Math.round((Number(usedLimit) / (limit || 1)) * 100),
    100,
  );
  const totallimit = limit - totalEarning;
  const tradellimit = useMemo(() => 
    Number(currentUser?.limit_plan || 0) * 2 - (currentUser?.roi_income || 0),
    [currentUser]
  );

  const { totalDirectActiveMembers, totalDirectInactiveMembers } = useMemo(() => {
    if (!treeData) return { totalDirectActiveMembers: 0, totalDirectInactiveMembers: 0 };
    return {
      totalDirectActiveMembers: treeData.filter((u) => u?.is_active === "active").length,
      totalDirectInactiveMembers: treeData.filter((u) => u?.is_active === "inactive").length,
    };
  }, [treeData]);

  const { totalTeamCount, totalActiveMembers, totalInactiveMembers } = useMemo(() => {
    let teamCount = 0, activeCount = 0, inactiveCount = 0;
    treeData?.forEach((u) => {
      const { totalTeam, activeCount: aCount, inactiveCount: iCount } = countTotalTeamWithActiveInactive(u);
      teamCount += totalTeam;
      activeCount += aCount;
      inactiveCount += iCount;
    });
    return { totalTeamCount: teamCount, totalActiveMembers: activeCount, totalInactiveMembers: inactiveCount };
  }, [treeData]);

  const totalDeposits = useMemo(() =>
    singleDeposite?.reduce((total, deposit) => total + (deposit.amount || 0), 0) || 0,
    [singleDeposite]
  );

  const totalWithdrawals = useMemo(() =>
    singleWithdrawal?.reduce((total, withdrawal) => total + (withdrawal.amount || 0) + (withdrawal.deduction || 0), 0) || 0,
    [singleWithdrawal]
  );

  useEffect(() => {
    dispatch(getMyProfile());
    dispatch(getUserRank());
  }, [dispatch]);

  useEffect(() => {
    let timer;
    if (isWalletExpanded) {
      timer = setTimeout(() => {
        setIsWalletExpanded(false);
      }, 30000);
    }
    return () => clearTimeout(timer);
  }, [isWalletExpanded]);

  useEffect(() => {
    if (activeUserId) {
      dispatch(getAllDepositeByid(activeUserId));
      dispatch(getAllWithdrawalByid(activeUserId));
    }
    if (activeReferralCode) {
      dispatch(getTreeData(activeReferralCode));
    }
  }, [activeUserId, activeReferralCode, dispatch]);

  useEffect(() => {
    if (treeData) {
      const businessByLeg = calculateBusinessForLegs(treeData);
      const calculatedBusiness = Object.values(businessByLeg).reduce(
        (acc, value) => acc + value,
        0,
      );
      setTotalBusiness(calculatedBusiness);
    }
  }, [treeData]);

  useEffect(() => {
    const fetchTokenPrice = async () => {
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
      } catch (e) {
        console.error("Token fetch error:", e);
        setTokenPrice(1);
        setTokenSymbol("TKN");
      }
    };
    fetchTokenPrice();
  }, []);

  const displayBusiness = useMemo(() => {
    if (Number(totalBusiness) > 0) return totalBusiness;
    if (currentUser?.business) return Number(currentUser.business);
    if (currentUser?.team_business) return Number(currentUser.team_business);
    if (rankData?.teamBusiness) return Number(rankData.teamBusiness);
    return 0;
  }, [totalBusiness, currentUser, rankData]);

  const displayTeamCount = useMemo(() => {
    if (Number(totalTeamCount) > 0) return totalTeamCount;
    if (currentUser?.total_team) return Number(currentUser.total_team);
    if (rankData?.totalTeam) return Number(rankData.totalTeam);
    return 0;
  }, [totalTeamCount, currentUser, rankData]);

  const displayActiveMembers = useMemo(() => {
    if (Number(totalActiveMembers) > 0) return totalActiveMembers;
    if (currentUser?.active_members) return Number(currentUser.active_members);
    return 0;
  }, [totalActiveMembers, currentUser]);

  const displayInactiveMembers = useMemo(() => {
    if (Number(totalInactiveMembers) > 0) return totalInactiveMembers;
    if (currentUser?.inactive_members) return Number(currentUser.inactive_members);
    return 0;
  }, [totalInactiveMembers, currentUser]);

  const dashboardData = useMemo(() => ({
    user: currentUser,
    totalEarning,
    totalBusiness: displayBusiness,
    totalDeposits,
    totalWithdrawals,
    totalTeamCount: displayTeamCount,
    totalActiveMembers: displayActiveMembers,
    totalInactiveMembers: displayInactiveMembers,
    totalDirectActiveMembers,
    totalDirectInactiveMembers,
    totallimit,
  }), [
    currentUser, totalEarning, displayBusiness, totalDeposits, totalWithdrawals, 
    displayTeamCount, displayActiveMembers, displayInactiveMembers, 
    totalDirectActiveMembers, totalDirectInactiveMembers, totallimit
  ]);

  const walletList = [
    { icon: Activity, label: "Live Wallet", val: currentUser?.business, colorToken: "#eaff00", desc: "Available for live operations" },
    { icon: Wallet, label: "Roi Wallet", val: currentUser?.non_working, colorToken: "#a855f7", desc: "Automated staking yields" },
    { icon: Wallet, label: "Income Wallet", val: currentUser?.working, colorToken: "#c084fc", desc: "Network & referral earnings" },
    { icon: Wallet, label: "Rewards Wallet", val: currentUser?.reward, colorToken: "#eaff00", desc: "Milestones & leader bonuses" },
    { icon: Wallet, label: "Principle Wallet", val: currentUser?.principle, colorToken: "#d946ef", desc: "Matured capital reserves" },
    { icon: Coins, label: "Token Price", val: tokenPrice, symbol: tokenSymbol || "TKN", colorToken: "#eaff00", desc: "Real-time oracle feed" },
    { icon: FileClock, label: "GTO Income Wallet", val: currentUser?.gto_income, colorToken: "#a855f7", desc: "Global turnover pool" },
    { icon: Ticket, label: "Team TurnOver Wallet", val: currentUser?.self_team_turnover_income, colorToken: "#eaff00", desc: "Syndicate turnover share" },
    { icon: Landmark, label: "Achiever Slot Wallet", val: currentUser?.achiever_slot, colorToken: "#c084fc", desc: "VIP leadership slot bonus" },
  ];

  return (
    <div className="min-h-screen bg-[#07030e] text-[var(--color-ink)] font-sans overflow-x-hidden relative">
      <style>{`
        .custom-scroll::-webkit-scrollbar { width: 4px; height: 4px; }
        .custom-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #a855f7; border-radius: 999px; }
      `}</style>

      {/* Atmospheric Cosmic Spotlights */}
      <div className="pointer-events-none fixed top-0 left-1/4 w-[650px] h-[650px] rounded-full bg-purple-900/15 blur-[150px] -z-10" />
      <div className="pointer-events-none fixed top-1/3 right-10 w-[550px] h-[550px] rounded-full bg-[#eaff00]/5 blur-[160px] -z-10" />
      <div className="pointer-events-none fixed -bottom-20 left-1/3 w-[750px] h-[750px] rounded-full bg-fuchsia-900/10 blur-[180px] -z-10" />

      {/* Subtle Cyber Grid */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-grid opacity-30" />

      <div className="relative z-10 max-w-[1800px] mx-auto p-3 sm:p-4 md:p-6 lg:p-8 flex flex-col gap-6 sm:gap-7 lg:gap-8">
        
        {/* ══════════════════════════════════════════════════════════════════
            ROW 1: ASYMMETRICAL 3D GYROSCOPIC COCKPIT & QUANTUM CONDUIT
        ══════════════════════════════════════════════════════════════════ */}
        <div className="relative flex flex-col gap-4">
          
          {/* ── 1. PRIMARY COMMAND COCKPIT HULL ── */}
          <div className="relative rounded-3xl bg-gradient-to-br from-[#120729]/95 via-[#0b0518]/95 to-[#07030e]/95 backdrop-blur-3xl border border-purple-500/35 shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_35px_rgba(168,85,247,0.2)] overflow-hidden group p-6 sm:p-8">
            {/* Top Multi-Spectrum Laser Line */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#7e22ce] via-[#d946ef] via-[#eaff00] to-[#7e22ce] shadow-[0_0_18px_rgba(234,255,0,0.8)]" />

            {/* Corner Sci-Fi Tech Reticles */}
            <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#eaff00]" />
            <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-purple-400" />
            <span className="pointer-events-none absolute top-3 right-3 text-[9px] font-mono font-bold text-purple-400/50 hidden sm:inline">
              COCKPIT // HULL-01
            </span>

            <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-5 sm:gap-6">
              
              {/* Left Side: 3D Gyroscopic Orbital Core & Commander HUD */}
              <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                {/* 3D Gyroscopic Orbital Core */}
                <div className="relative w-18 h-18 sm:w-22 sm:h-22 2xl:w-26 2xl:h-26 shrink-0 flex items-center justify-center">
                  {/* Outer Ring with 4 Cardinal Degree Marks */}
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-purple-500/40 animate-[spin_30s_linear_infinite] flex items-center justify-center">
                    <span className="absolute top-0 text-[7px] font-mono text-[#eaff00]">00°</span>
                    <span className="absolute right-0 text-[7px] font-mono text-purple-300">90°</span>
                    <span className="absolute bottom-0 text-[7px] font-mono text-purple-300">180°</span>
                    <span className="absolute left-0 text-[7px] font-mono text-[#eaff00]">270°</span>
                  </div>

                  {/* Middle Counter-Rotating Gyro Track with Orbiting Golden Node */}
                  <div className="absolute inset-2 rounded-full border border-dotted border-[#eaff00]/60 animate-[spin_15s_linear_infinite_reverse]">
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#eaff00] shadow-[0_0_10px_#eaff00]" />
                  </div>

                  {/* Core Ambient Bloom */}
                  <div className="absolute inset-3 rounded-full bg-gradient-to-tr from-[#7e22ce] via-[#c026d3] to-[#eaff00] blur-md opacity-45 animate-pulse" />

                  {/* Center Crystal Cockpit Monogram Pod */}
                  <div className="relative w-12 h-12 sm:w-16 sm:h-16 2xl:w-18 2xl:h-18 bg-[#07030e] rounded-2xl sm:rounded-3xl border border-purple-400/60 flex flex-col items-center justify-center overflow-hidden shadow-[inset_0_0_18px_rgba(168,85,247,0.6)] group-hover:scale-105 transition-transform">
                    <span className="text-lg sm:text-2xl font-black font-mono bg-gradient-to-br from-white via-purple-200 to-[#eaff00] bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(234,255,0,0.6)]">
                      {currentUser?.fullname?.substring(0, 2).toUpperCase() ||
                        currentUser?.username?.substring(0, 2).toUpperCase() ||
                        "MW"}
                    </span>
                  </div>

                  {/* Live Pulse Beacon */}
                  <div className="absolute bottom-0 right-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#07030e] flex items-center justify-center border border-purple-500/60 shadow-lg">
                    <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#eaff00] shadow-[0_0_12px_#eaff00] animate-pulse" />
                  </div>
                </div>

                {/* Commander Profile HUD */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#eaff00]">
                      COMMANDER PILOT // CONSOLE
                    </span>
                    <span className="text-zinc-600 font-mono text-xs">/</span>
                    <span className="text-[10px] text-purple-300 font-mono tracking-widest uppercase">
                      LEVEL 4 COCKPIT
                    </span>
                  </div>

                  <h1 className="font-heading text-xl sm:text-3xl font-extrabold tracking-tight leading-tight m-0 text-white flex flex-wrap items-center gap-2 sm:gap-3">
                    Hello,{" "}
                    <span className="bg-gradient-to-r from-white via-purple-200 to-[#eaff00] bg-clip-text text-transparent font-black truncate max-w-[200px] sm:max-w-none drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                      {currentUser?.fullname ||
                        currentUser?.name ||
                        currentUser?.username ||
                        "demo"}
                    </span>
                  </h1>

                  {/* Identity Pills Strip */}
                  <div className="flex flex-wrap items-center gap-2 mt-2 sm:mt-2.5">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#05020a]/90 border border-purple-500/30 text-[10px] sm:text-[11px] font-mono font-medium text-zinc-300 shadow-inner">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isConnected || currentUser?.bep20_address || currentUser?.bep20
                            ? "bg-[#eaff00] shadow-[0_0_8px_#eaff00] animate-pulse"
                            : "bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.5)]"
                        }`}
                      />
                      <span>
                        {isConnected && address
                          ? `${address.slice(0, 5)}....${address.slice(-4)}`
                          : (currentUser?.bep20_address || currentUser?.bep20)
                          ? `${(currentUser.bep20_address || currentUser.bep20).slice(0, 5)}....${(currentUser.bep20_address || currentUser.bep20).slice(-4)}`
                          : "N/A"}
                      </span>
                      <span className="text-[8px] sm:text-[9px] px-1 rounded bg-purple-500/20 text-purple-300 font-mono">
                        BEP-20
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-purple-500/20 border border-purple-500/40 text-[10px] sm:text-[11px] font-bold text-purple-300 font-mono tracking-wide uppercase shadow-sm">
                      <span className="text-zinc-400">RANK:</span>
                      <span className="text-[#eaff00] font-black">
                        {rankData?.currentRank?.name || currentUser?.current_rank || "Unranked"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center: Live Cyber Radar Scanner & Telemetry Equalizer (Shown on 2xl screens where wide space permits) */}
              <div className="hidden 2xl:flex items-center gap-4 px-4 py-2.5 rounded-2xl bg-[#06020c]/90 border border-purple-500/30 shadow-[inset_0_0_20px_rgba(168,85,247,0.15)] backdrop-blur-xl shrink-0">
                {/* 3D Spinning Radar Sensor */}
                <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
                  <div className="absolute inset-0 rounded-full border border-purple-500/40" />
                  <div className="absolute inset-1.5 rounded-full border border-dashed border-[#eaff00]/50 animate-[spin_8s_linear_infinite]" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-[#eaff00]/25 to-transparent animate-[spin_3s_linear_infinite]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#eaff00] shadow-[0_0_8px_#eaff00] animate-ping" />
                </div>

                {/* Animated 8-Band Cyber Equalizer Waveform */}
                <div className="flex items-center gap-1.5 h-6">
                  {[40, 75, 55, 95, 60, 85, 45, 90].map((h, i) => (
                    <div
                      key={i}
                      className="w-1 rounded-full animate-pulse"
                      style={{
                        height: `${h}%`,
                        backgroundColor: i % 2 === 0 ? '#eaff00' : '#a855f7',
                        boxShadow: i % 2 === 0 ? '0 0 6px #eaff00' : '0 0 6px #a855f7',
                        animationDuration: `${0.8 + (i % 4) * 0.25}s`,
                      }}
                    />
                  ))}
                </div>

                {/* Real-time Telemetry Data Feed */}
                <div className="flex flex-col gap-0.5 font-mono text-[9px] text-zinc-400">
                  <div className="flex items-center gap-1.5">
                    <span className="text-zinc-500">FEED:</span>
                    <span className="text-[#eaff00] font-bold">BSC LIVE</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-zinc-500">PING:</span>
                    <span className="text-purple-300 font-bold">14ms NOMINAL</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Oracle Telemetry & Action Ignition Triggers */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full xl:w-auto shrink-0 justify-start xl:justify-end">
                {/* Live Oracle Feed */}
                {tokenPrice && (
                  <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#05020a]/95 border border-purple-500/35 shadow-inner shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[#eaff00] shadow-[0_0_8px_#eaff00] animate-pulse" />
                    <div>
                      <p className="text-[8px] font-mono font-bold text-zinc-400 uppercase tracking-widest leading-none">
                        1 {tokenSymbol || "MW"} ORACLE
                      </p>
                      <p className="text-xs sm:text-sm font-black font-mono text-[#eaff00] leading-none mt-1">
                        ${tokenPrice}
                      </p>
                    </div>
                  </div>
                )}

                {/* Ignition Button: Start Stacking */}
                <Link
                  to="/user/topup"
                  className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-2xl text-black font-black text-xs tracking-wider uppercase no-underline bg-gradient-to-r from-[#9333ea] via-[#c026d3] to-[#eaff00] shadow-[0_0_25px_rgba(234,255,0,0.45)] border border-[#eaff00]/80 hover:shadow-[0_0_35px_rgba(234,255,0,0.65)] hover:scale-102 active:scale-95 transition-all flex items-center justify-center gap-2 group/btn cursor-pointer shrink-0"
                >
                  <Zap className="w-3.5 h-3.5 text-black fill-black animate-pulse" />
                  <span>Activate Stacking</span>
                  <span className="text-xs font-bold group-hover/btn:translate-x-1 transition-transform">&rarr;</span>
                </Link>

                {/* Obsidian Button: Withdraw */}
                <Link
                  to="/user/withdrawal"
                  className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-2xl text-zinc-200 hover:text-white font-extrabold text-xs tracking-wider uppercase no-underline bg-[#07030e]/90 hover:bg-white/[0.08] border border-purple-500/40 hover:border-[#eaff00]/70 shadow-[0_0_15px_rgba(168,85,247,0.15)] active:scale-95 transition-all flex items-center justify-center cursor-pointer shrink-0"
                >
                  Withdraw
                </Link>
              </div>

            </div>
          </div>

          {/* ── 2. QUANTUM ENERGY CONDUIT PIPELINE (CONNECTED TELEMETRY DOCK) ── */}
          <div className="relative rounded-3xl bg-[#090414]/90 backdrop-blur-2xl border border-purple-500/25 p-4 sm:p-5 shadow-[0_15px_45px_rgba(0,0,0,0.8)] overflow-hidden">
            {/* Header Telemetry Bar */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-purple-500/15 px-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#eaff00] shadow-[0_0_8px_#eaff00] animate-pulse" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-300">
                  QUANTUM VAULT PIPELINE // 4 ACTIVE CONDUITS
                </span>
              </div>
              <span className="text-[9px] font-mono font-bold text-[#eaff00] uppercase tracking-wider">
                REAL-TIME BALANCE SYNC
              </span>
            </div>

            {/* 4 Connected Vault Conduit Pods */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 relative">
              {walletList.map((item, idx) => {
                const isAlwaysVisibleMobile = idx === 0;
                const isAlwaysVisibleDesktop = idx < 4;
                const shouldShow = isWalletExpanded || (window.innerWidth >= 768 ? isAlwaysVisibleDesktop : isAlwaysVisibleMobile);

                if (!shouldShow) return null;

                return (
                  <div
                    key={idx}
                    className="group relative flex flex-col justify-between p-4 rounded-2xl bg-gradient-to-br from-[#0e0621]/95 via-[#090317]/95 to-[#06020c]/95 hover:from-[#19093b]/95 hover:to-[#0c041c]/95 border border-purple-500/25 hover:border-[#eaff00]/65 transition-all duration-300 hover:shadow-[0_12px_30px_rgba(168,85,247,0.25)] hover:-translate-y-1 overflow-hidden min-h-[145px]"
                  >
                    {/* Top Laser Hairline */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#eaff00] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                    {/* Faint Cybernetic Icon Watermark in Background (Eliminates empty space!) */}
                    <item.icon className="pointer-events-none absolute -right-2 -bottom-2 w-20 h-20 text-white/[0.04] group-hover:text-purple-400/[0.12] group-hover:scale-120 group-hover:rotate-6 transition-all duration-500" />

                    {/* Top Bar: Icon + Telemetry Chip */}
                    <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-110 shadow-sm"
                        style={{
                          borderColor: `color-mix(in srgb, ${item.colorToken} 40%, transparent)`,
                          background: `color-mix(in srgb, ${item.colorToken} 12%, transparent)`,
                        }}
                      >
                        <item.icon className="w-5 h-5" style={{ color: item.colorToken }} />
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="text-[8px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30">
                          VAULT // 0{idx + 1}
                        </span>
                      </div>
                    </div>

                    {/* Mid Section: Label, Balance & Animated Pulse Sparkline */}
                    <div className="relative z-10 my-1">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 group-hover:text-zinc-200 transition-colors">
                          {item.label}
                        </p>
                        <span className="text-[8px] font-mono text-[#eaff00] font-bold opacity-75 flex items-center gap-1">
                          <span className="w-1 h-1 rounded-full bg-[#eaff00] animate-ping" />
                          SYNCED
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-2 mt-0.5">
                        <p className="text-xl sm:text-2xl font-black font-mono text-white leading-tight truncate">
                          {item.label === "Token Price" ? (item.val ?? "0") : fmt(item.val)}{" "}
                          <span className="text-xs font-bold text-[#eaff00]">
                            {item.symbol || "$"}
                          </span>
                        </p>
                      </div>

                      {/* Animated Glowing Mini Sparkline Wave (Fills the space!) */}
                      <div className="w-full h-4 mt-1.5 overflow-hidden flex items-center">
                        <svg className="w-full h-full opacity-60 group-hover:opacity-100 transition-opacity" viewBox="0 0 100 20" fill="none">
                          <path
                            d={
                              idx % 2 === 0
                                ? "M0 15 Q 25 5, 50 15 T 100 5"
                                : "M0 8 Q 30 18, 60 8 T 100 12"
                            }
                            stroke={item.colorToken}
                            strokeWidth="1.75"
                            strokeDasharray="4 2"
                            className="animate-pulse"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Bottom Dynamic Flow Meter Bar */}
                    <div className="relative z-10 w-full bg-[#05020a] rounded-full h-1 mt-1 overflow-hidden border border-purple-500/20">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min(100, Math.max(20, (Number(item.val) || 0) > 0 ? 85 : 28))}%`,
                          backgroundColor: item.colorToken,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Expand / Collapse All Wallets Conduit Toggle */}
            <button
              onClick={() => setIsWalletExpanded((prev) => !prev)}
              className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 hover:text-[#eaff00] bg-white/[0.02] hover:bg-white/[0.05] rounded-xl border border-purple-500/20 transition-all cursor-pointer"
            >
              <span>{isWalletExpanded ? "Collapse Auxiliary Vaults" : "Access Auxiliary Vaults (Principle / GTO / Turnover / Achiever)"}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isWalletExpanded ? "rotate-180 text-[#eaff00]" : ""}`} />
            </button>
          </div>

        </div>

        {/* ══════════════════════════════════════════════════════════════════
            ROW 2: REDESIGNED ASYMMETRICAL INCOME STREAM MATRIX (11 STREAMS)
        ══════════════════════════════════════════════════════════════════ */}
        <div className="w-full">
          <StatsGrid user={currentUser} loading={loading} />
        </div>

        {/* ══════════════════════════════════════════════════════════════════
            ROW 3: ASYMMETRIC MULTI-TIER COMMAND DECK (UNIQUE LAYOUT)
            TIER A: RANK ASCENSION (LEFT 8) + NETWORK TELEMETRY (RIGHT 4)
            TIER B: PERFORMANCE ANALYTICS (LEFT 7) + REFERRAL PASSCARD (RIGHT 5)
        ══════════════════════════════════════════════════════════════════ */}
        <div className="flex flex-col gap-6 sm:gap-7">
          {/* TIER A: RANK ASCENSION + NETWORK TELEMETRY */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
            <div className="lg:col-span-8 flex flex-col">
              <HeroSection
                currentRank={
                  rankData?.currentRank?.name
                    ? rankData.currentRank
                    : {
                        name:
                          currentUser?.current_rank ||
                          user?.current_rank ||
                          "Unranked",
                      }
                }
                nextRank={rankData?.nextRank || null}
                teamBusiness={
                  rankData?.teamBusiness ??
                  currentUser?.team_business ??
                  currentUser?.business ??
                  displayBusiness ??
                  0
                }
                progressPercent={
                  rankData?.progressPercent ??
                  currentUser?.progress_percent ??
                  0
                }
                directRequirement={rankData?.directRequirement || null}
              />
            </div>

            {/* Network Telemetry & Node Synchronization */}
            <div className="lg:col-span-4 relative rounded-2xl md:rounded-3xl bg-gradient-to-br from-[#120729]/95 via-[#0b0518]/95 to-[#06020e]/95 backdrop-blur-2xl border border-[#00f2fe]/30 p-5 sm:p-6 shadow-[0_15px_45px_rgba(0,0,0,0.8)] overflow-hidden group flex flex-col justify-between">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] to-transparent opacity-80" />
              <span className="pointer-events-none absolute top-2.5 left-2.5 w-2 h-2 border-t-2 border-l-2 border-[#00f2fe]/80" />
              <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-2 h-2 border-b-2 border-r-2 border-[#eaff00]/80" />

              <UserOverview
                data={dashboardData}
                showTradeNow={true}
                user={currentUser}
                tradellimit={tradellimit}
                TradeNowComponent={<TradeNow user={currentUser} />}
              />
            </div>
          </div>

          {/* TIER B: PERFORMANCE ANALYTICS (LEFT 7) + REFERRAL PASSCARD (RIGHT 5) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
            <div className="lg:col-span-7 flex flex-col">
              <IncomeDetails
                totalBusiness={displayBusiness}
                totalWithdrawals={totalWithdrawals}
                totalDeposits={totalDeposits}
                totalTeamCount={displayTeamCount}
                totalEarning={totalEarning}
                user={currentUser}
              />
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <ReferralCard user={currentUser} />
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════════
            ROW 4: TRANSACTIONS (CLEAN CYBER HUD)
        ══════════════════════════════════════════════════════════════════ */}
        <div className="relative rounded-2xl md:rounded-3xl bg-gradient-to-b from-[#110729]/95 via-[#0c051e]/95 to-[#07030e]/95 backdrop-blur-3xl border border-purple-500/30 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_35px_rgba(168,85,247,0.15)] overflow-hidden">
          {/* Top Multi-Spectrum Laser Line */}
          <div className="h-[2.5px] w-full bg-gradient-to-r from-transparent via-[#7e22ce] via-[#00f2fe] to-transparent shadow-[0_0_15px_rgba(0,242,254,0.6)]" />
          <span className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00f2fe]" />
          <span className="pointer-events-none absolute bottom-3 right-3 w-2.5 h-2.5 border-b-2 border-r-2 border-purple-400" />

          <div className="p-5 sm:p-7">
            {/* Header: Exact structure matching old design with Cyber Glow */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-purple-500/20">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00f2fe] shadow-[0_0_10px_#00f2fe] animate-pulse" />
                <h3 className="font-heading text-sm sm:text-base font-extrabold uppercase tracking-widest text-[#00f2fe] m-0">
                  TRANSACTIONS
                </h3>
              </div>

              {/* Circular Refresh / History Action Icon */}
              <button
                type="button"
                onClick={() => {
                  const targetId = currentUser?.id || user?.id;
                  if (targetId) {
                    dispatch(getAllDepositeByid(targetId));
                    dispatch(getAllWithdrawalByid(targetId));
                  }
                }}
                className="w-8 h-8 rounded-full bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400 hover:text-white hover:bg-cyan-500/30 hover:border-cyan-400 shadow-[0_0_12px_rgba(0,242,254,0.25)] transition-all cursor-pointer"
                title="Refresh Ledger"
              >
                <History className="w-4 h-4" />
              </button>
            </div>

            {/* List */}
            <div className="w-full">
              <UserTransactions />
            </div>
          </div>
        </div>
      </div>

      <Loader isLoading={loading} />
    </div>
  );
}
