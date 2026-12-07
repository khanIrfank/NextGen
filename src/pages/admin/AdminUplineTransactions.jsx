import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useMemo } from "react";
import { getAllUplineTransactions } from "../../redux/withdrawalSlice";
import { Search, Filter, RefreshCw, DollarSign, Award, Activity } from "lucide-react";
import AdminPagination from "../../components/common/AdminPagination";

export default function AdminUplineTransactions() {
  const dispatch = useDispatch();
  const { allUplineTransactions, loading: uplineLoading } = useSelector(
    (state) => state.allwithdrawal
  );

  const [uplinePage, setUplinePage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const entriesPerPage = 30;

  useEffect(() => {
    fetchData();
  }, [dispatch]);

  const fetchData = async () => {
    setRefreshing(true);
    await dispatch(getAllUplineTransactions());
    setTimeout(() => setRefreshing(false), 500);
  };

  // Filter + Search
  const filteredTransactions = useMemo(() => {
    let data = allUplineTransactions || [];
    if (filterType) {
      data = data.filter((item) => item.type === filterType);
    }
    if (searchQuery) {
      data = data.filter(
        (item) =>
          item.from_user_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.to_user_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.withdrawal_id?.toString().includes(searchQuery)
      );
    }
    return data;
  }, [allUplineTransactions, filterType, searchQuery]);

  const totalUplineIncome = useMemo(
    () => filteredTransactions.reduce((acc, item) => acc + parseFloat(item.amount || 0), 0),
    [filteredTransactions]
  );

  const bonus3Count = useMemo(
    () => (allUplineTransactions || []).filter((i) => i.type === "leadership_bonus_3percent").length,
    [allUplineTransactions]
  );

  const bonus2Count = useMemo(
    () => (allUplineTransactions || []).filter((i) => i.type !== "leadership_bonus_3percent").length,
    [allUplineTransactions]
  );

  const uplineTotalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / entriesPerPage)
  );

  const currentUplineTransactions = useMemo(
    () => filteredTransactions.slice((uplinePage - 1) * entriesPerPage, uplinePage * entriesPerPage),
    [filteredTransactions, uplinePage, entriesPerPage]
  );

  const handlePageChange = (direction) => {
    if (direction === 'prev') setUplinePage((p) => Math.max(1, p - 1));
    if (direction === 'next') setUplinePage((p) => Math.min(uplineTotalPages, p + 1));
  };

  const handleClearFilters = () => {
    setFilterType("");
    setSearchQuery("");
    setUplinePage(1);
  };

  const formatCurrency = (v) =>
    v ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v) : "$0.00";

  const formatDate = (ds) => {
    if (!ds) return "";
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric", month: "short", day: "numeric",
      hour: "2-digit", minute: "2-digit"
    }).format(new Date(ds));
  };

  const getTypeColor = (type) => {
    if (type === "leadership_bonus_3percent") return "bg-amber-500/15 text-[#eaff00] border-[#eaff00]/35";
    return "bg-purple-500/15 text-[#00f2fe] border-[#00f2fe]/30";
  };

  const totalBonusCount = (bonus3Count || 0) + (bonus2Count || 0);
  const bonus3Pct = totalBonusCount > 0 ? Math.round((bonus3Count / totalBonusCount) * 100) : 50;

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">

        {/* Left 4 Cols: Network Control Spine */}
        <div className="lg:col-span-4 relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-5 flex flex-col justify-between gap-4 shadow-lg">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
          <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />

          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <div className="absolute -inset-1 rounded-2xl border border-dashed border-[#eaff00]/40 animate-[spin_16s_linear_infinite]" />
                <div className="relative w-11 h-11 rounded-2xl bg-amber-500/15 border border-[#eaff00]/35 flex items-center justify-center text-[#eaff00]">
                  <Award className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                  All Leadership Bonuses
                </h1>
                <p className="text-slate-400 text-xs mt-0.5">Admin — All Users Upline Income</p>
              </div>
            </div>
            <button
              onClick={fetchData}
              disabled={refreshing}
              className="p-2 bg-[#05010d] hover:bg-purple-500/20 border border-[#00f2fe]/35 rounded-xl text-[#00f2fe] cursor-pointer shrink-0"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>

          {/* Total Distributed Vault */}
          <div className="rounded-xl bg-[#05010d]/90 border border-emerald-500/30 p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider">Total Distributed</p>
              <p className="text-2xl font-extrabold text-[#eaff00] mt-0.5">{formatCurrency(totalUplineIncome)}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Records: {allUplineTransactions?.length || 0}</p>
            </div>
            <div className="flex items-end gap-1 h-6">
              <span className="w-1 h-2.5 rounded-full bg-[#00f2fe] animate-pulse" />
              <span className="w-1 h-6 rounded-full bg-purple-400 animate-pulse [animation-delay:150ms]" />
              <span className="w-1 h-4 rounded-full bg-[#eaff00] animate-pulse [animation-delay:300ms]" />
            </div>
          </div>

          {/* 3% vs 2% Ratio Bar */}
          <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#eaff00] font-bold">3% Bonuses: {bonus3Count}</span>
              <span className="text-[#00f2fe] font-bold">2% Bonuses: {bonus2Count}</span>
            </div>
            <div className="h-2 rounded-full bg-purple-950/60 overflow-hidden flex">
              <div className="h-full bg-gradient-to-r from-[#eaff00] to-amber-400 transition-all" style={{ width: `${bonus3Pct}%` }} />
              <div className="h-full bg-gradient-to-r from-[#00f2fe] to-purple-500 flex-1" />
            </div>
          </div>

          {/* Vertical Filters */}
          <div className="space-y-2.5 pt-2 border-t border-purple-500/20">
            <div className="grid grid-cols-3 gap-2">
              {[
                { val: "", label: "All Types" },
                { val: "leadership_bonus_3percent", label: "3% Bonus" },
                { val: "leadership_bonus_2percent", label: "2% Bonus" },
              ].map((t) => (
                <button
                  key={t.val || "all"}
                  onClick={() => { setFilterType(t.val); setUplinePage(1); }}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    filterType === t.val
                      ? "bg-purple-600/25 border-[#00f2fe]/70 text-[#00f2fe]"
                      : "bg-[#05010d] border-purple-500/25 text-slate-400 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setUplinePage(1); }}
                type="text"
                placeholder="Search by email or ID..."
                className="pl-10 pr-4 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] w-full"
              />
            </div>

            {(filterType || searchQuery) && (
              <button
                onClick={handleClearFilters}
                className="w-full py-2 text-xs font-semibold text-slate-300 hover:text-white bg-[#05010d] border border-purple-500/25 rounded-xl transition-colors cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Right 8 Cols: Live Bonus Flow Stream */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="rounded-xl bg-[#0b041c] border border-purple-500/30 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#00f2fe]" />
              <span className="text-white font-bold text-sm">Transactions</span>
            </div>
            <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30">
              {filteredTransactions.length} records
            </span>
          </div>

          {uplineLoading ? (
            <div className="flex-1 flex justify-center items-center py-16 rounded-2xl bg-[#0b041c] border border-purple-500/30">
              <div className="w-10 h-10 border-2 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
              <span className="ml-3 text-slate-400 text-sm">Loading data...</span>
            </div>
          ) : filteredTransactions.length === 0 ? (
            <div className="relative flex-1 h-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#080316] to-[#05010d] border border-purple-500/35 p-10 flex flex-col items-center justify-center text-center min-h-[360px] shadow-lg">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#05010d] border border-purple-500/40 flex items-center justify-center text-slate-400 font-mono text-xs">FROM</div>
                <div className="w-12 h-[2px] bg-gradient-to-r from-purple-500 to-[#00f2fe]" />
                <div className="w-14 h-14 rounded-full bg-purple-500/15 border border-[#00f2fe]/50 flex items-center justify-center text-[#00f2fe] animate-pulse">
                  <Activity className="w-6 h-6" />
                </div>
                <div className="w-12 h-[2px] bg-gradient-to-r from-[#00f2fe] to-[#eaff00]" />
                <div className="w-12 h-12 rounded-2xl bg-[#05010d] border border-[#00f2fe]/40 flex items-center justify-center text-[#00f2fe] font-mono text-xs">TO</div>
              </div>
              <p className="text-white font-bold text-lg">No transactions found</p>
              {(searchQuery || filterType) && (
                <p className="text-slate-400 text-xs mt-1.5">Try adjusting your filters</p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="max-h-[600px] overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                  {currentUplineTransactions.map((item, index) => (
                    <div
                      key={index}
                      className="group relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#070212] to-[#05010d] border border-purple-500/35 hover:border-[#00f2fe]/60 p-4 transition-all duration-300 shadow-lg"
                    >
                      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe]/80 via-purple-500/80 to-[#eaff00]/60 opacity-70 group-hover:opacity-100 transition-opacity" />

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-slate-400">#{(uplinePage - 1) * entriesPerPage + index + 1}</span>
                          <span className="text-xs font-mono text-[#00f2fe] bg-purple-500/15 border border-[#00f2fe]/30 px-2 py-0.5 rounded-full">
                            #{item.withdrawal_id}
                          </span>
                        </div>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-bold rounded-full border ${getTypeColor(item.type)}`}>
                          {item.type === "leadership_bonus_3percent" ? "3% Bonus" : "2% Bonus"}
                        </span>
                      </div>

                      <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">From</span>
                          <span className="text-xs text-white font-medium truncate max-w-[75%]">
                            {item.from_user_email || `User #${item.from_user_id}`}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-[1px] flex-1 bg-gradient-to-r from-purple-500/40 to-[#00f2fe]/60" />
                          <span className="text-[10px] font-bold text-[#eaff00] px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30">
                            {item.percent}%
                          </span>
                          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#00f2fe]/60 to-emerald-400/60" />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] uppercase tracking-wider text-[#00f2fe] font-semibold">To</span>
                          <span className="text-xs text-[#00f2fe] font-semibold truncate max-w-[75%]">
                            {item.to_user_email || `User #${item.to_user_id}`}
                          </span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-purple-500/20 flex items-center justify-between gap-2">
                        <span className="text-base font-extrabold text-emerald-400">+{formatCurrency(item.amount)}</span>
                        <span className="text-[11px] text-slate-400">{formatDate(item.createdAt)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {!uplineLoading && filteredTransactions.length > 0 && (
                <AdminPagination currentPage={uplinePage} totalPages={uplineTotalPages} onPageChange={handlePageChange} />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// import { useDispatch, useSelector } from "react-redux";
// import { useEffect, useState, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Loader from "../../components/common/Loader";
// import { getAllUplineTransactions } from "../../redux/withdrawalSlice";

// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.08, delayChildren: 0.15 },
//   },
// };

// const itemVariants = {
//   hidden: { y: 24, opacity: 0 },
//   visible: {
//     y: 0,
//     opacity: 1,
//     transition: { type: "spring", stiffness: 120, damping: 16 },
//   },
// };

// function StatCard({ label, value, accent }) {
//   const accentMap = {
//     gold: "from-amber-500 to-orange-500",
//     teal: "from-blue-500 to-indigo-600",
//     slate: "from-slate-500 to-slate-600",
//     rose: "from-rose-500 to-rose-600",
//   };

//   return (
//     <motion.div
//       variants={itemVariants}
//       whileHover={{ y: -6, scale: 1.02 }}
//       className="relative bg-[var(--color-ink)] border border-[var(--color-ink)] rounded-2xl p-6 overflow-hidden group transition-all duration-300 hover:border-[var(--color-warning)]"
//     >
//       <div className={`absolute top-0 left-0 w-[3px] h-full bg-gradient-to-b ${accentMap[accent] || accentMap.gold} rounded-l-2xl`} />
//       <div className="absolute -top-8 -right-8 w-24 h-24 bg-[var(--color-warning)] rounded-full blur-xl group-hover:bg-[var(--color-warning)] transition-all duration-500" />
//       <p className="text-[9px] font-black tracking-[3px] uppercase text-[var(--color-muted)] mb-2">{label}</p>
//       <h3 className="font-['Orbitron',sans-serif] text-2xl font-black text-[var(--color-ink)] tracking-tight">{value}</h3>
//     </motion.div>
//   );
// }

// export default function AdminUplineTransactions() {
//   const dispatch = useDispatch();
//   const { allUplineTransactions, loading: uplineLoading } = useSelector(
//     (state) => state.allwithdrawal
//   );

//   const [uplinePage, setUplinePage] = useState(1);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [filterType, setFilterType] = useState("");
//   const entriesPerPage = 30;

//   useEffect(() => {
//     dispatch(getAllUplineTransactions());
//   }, [dispatch]);

//   // ✅ Filter + Search
//   const filteredTransactions = useMemo(() => {
//     let data = allUplineTransactions || [];
//     if (filterType) {
//       data = data.filter((item) => item.type === filterType);
//     }
//     if (searchQuery) {
//       data = data.filter(
//         (item) =>
//           item.from_user_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//           item.to_user_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//           item.withdrawal_id?.toString().includes(searchQuery)
//       );
//     }
//     return data;
//   }, [allUplineTransactions, filterType, searchQuery]);

//   const totalUplineIncome = useMemo(
//     () => filteredTransactions.reduce((acc, item) => acc + parseFloat(item.amount || 0), 0),
//     [filteredTransactions]
//   );

//   const bonus3Count = useMemo(
//     () => (allUplineTransactions || []).filter((i) => i.type === "leadership_bonus_3percent").length,
//     [allUplineTransactions]
//   );

//   const bonus2Count = useMemo(
//     () => (allUplineTransactions || []).filter((i) => i.type !== "leadership_bonus_3percent").length,
//     [allUplineTransactions]
//   );

//   const uplineTotalPages = Math.max(
//     1,
//     Math.ceil(filteredTransactions.length / entriesPerPage)
//   );

//   const currentUplineTransactions = useMemo(
//     () => filteredTransactions.slice((uplinePage - 1) * entriesPerPage, uplinePage * entriesPerPage),
//     [filteredTransactions, uplinePage, entriesPerPage]
//   );

//   const formatCurrency = (v) =>
//     v ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v) : "$0.00";

//   const formatDate = (ds) =>
//     ds
//       ? new Intl.DateTimeFormat("en-US", {
//         year: "numeric", month: "short", day: "numeric",
//       }).format(new Date(ds))
//       : "";

//   const UPLINE_HEADERS = ["Ref", "From User", "To User", "Withdrawal ID", "Amount", "Percent", "Type", "Date"];

//   return (
//     <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-blue-950/20 to-slate-950 text-[var(--color-ink)] p-4 lg:p-8 m-4 overflow-hidden font-['Rajdhani',sans-serif]">

//       {/* Background Blobs */}
//       <div className="pointer-events-none absolute inset-0 z-0">
//         <motion.div
//           animate={{ scale: [1, 1.2, 1], x: [-40, 40, -40], y: [0, 80, 0] }}
//           transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[var(--color-primary-dark)] blur-[140px]"
//         />
//         <motion.div
//           animate={{ scale: [1.2, 1, 1.2], x: [40, -40, 40], y: [0, -80, 0] }}
//           transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-[var(--color-primary-dark)] blur-[120px]"
//         />
//       </div>

//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={containerVariants}
//         className="relative z-10 max-w-7xl mx-auto"
//       >

//         {/* Header */}
//         <motion.div
//           variants={itemVariants}
//           className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6"
//         >
//           <div className="flex items-center gap-4">
//             <div className="relative flex items-center justify-center w-14 h-14 shrink-0">
//               <div className="absolute inset-0 rounded-full border-2 border-[var(--color-warning)]" />
//               <div className="absolute -inset-[6px] rounded-full border border-[var(--color-warning)]" />
//               <span className="font-['Orbitron',sans-serif] text-xl font-black text-[var(--color-warning)] leading-none">AD</span>
//             </div>
//             <div>
//               <h1 className="font-['Orbitron',sans-serif] text-3xl lg:text-4xl font-black text-[var(--color-ink)] tracking-wider uppercase">
//                 All Leadership <span className="text-[var(--color-warning)]">Bonuses</span>
//               </h1>
//               <div className="flex items-center gap-2 mt-1">
//                 <span className="w-2 h-2 rounded-full bg-[var(--color-warning)] animate-pulse" />
//                 <p className="text-[10px] font-black uppercase tracking-[3px] text-[var(--color-muted)]">
//                   Admin — All Users Upline Income
//                 </p>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Stat Cards */}
//         <motion.div
//           variants={itemVariants}
//           className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
//         >
//           <StatCard label="Total Records" value={allUplineTransactions?.length || 0} accent="gold" />
//           <StatCard label="Total Distributed" value={formatCurrency(totalUplineIncome)} accent="teal" />
//           <StatCard label="3% Bonuses" value={bonus3Count} accent="slate" />
//           <StatCard label="2% Bonuses" value={bonus2Count} accent="rose" />
//         </motion.div>

//         {/* Filters */}
//         <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-6">
//           {/* Search */}
//           <div className="relative flex-1 group">
//             <input
//               value={searchQuery}
//               onChange={(e) => { setSearchQuery(e.target.value); setUplinePage(1); }}
//               className="w-full bg-[var(--color-ink)] backdrop-blur-xl border border-[var(--color-ink)] rounded-2xl px-12 py-3.5 text-sm text-[var(--color-ink)] placeholder-slate-600 outline-none focus:border-[var(--color-warning)] transition-all duration-200 font-['Rajdhani',sans-serif] font-semibold"
//               placeholder="Search by email or withdrawal ID..."
//             />
//             <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-muted)] group-focus-within:text-[var(--color-warning)] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//             </svg>
//           </div>

//           {/* Filter by Type */}
//           <select
//             value={filterType}
//             onChange={(e) => { setFilterType(e.target.value); setUplinePage(1); }}
//             className="bg-[var(--color-ink)] border border-[var(--color-ink)] rounded-2xl px-4 py-3.5 text-sm text-[var(--color-ink)] outline-none focus:border-[var(--color-warning)] transition-all duration-200 font-['Rajdhani',sans-serif] font-semibold appearance-none cursor-pointer"
//           >
//             <option value="" className="bg-[var(--color-navy)] text-[var(--color-ink)]">All Types</option>
//             <option value="leadership_bonus_3percent" className="bg-[var(--color-navy)] text-[var(--color-ink)]">3% Bonus</option>
//             <option value="leadership_bonus_2percent" className="bg-[var(--color-navy)] text-[var(--color-ink)]">2% Bonus</option>
//           </select>

//           {/* Clear */}
//           {(searchQuery || filterType) && (
//             <button
//               onClick={() => { setSearchQuery(""); setFilterType(""); setUplinePage(1); }}
//               className="px-4 py-3.5 text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] border border-[var(--color-ink)] rounded-2xl transition-colors"
//             >
//               Clear
//             </button>
//           )}
//         </motion.div>

//         {/* Table */}
//         <motion.div
//           variants={itemVariants}
//           className="bg-[var(--color-ink)] backdrop-blur-2xl border border-[var(--color-ink)] rounded-3xl overflow-hidden shadow-xl mb-6"
//         >
//           {uplineLoading ? (
//             <div className="flex justify-center items-center h-80"><Loader /></div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full text-left">
//                 <thead className="bg-[var(--color-ink)] border-b border-[var(--color-ink)]">
//                   <tr>
//                     {UPLINE_HEADERS.map((h) => (
//                       <th key={h} className="px-6 py-5 text-[9px] font-black uppercase tracking-[3px] text-[var(--color-muted)]">{h}</th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-[var(--color-ink)]">
//                   <AnimatePresence>
//                     {currentUplineTransactions.length > 0 ? (
//                       currentUplineTransactions.map((item, index) => (
//                         <motion.tr
//                           key={index}
//                           initial={{ opacity: 0, x: -12 }}
//                           animate={{ opacity: 1, x: 0 }}
//                           exit={{ opacity: 0 }}
//                           transition={{ delay: index * 0.03 }}
//                           className="hover:bg-[var(--color-ink)] transition-colors group"
//                         >
//                           <td className="px-6 py-5 text-[11px] font-bold text-[var(--color-muted)]">
//                             {(uplinePage - 1) * entriesPerPage + index + 1}
//                           </td>
//                           <td className="px-6 py-5 text-xs font-semibold text-[var(--color-muted)]">
//                             {item.from_user_email || `User #${item.from_user_id}`}
//                           </td>
//                           <td className="px-6 py-5 text-xs font-semibold text-[var(--color-primary)]">
//                             {item.to_user_email || `User #${item.to_user_id}`}
//                           </td>
//                           <td className="px-6 py-5 text-xs font-bold text-[var(--color-muted)]">
//                             #{item.withdrawal_id}
//                           </td>
//                           <td className="px-6 py-5 font-['Orbitron',sans-serif] text-[15px] font-black text-[var(--color-warning)]">
//                             +{formatCurrency(item.amount)}
//                           </td>
//                           <td className="px-6 py-5 font-['Orbitron',sans-serif] text-xs font-black text-[var(--color-primary)]">
//                             {item.percent}%
//                           </td>
//                           <td className="px-6 py-5">
//                             <span className="px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest bg-[var(--color-warning)] text-[var(--color-warning)] border border-[var(--color-warning)]">
//                               {item.type === "leadership_bonus_3percent" ? "3% Bonus" : "2% Bonus"}
//                             </span>
//                           </td>
//                           <td className="px-6 py-5 text-[10px] font-black uppercase tracking-widest text-[var(--color-muted)]">
//                             {formatDate(item.createdAt)}
//                           </td>
//                         </motion.tr>
//                       ))
//                     ) : (
//                       <tr>
//                         <td colSpan={8} className="px-6 py-20 text-center text-[11px] font-black uppercase tracking-[4px] text-[var(--color-muted)]">
//                           No Leadership Bonus Found
//                         </td>
//                       </tr>
//                     )}
//                   </AnimatePresence>
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </motion.div>

//         {/* Pagination */}
//         {!uplineLoading && (
//           <motion.div
//             variants={itemVariants}
//             className="flex justify-between items-center bg-[var(--color-ink)] backdrop-blur border border-[var(--color-ink)] rounded-2xl px-6 py-4"
//           >
//             <p className="text-[10px] font-black uppercase tracking-[3px] text-[var(--color-muted)]">
//               Viewing <span className="text-[var(--color-ink)]">Page {uplinePage}</span>
//               <span className="text-[var(--color-muted)]"> / {uplineTotalPages}</span>
//               <span className="text-[var(--color-muted)] ml-2">({filteredTransactions.length} records)</span>
//             </p>
//             <div className="flex gap-3">
//               <button
//                 onClick={() => setUplinePage((p) => Math.max(1, p - 1))}
//                 disabled={uplinePage === 1}
//                 className="w-10 h-10 rounded-xl bg-[var(--color-ink)] border border-[var(--color-ink)] disabled:opacity-20 hover:border-[var(--color-warning)] hover:text-[var(--color-warning)] transition-all text-[var(--color-ink)] flex items-center justify-center"
//               >
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
//                 </svg>
//               </button>
//               <button
//                 onClick={() => setUplinePage((p) => Math.min(uplineTotalPages, p + 1))}
//                 disabled={uplinePage === uplineTotalPages}
//                 className="w-10 h-10 rounded-xl bg-[var(--color-ink)] border border-[var(--color-ink)] disabled:opacity-20 hover:border-[var(--color-warning)] hover:text-[var(--color-warning)] transition-all text-[var(--color-ink)] flex items-center justify-center"
//               >
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
//                 </svg>
//               </button>
//             </div>
//           </motion.div>
//         )}

//       </motion.div>
//     </div>
//   );
// }
