// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import SuccessAlert from "../../components/common/SuccessAlert";
// import ErrorAlert from "../../components/common/ErrorAlert";
// import {
//   getReadyAchieverBatches,
//   approveAchieverBatch,
//   clearErrors,
//   clearMessage,
//   clearAchieverBatchErrors,
// } from "../../redux/rankSlice";
// import {
//   Trophy,
//   RefreshCw,
//   Users,
//   DollarSign,
//   Award,
//   CheckCircle,
//   AlertTriangle,
//   X,
// } from "lucide-react";

// export default function AdminAchieverBatches() {
//   const dispatch = useDispatch();
//   const [refreshing, setRefreshing] = useState(false);
//   const [confirmRankId, setConfirmRankId] = useState(null);

//   const {
//     achieverBatches,
//     achieverBatchesLoading,
//     achieverBatchesError,
//     approveLoading,
//     approveError,
//     message,
//   } = useSelector((state) => state.rank);

//   useEffect(() => {
//     fetchData();
//   }, [dispatch]);

//   const fetchData = async () => {
//     setRefreshing(true);
//     await dispatch(getReadyAchieverBatches());
//     setTimeout(() => setRefreshing(false), 500);
//   };

//   useEffect(() => {
//     if (achieverBatchesError || approveError) {
//       const t = setTimeout(() => dispatch(clearAchieverBatchErrors()), 3000);
//       return () => clearTimeout(t);
//     }
//     if (message) {
//       const t = setTimeout(() => dispatch(clearMessage()), 3000);
//       return () => clearTimeout(t);
//     }
//   }, [dispatch, achieverBatchesError, approveError, message]);

//   const handleApproveClick = (rankId) => setConfirmRankId(rankId);
//   const handleCancelConfirm = () => setConfirmRankId(null);

//   const handleConfirmApprove = () => {
//     if (confirmRankId) {
//       dispatch(approveAchieverBatch(confirmRankId));
//       setConfirmRankId(null);
//     }
//   };

//   const totalBatches = achieverBatches?.length || 0;
//   const totalPendingUsers = achieverBatches?.reduce(
//     (sum, b) => sum + (b.pendingUsers?.length || 0),
//     0
//   );
//   const totalPoolAmount = achieverBatches?.reduce(
//     (sum, b) => sum + (Number(b.totalPool) || 0),
//     0
//   );

//   const confirmBatch = achieverBatches?.find((b) => b.rankId === confirmRankId);

//   return (
//     <div className="min-h-screen bg-[var(--color-abyss)] p-4 md:p-6 text-[var(--color-ink)]">
//       <div className="relative max-w-[1600px] mx-auto space-y-6">

//         {/* Header */}
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//           <div className="flex items-center gap-3">
//             <div className="p-3 rounded-2xl bg-purple-500/15 text-[#00f2fe] shadow-md border border-[var(--color-primary)]/30">
//               <Trophy className="w-6 h-6 text-[var(--color-primary)]" />
//             </div>
//             <div>
//               <h1 className="text-2xl md:text-3xl font-bold text-[var(--color-ink)] font-heading">
//                 Achiever Bonus Batches
//               </h1>
//               <p className="text-[var(--color-muted)] text-sm mt-1">
//                 Review and approve slot-based achiever bonus payouts
//               </p>
//             </div>
//           </div>
//           <button
//             onClick={fetchData}
//             disabled={refreshing}
//             className="group flex items-center gap-2 px-4 py-2 bg-[var(--color-navy)] hover:bg-purple-500/15 hover:text-[#00f2fe] border border-[var(--color-navy-light)] rounded-xl text-[var(--color-ink)] font-medium transition-all duration-300 disabled:opacity-50"
//           >
//             <RefreshCw className={`w-4 h-4 transition-transform duration-500 ${refreshing ? "animate-spin" : "group-hover:rotate-180"}`} />
//             <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
//           </button>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
//           <div className="relative overflow-hidden rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-5">
//             <div className="relative">
//               <p className="text-[var(--color-muted)] text-sm font-medium mb-1">Ready Batches</p>
//               <p className="text-2xl font-bold text-[var(--color-ink)]">{totalBatches}</p>
//               <p className="text-xs text-[var(--color-muted)] mt-1">Waiting for approval</p>
//             </div>
//             <div className="absolute right-5 top-5 p-3 rounded-xl bg-purple-500/15">
//               <Award className="w-6 h-6 text-[#00f2fe]" />
//             </div>
//           </div>

//           <div className="relative overflow-hidden rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-5">
//             <div className="relative">
//               <p className="text-[var(--color-muted)] text-sm font-medium mb-1">Pending Users</p>
//               <p className="text-2xl font-bold text-[var(--color-warning-text)]">{totalPendingUsers}</p>
//               <p className="text-xs text-[var(--color-muted)] mt-1">Across all ready batches</p>
//             </div>
//             <div className="absolute right-5 top-5 p-3 rounded-xl bg-[var(--color-warning-bg)]">
//               <Users className="w-6 h-6 text-[var(--color-warning-text)]" />
//             </div>
//           </div>

//           <div className="relative overflow-hidden rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-5">
//             <div className="relative">
//               <p className="text-[var(--color-muted)] text-sm font-medium mb-1">Total Pool Value</p>
//               <p className="text-2xl font-bold text-[var(--color-success-text)]">
//                 ${totalPoolAmount.toFixed(2)}
//               </p>
//               <p className="text-xs text-[var(--color-muted)] mt-1">Sum of ready batch pools</p>
//             </div>
//             <div className="absolute right-5 top-5 p-3 rounded-xl bg-[var(--color-success-bg)]">
//               <DollarSign className="w-6 h-6 text-[var(--color-success-text)]" />
//             </div>
//           </div>
//         </div>

//         {message && <SuccessAlert message={message} />}
//         {(achieverBatchesError || approveError) && (
//           <ErrorAlert error={achieverBatchesError || approveError} />
//         )}

//         {/* Batches List */}
//         {achieverBatchesLoading ? (
//           <div className="flex justify-center items-center py-16">
//             <div className="w-10 h-10 border-2 border-[var(--color-primary-light)] border-t-[var(--color-primary)] rounded-full animate-spin"></div>
//             <span className="ml-3 text-[var(--color-muted)] text-sm">Loading batches...</span>
//           </div>
//         ) : totalBatches === 0 ? (
//           <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] text-center py-16">
//             <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--color-abyss)] border border-[var(--color-navy-light)] flex items-center justify-center">
//               <Trophy className="w-8 h-8 text-[var(--color-muted)]" />
//             </div>
//             <p className="text-[var(--color-ink)] font-medium text-base">No batches ready for approval</p>
//             <p className="text-[var(--color-muted)] text-xs mt-1">
//               Batches appear here once all slots for a rank are filled
//             </p>
//           </div>
//         ) : (
//           <div className="space-y-6">
//             {achieverBatches.map((batch) => (
//               <div
//                 key={batch.rankId}
//                 className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-xl overflow-hidden"
//               >
//                 {/* Batch Header */}
//                 <div className="p-5 border-b border-[var(--color-navy-light)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//                   <div className="flex items-center gap-3">
//                     <div className="p-2.5 rounded-xl bg-purple-500/15">
//                       <Award className="w-5 h-5 text-[#00f2fe]" />
//                     </div>
//                     <div>
//                       <h2 className="text-[var(--color-ink)] font-semibold text-lg">{batch.rankName}</h2>
//                       <p className="text-xs text-[var(--color-muted)]">
//                         Slots filled: {batch.slotsUsed}/{batch.maxSlots} · Pool: $
//                         {Number(batch.totalPool).toFixed(2)} · Per user: $
//                         {(Number(batch.totalPool) / batch.maxSlots).toFixed(2)}
//                       </p>
//                     </div>
//                   </div>
//                   <button
//                     onClick={() => handleApproveClick(batch.rankId)}
//                     disabled={approveLoading}
//                     className="flex items-center gap-2 px-4 py-2 bg-[var(--color-success-text)] hover:opacity-90 text-white rounded-xl font-medium transition-all duration-300 disabled:opacity-50 whitespace-nowrap"
//                   >
//                     <CheckCircle className="w-4 h-4" />
//                     Approve Batch
//                   </button>
//                 </div>

//                 {/* Pending Users Table */}
//                 <div className="overflow-x-auto custom-scroll">
//                   <table className="w-full">
//                     <thead className="bg-[var(--color-navy)] border-b border-[var(--color-navy-light)]">
//                       <tr>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Slot</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">User</th>
//                         <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Referral Code</th>
//                         <th className="px-4 py-3 text-right text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Amount</th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-[var(--color-navy-light)]">
//                       {batch.pendingUsers?.map((u) => (
//                         <tr key={u.transaction_id} className="hover:bg-purple-500/15/40 transition-all duration-300">
//                           <td className="px-4 py-3 text-sm text-[var(--color-muted)] font-mono">#{u.slot_number}</td>
//                           <td className="px-4 py-3">
//                             <div className="text-sm font-medium text-[var(--color-ink)]">{u.fullname || u.username || "N/A"}</div>
//                           </td>
//                           <td className="px-4 py-3 text-sm text-[var(--color-muted)]">{u.refferal_code || "N/A"}</td>
//                           <td className="px-4 py-3 text-right text-sm font-semibold text-[var(--color-success-text)]">
//                             ${Number(u.amount).toFixed(2)}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Approve Confirmation Modal */}
//       {confirmRankId && (
//         <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
//           <div className="bg-[var(--color-navy)] border border-[var(--color-navy-light)] rounded-xl shadow-2xl w-full max-w-md p-6 relative">
//             <button
//               onClick={handleCancelConfirm}
//               className="absolute top-4 right-4 text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
//             >
//               <X className="w-5 h-5" />
//             </button>

//             <div className="flex items-center gap-3 mb-4">
//               <div className="p-2.5 rounded-xl bg-[var(--color-warning-bg)]">
//                 <AlertTriangle className="w-5 h-5 text-[var(--color-warning-text)]" />
//               </div>
//               <h3 className="text-lg font-semibold text-[var(--color-ink)]">Confirm Approval</h3>
//             </div>

//             <p className="text-sm text-[var(--color-muted)] mb-2">
//               You're about to approve <span className="text-[var(--color-ink)] font-medium">{confirmBatch?.rankName}</span> batch
//               and credit <span className="text-[var(--color-ink)] font-medium">{confirmBatch?.pendingUsers?.length}</span> users.
//             </p>
//             <p className="text-sm text-[var(--color-error-text)] mb-6">
//               This action is permanent and cannot be undone — this batch will never trigger again.
//             </p>

//             <div className="flex items-center justify-end gap-3">
//               <button
//                 onClick={handleCancelConfirm}
//                 className="px-4 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-[var(--color-ink)] font-medium hover:bg-[var(--color-navy-light)] transition-colors"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleConfirmApprove}
//                 disabled={approveLoading}
//                 className="px-4 py-2 bg-[var(--color-success-text)] hover:opacity-90 text-white rounded-xl font-medium transition-all disabled:opacity-50"
//               >
//                 {approveLoading ? "Approving..." : "Yes, Approve"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import {
  getReadyAchieverBatches,
  approveAchieverBatch,
  clearErrors,
  clearMessage,
  clearAchieverBatchErrors,
} from "../../redux/rankSlice";
import {
  Trophy,
  RefreshCw,
  Users,
  DollarSign,
  Award,
  CheckCircle,
  AlertTriangle,
  X,
  Search,
  Filter,
} from "lucide-react";

export default function AdminAchieverBatches() {
  const dispatch = useDispatch();
  const [refreshing, setRefreshing] = useState(false);
  const [confirmRankId, setConfirmRankId] = useState(null);

  // NEW: filter state
  const [selectedRank, setSelectedRank] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const {
    achieverBatches,
    achieverBatchesLoading,
    achieverBatchesError,
    approveLoading,
    approveError,
    message,
  } = useSelector((state) => state.rank);

  useEffect(() => {
    fetchData();
  }, [dispatch]);

  const fetchData = async () => {
    setRefreshing(true);
    await dispatch(getReadyAchieverBatches());
    setTimeout(() => setRefreshing(false), 500);
  };

  useEffect(() => {
    if (achieverBatchesError || approveError) {
      const t = setTimeout(() => dispatch(clearAchieverBatchErrors()), 3000);
      return () => clearTimeout(t);
    }
    if (message) {
      const t = setTimeout(() => dispatch(clearMessage()), 3000);
      return () => clearTimeout(t);
    }
  }, [dispatch, achieverBatchesError, approveError, message]);

  const handleApproveClick = (rankId) => setConfirmRankId(rankId);
  const handleCancelConfirm = () => setConfirmRankId(null);

  const handleConfirmApprove = () => {
    if (confirmRankId) {
      dispatch(approveAchieverBatch(confirmRankId));
      setConfirmRankId(null);
    }
  };

  // NEW: unique rank list for the dropdown, built from whatever batches came back
  const rankOptions = useMemo(() => {
    if (!achieverBatches) return [];
    const names = achieverBatches.map((b) => b.rankName);
    return [...new Set(names)];
  }, [achieverBatches]);

  // NEW: apply rank filter + name search (matches fullname, username or referral code)
  const filteredBatches = useMemo(() => {
    if (!achieverBatches) return [];

    const term = searchTerm.trim().toLowerCase();

    return achieverBatches
      .filter((batch) => selectedRank === "all" || batch.rankName === selectedRank)
      .map((batch) => {
        if (!term) return batch;
        const filteredUsers = (batch.pendingUsers || []).filter((u) => {
          const name = (u.fullname || u.username || "").toLowerCase();
          const code = (u.refferal_code || "").toLowerCase();
          return name.includes(term) || code.includes(term);
        });
        return { ...batch, pendingUsers: filteredUsers };
      })
      .filter((batch) => !term || (batch.pendingUsers && batch.pendingUsers.length > 0));
  }, [achieverBatches, selectedRank, searchTerm]);

  // Stats stay based on the ORIGINAL full data, not the filtered view
  const totalBatches = achieverBatches?.length || 0;
  const totalPendingUsers = achieverBatches?.reduce(
    (sum, b) => sum + (b.pendingUsers?.length || 0),
    0
  );
  const totalPoolAmount = achieverBatches?.reduce(
    (sum, b) => sum + (Number(b.totalPool) || 0),
    0
  );

  const confirmBatch = achieverBatches?.find((b) => b.rankId === confirmRankId);

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="relative max-w-7xl mx-auto space-y-6">

        {/* Top Asymmetric 12-Col Command Dock */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 5 Cols: Hero Pool Vault */}
          <div className="lg:col-span-5 relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-6 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
            <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                  <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe]">
                    <Trophy className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent font-heading">
                    Achiever Bonus Batches
                  </h1>
                  <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                    Review and approve slot-based achiever bonus payouts
                  </p>
                </div>
              </div>
              <button
                onClick={fetchData}
                disabled={refreshing}
                className="group flex items-center gap-1.5 px-3 py-2 bg-[#05010d] hover:bg-purple-500/20 border border-[#00f2fe]/35 rounded-xl text-[#00f2fe] text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-500 ${refreshing ? "animate-spin" : "group-hover:rotate-180"}`} />
                <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
              </button>
            </div>

            <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider">Total Pool Value</p>
                <p className="text-2xl font-extrabold text-[#eaff00] mt-0.5">${totalPoolAmount.toFixed(2)}</p>
                <p className="text-xs text-slate-400 mt-0.5">Sum of ready batch pools</p>
              </div>
              <div className="flex items-end gap-1 h-5">
                <span className="w-1 h-2 rounded-full bg-[#00f2fe] animate-pulse" />
                <span className="w-1 h-5 rounded-full bg-purple-400 animate-pulse [animation-delay:150ms]" />
                <span className="w-1 h-3 rounded-full bg-[#eaff00] animate-pulse [animation-delay:300ms]" />
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Stats + Filter Bar */}
          <div className="lg:col-span-7 relative flex flex-col justify-center gap-3.5 overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-5 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00]/70 via-[#00f2fe] to-purple-500" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4 flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1">Ready Batches</p>
                  <p className="text-2xl font-extrabold text-[#00f2fe]">{totalBatches}</p>
                  <p className="text-xs text-slate-400 mt-1">Waiting for approval</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-[#00f2fe]/30 flex items-center justify-center text-[#00f2fe]">
                  <Award className="w-5 h-5" />
                </div>
              </div>

              <div className="rounded-xl bg-[#05010d]/90 border border-amber-500/25 p-4 flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1">Pending Users</p>
                  <p className="text-2xl font-extrabold text-[#eaff00]">{totalPendingUsers}</p>
                  <p className="text-xs text-slate-400 mt-1">Across all ready batches</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-[#eaff00]/30 flex items-center justify-center text-[#eaff00]">
                  <Users className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
              <select
                value={selectedRank}
                onChange={(e) => setSelectedRank(e.target.value)}
                disabled={totalBatches === 0}
                className="px-3.5 py-2.5 rounded-xl bg-[#05010d] border border-purple-500/30 text-white text-sm focus:outline-none focus:border-[#00f2fe] cursor-pointer disabled:opacity-50"
              >
                <option value="all" className="bg-[#0b041c]">All Ranks</option>
                {rankOptions.map((rank) => (
                  <option key={rank} value={rank} className="bg-[#0b041c]">
                    {rank}
                  </option>
                ))}
              </select>

              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  disabled={totalBatches === 0}
                  placeholder="Search by user name or referral code..."
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#05010d] border border-purple-500/30 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] disabled:opacity-50"
                />
              </div>

              {(selectedRank !== "all" || searchTerm) && (
                <button
                  onClick={() => {
                    setSelectedRank("all");
                    setSearchTerm("");
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-[#05010d] border border-purple-500/25 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {message && <SuccessAlert message={message} />}
        {(achieverBatchesError || approveError) && (
          <ErrorAlert error={achieverBatchesError || approveError} />
        )}

        {/* Batches List */}
        {achieverBatchesLoading ? (
          <div className="flex justify-center items-center py-16 rounded-2xl bg-[#0b041c] border border-purple-500/30">
            <div className="w-10 h-10 border-2 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
            <span className="ml-3 text-slate-400 text-sm">Loading batches...</span>
          </div>
        ) : totalBatches === 0 ? (
          <div className="rounded-2xl bg-[#0b041c] border border-purple-500/30 text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#05010d] border border-purple-500/30 flex items-center justify-center">
              <Trophy className="w-8 h-8 text-[#00f2fe]" />
            </div>
            <p className="text-white font-medium text-base">No batches ready for approval</p>
            <p className="text-slate-400 text-xs mt-1">
              Batches appear here once all slots for a rank are filled
            </p>
          </div>
        ) : filteredBatches.length === 0 ? (
          <div className="rounded-2xl bg-[#0b041c] border border-purple-500/30 text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#05010d] border border-purple-500/30 flex items-center justify-center">
              <Search className="w-8 h-8 text-[#00f2fe]" />
            </div>
            <p className="text-white font-medium text-base">No matching results</p>
            <p className="text-slate-400 text-xs mt-1">
              Try a different rank or search term
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBatches.map((batch) => {
              const fillPct = batch.maxSlots > 0 ? Math.min(100, Math.round((batch.slotsUsed / batch.maxSlots) * 100)) : 0;
              return (
                <div
                  key={batch.rankId}
                  className="relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 shadow-xl p-5 space-y-5"
                >
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]/80" />

                  {/* Batch Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="p-3 rounded-xl bg-purple-500/15 border border-[#00f2fe]/30 text-[#00f2fe]">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-white font-bold text-lg">{batch.rankName}</h2>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Slots filled: <span className="text-[#00f2fe] font-semibold">{batch.slotsUsed}/{batch.maxSlots}</span> · Pool: <span className="text-[#eaff00] font-semibold">${Number(batch.totalPool).toFixed(2)}</span> · Per user: <span className="text-emerald-400 font-semibold">${(Number(batch.totalPool) / batch.maxSlots).toFixed(2)}</span>
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleApproveClick(batch.rankId)}
                      disabled={approveLoading}
                      className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-[#00f2fe]/80 hover:from-emerald-400 hover:to-[#00f2fe] text-[#05010d] font-bold rounded-xl transition-all duration-300 disabled:opacity-50 whitespace-nowrap cursor-pointer"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve Batch
                    </button>
                  </div>

                  {/* Slot Progress Bar */}
                  <div className="h-1.5 w-full rounded-full bg-[#05010d] border border-purple-500/20 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" style={{ width: `${fillPct}%` }} />
                  </div>

                  {/* 3-Column Cyber Slot Cards Grid */}
                  <div className="max-h-[340px] overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {batch.pendingUsers?.map((u) => (
                        <div
                          key={u.transaction_id}
                          className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 hover:border-[#00f2fe]/50 p-3.5 flex items-center justify-between gap-3 transition-all"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] font-mono font-bold text-[#00f2fe]">#{u.slot_number}</span>
                              <span className="text-sm font-semibold text-white truncate">{u.fullname || u.username || "N/A"}</span>
                            </div>
                            <p className="text-xs text-slate-400 font-mono mt-0.5 truncate">{u.refferal_code || "N/A"}</p>
                          </div>
                          <span className="text-sm font-extrabold text-emerald-400 shrink-0">
                            ${Number(u.amount).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Approve Confirmation Modal */}
      {confirmRankId && (
        <div className="fixed inset-0 z-50 bg-[#05010d]/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative overflow-hidden bg-[#0b041c] border border-purple-500/40 rounded-2xl shadow-[0_0_50px_rgba(168,85,247,0.2)] w-full max-w-md p-6">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <button
              onClick={handleCancelConfirm}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-amber-500/15 border border-[#eaff00]/30">
                <AlertTriangle className="w-5 h-5 text-[#eaff00]" />
              </div>
              <h3 className="text-lg font-bold text-white">Confirm Approval</h3>
            </div>

            <p className="text-sm text-slate-300 mb-2">
              You're about to approve <span className="text-[#00f2fe] font-semibold">{confirmBatch?.rankName}</span> batch
              and credit <span className="text-[#eaff00] font-semibold">{confirmBatch?.pendingUsers?.length}</span> users.
            </p>
            <p className="text-sm text-rose-400 mb-6">
              This action is permanent and cannot be undone — this batch will never trigger again.
            </p>

            <div className="flex items-center justify-end gap-3">
              <button
                onClick={handleCancelConfirm}
                className="px-4 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-slate-300 font-medium hover:bg-purple-500/15 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmApprove}
                disabled={approveLoading}
                className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-[#00f2fe]/80 text-[#05010d] rounded-xl font-bold transition-all disabled:opacity-50 cursor-pointer"
              >
                {approveLoading ? "Approving..." : "Yes, Approve"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}