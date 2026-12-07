

// import React, { useState, useEffect } from "react";
// import {
//   Users,
//   TrendingUp,
//   Activity,
//   CreditCard,
//   PieChart,
//   ArrowUpRight,
//   RefreshCw,
//   Calendar,
//   Clock,
//   AlertCircle,
//   Shield,
//   Database,
//   UserPlus,
//   Wallet,
//   BarChart3,
//   ChevronRight,
//   LayoutDashboard,
//   Gift,
//   ArrowDownUp,
// } from "lucide-react";
// import api from "../../api/axiosInstance";

// const Dashboard = () => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [refreshKey, setRefreshKey] = useState(0);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         setError(null);
//         const response = await api.get("/admin/dashboard");
//         if (response.data && response.data.success) {
//           setData(response.data.data);
//         } else {
//           throw new Error(
//             response.data?.message || "No data received from API",
//           );
//         }
//       } catch (err) {
//         console.error("Fetch Error:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [refreshKey]);

//   const handleRefresh = () => setRefreshKey((prev) => prev + 1);

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const formatCompactNumber = (num) => {
//     return num != null ? Number(num).toFixed(2) : "0.00";
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[var(--color-abyss)] text-[var(--color-ink)]">
//         <div className="flex flex-col items-center gap-4">
//           <div className="relative w-16 h-16">
//             <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--color-primary)] animate-spin" />
//             <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-[var(--color-accent)] animate-spin [animation-direction:reverse]" />
//           </div>
//           <p className="text-sm font-medium tracking-widest uppercase text-[var(--color-muted)]">
//             Loading Dashboard
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--color-abyss)]">
//         <div className="max-w-md w-full rounded-2xl p-8 text-center bg-[var(--color-navy)] border border-[var(--color-error-text)]/30 shadow-xl">
//           <AlertCircle className="w-12 h-12 mx-auto mb-4 text-[var(--color-error)]" />
//           <p className="text-[var(--color-ink)] font-bold text-xl mb-2">
//             Connection Error
//           </p>
//           <p className="text-sm mb-6 text-[var(--color-muted)]">{error}</p>
//           <button
//             onClick={handleRefresh}
//             className="px-6 py-2.5 rounded-xl text-sm font-semibold text-[var(--color-error-text)] bg-[var(--color-error-bg)] hover:bg-[var(--color-error-bg)]/80 transition-all border border-[var(--color-error-text)]/30"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[var(--color-abyss)] text-[var(--color-muted)]">
//         <p>No data available</p>
//       </div>
//     );
//   }

//   const mainStats = [
//     {
//       title: "Total Users",
//       value: formatCompactNumber(data.userStats?.totalUsers || 0),
//       subtitle: `${data.userStats?.activeUsers || 0} active`,
//       icon: Users,
//     },
//     {
//       title: "Total Deposits",
//       value: `$${formatCompactNumber(data.financialStats?.totalDeposits?.total || 0)}`,
//       subtitle: `${data.financialStats?.totalDeposits?.count || 0} transactions`,
//       icon: CreditCard,
//     },
//     {
//       title: "Total Withdrawals",
//       value: `$${formatCompactNumber(data.financialStats?.totalWithdrawals?.total || 0)}`,
//       subtitle: `${data.financialStats?.totalWithdrawals?.count || 0} transactions`,
//       icon: ArrowUpRight,
//     },
//     {
//       title: "ROI Distributed",
//       value: `$${formatCompactNumber(data.financialStats?.totalROIDistributed?.total || 0)}`,
//       subtitle: `${data.financialStats?.totalROIDistributed?.count || 0} distributions`,
//       icon: TrendingUp,
//     },
//   ];

//   const quickStats = [
//     {
//       title: "New Today",
//       value: data.userStats?.newUsersToday || 0,
//       icon: UserPlus,
//     },
//     {
//       title: "This Month",
//       value: data.userStats?.newUsersThisMonth || 0,
//       icon: Calendar,
//     },
//     {
//       title: "Blocked Users",
//       value: data.userStats?.blockedUsers || 0,
//       icon: Shield,
//     },
//     {
//       title: "Total Tables",
//       value: data.systemHealth?.total_tables || 0,
//       icon: Database,
//     },
//   ];

//   const financialCards = [
//     {
//       label: "Deposits",
//       value: data.financialStats?.totalDeposits?.total || 0,
//       count: data.financialStats?.totalDeposits?.count || 0,
//       icon: CreditCard,
//     },
//     {
//       label: "Pending Dep.",
//       value: data.financialStats?.pendingDeposits?.total || 0,
//       count: data.financialStats?.pendingDeposits?.count || 0,
//       icon: Clock,
//     },
//     {
//       label: "Withdrawals",
//       value: data.financialStats?.totalWithdrawals?.total || 0,
//       count: data.financialStats?.totalWithdrawals?.count || 0,
//       icon: ArrowDownUp,
//     },
//     {
//       label: "Pending With.",
//       value: data.financialStats?.pendingWithdrawals?.total || 0,
//       count: data.financialStats?.pendingWithdrawals?.count || 0,
//       icon: Clock,
//     },
//     {
//       label: "ROI Dist.",
//       value: data.financialStats?.totalROIDistributed?.total || 0,
//       count: data.financialStats?.totalROIDistributed?.count || 0,
//       icon: Gift,
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-[var(--color-abyss)] text-[var(--color-ink)]">
//       <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
//         {/* ── Header ── */}
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//           <div className="flex items-center gap-4">
//             <div className="relative flex-shrink-0">
//               <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
//                 <LayoutDashboard className="w-5 h-5" />
//               </div>
//               <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
//             </div>
//             <div>
//               <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-[var(--color-ink)]">
//                 Admin{" "}
//                 <span className="text-[#00f2fe]">
//                   Dashboard
//                 </span>
//               </h1>
//               <p className="text-xs tracking-wider uppercase mt-0.5 text-[var(--color-muted)]">
//                 Real-time platform overview
//               </p>
//             </div>
//           </div>
//           <button
//             onClick={handleRefresh}
//             className="group flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all bg-purple-500/15 border border-[var(--color-primary)]/30 text-[#00f2fe] hover:bg-purple-500/15/80"
//           >
//             <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-700 text-[var(--color-primary)]" />
//             Refresh
//           </button>
//         </div>

//         {/* ── Main Stat Cards ── */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {mainStats.map((stat, i) => {
//             const Icon = stat.icon;
//             return (
//               <div
//                 key={i}
//                 className="relative rounded-2xl p-5 overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm hover:-translate-y-1 transition-all"
//               >
//                 <div className="relative">
//                   <div className="flex items-start justify-between mb-4">
//                     <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
//                       <Icon className="w-5 h-5" />
//                     </div>
//                     <div className="text-xs font-bold px-2 py-0.5 rounded-full bg-[var(--color-success-bg)] text-[var(--color-success-text)]">
//                       +12%
//                     </div>
//                   </div>
//                   <p className="text-xs uppercase tracking-widest mb-1 text-[var(--color-muted)]">
//                     {stat.title}
//                   </p>
//                   <p className="text-2xl lg:text-3xl font-bold tracking-tight mb-1 text-[var(--color-ink)]">
//                     {stat.value}
//                   </p>
//                   <p className="text-xs text-[var(--color-muted)]">
//                     {stat.subtitle}
//                   </p>
//                 </div>
//                 {/* bottom accent */}
//                 <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--color-primary)]" />
//               </div>
//             );
//           })}
//         </div>

//         {/* ── Quick Stats + Financial Overview ── */}
//         <div className="grid grid-cols-12 gap-4 lg:gap-6">
//           {/* Quick Stats */}
//           <div className="col-span-12 lg:col-span-3">
//             <div className="rounded-2xl h-full bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <BarChart3 className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Quick Insights
//                 </h3>
//               </div>
//               <div className="p-4 space-y-2">
//                 {quickStats.map((stat, i) => {
//                   const Icon = stat.icon;
//                   return (
//                     <div
//                       key={i}
//                       className="flex items-center justify-between px-3 py-3 rounded-xl transition-all cursor-pointer bg-[var(--color-abyss)] hover:bg-purple-500/15"
//                     >
//                       <div className="flex items-center gap-3">
//                         <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-purple-500/15 text-[var(--color-primary)]">
//                           <Icon className="w-4 h-4" />
//                         </div>
//                         <span className="text-sm text-[var(--color-muted)]">
//                           {stat.title}
//                         </span>
//                       </div>
//                       <span className="font-bold text-lg text-[var(--color-ink)]">
//                         {stat.value}
//                       </span>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>

//           {/* Financial Overview + Plan Distribution */}
//           <div className="col-span-12 lg:col-span-9 space-y-4">
//             {/* Financial Cards */}
//             <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <Wallet className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Financial Overview
//                 </h3>
//               </div>
//               <div className="p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
//                 {financialCards.map((card, i) => {
//                   const Icon = card.icon;
//                   return (
//                     <div
//                       key={i}
//                       className="rounded-xl p-3.5 cursor-pointer bg-[var(--color-abyss)] border border-[var(--color-navy-light)] hover:bg-purple-500/15 transition-all"
//                     >
//                       <Icon className="w-5 h-5 mb-3 text-[var(--color-primary)]" />
//                       <p className="text-[11px] uppercase tracking-wider mb-1.5 font-medium text-[var(--color-muted)]">
//                         {card.label}
//                       </p>
//                       <p className="font-bold text-lg leading-none mb-1 text-[var(--color-ink)]">
//                         ${formatCompactNumber(card.value)}
//                       </p>
//                       <p className="text-[11px] text-[var(--color-muted)]">
//                         {card.count} txns
//                       </p>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Plan Distribution */}
//             <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <PieChart className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Plan Distribution
//                 </h3>
//               </div>
//               <div className="p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
//                 {data.planStats?.map((plan, i) => {
//                   const pct = data.userStats?.totalUsers
//                     ? (
//                         ((plan.users || 0) / data.userStats.totalUsers) *
//                         100
//                       ).toFixed(0)
//                     : 0;
//                   return (
//                     <div
//                       key={i}
//                       className="rounded-xl p-3.5 cursor-pointer bg-[var(--color-abyss)] border border-[var(--color-navy-light)] hover:bg-purple-500/15 transition-all"
//                     >
//                       <div className="h-[3px] w-10 rounded-full mb-3 bg-[var(--color-primary)]" />
//                       <p className="text-sm font-semibold truncate mb-2 text-[var(--color-ink)]">
//                         {plan.name || "Unknown"}
//                       </p>
//                       <div className="flex items-baseline gap-1.5 mb-2">
//                         <span className="text-xl font-bold text-[var(--color-ink)]">
//                           {plan.users || 0}
//                         </span>
//                         <span className="text-[11px] text-[var(--color-muted)]">
//                           users
//                         </span>
//                         <span className="text-[11px] ml-auto font-semibold text-[#00f2fe]">
//                           {pct}%
//                         </span>
//                       </div>
//                       <div className="w-full h-1 rounded-full bg-[var(--color-navy-light)]">
//                         <div
//                           className="h-1 rounded-full transition-all duration-1000 bg-[var(--color-primary)]"
//                           style={{ width: `${pct}%` }}
//                         />
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── Today's Activity ── */}
//         <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <Activity className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Today's Activity
//             </h3>
//           </div>
//           <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
//             {data.transactionStats?.todayTransactions?.map((tx, i) => {
//               return (
//                 <div
//                   key={i}
//                   className="rounded-xl p-5 cursor-pointer bg-[var(--color-abyss)] border border-[var(--color-navy-light)] hover:bg-purple-500/15 transition-all"
//                 >
//                   <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-4 bg-purple-500/15 border border-[var(--color-primary)]/30">
//                     <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
//                     <span className="text-xs font-bold uppercase tracking-wider text-[#00f2fe]">
//                       {tx.type || "N/A"}
//                     </span>
//                   </div>
//                   <div className="flex items-end justify-between">
//                     <div>
//                       <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                         Count
//                       </p>
//                       <p className="text-3xl font-bold text-[var(--color-ink)]">
//                         {tx.count || 0}
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                         Amount
//                       </p>
//                       <p className="text-2xl font-bold text-[#00f2fe]">
//                         ${formatCompactNumber(tx.amount || 0)}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* ── Top Transactions Table ── */}
//         <div className="rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <Activity className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Top Transactions
//             </h3>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-[var(--color-abyss)] border-b border-[var(--color-navy-light)]">
//                   {["Type", "Username", "Amount", "Status"].map((h) => (
//                     <th
//                       key={h}
//                       className="text-left py-3 px-5 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-muted)]"
//                     >
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-[var(--color-navy-light)]">
//                 {data.transactionStats?.topTransactions
//                   ?.slice(0, 5)
//                   .map((tx, i) => (
//                     <tr
//                       key={i}
//                       className="hover:bg-purple-500/15/50 transition-all"
//                     >
//                       <td className="py-3.5 px-5">
//                         <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium capitalize bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30">
//                           {tx.type || "N/A"}
//                         </span>
//                       </td>
//                       <td className="py-3.5 px-5">
//                         <div className="flex items-center gap-2.5">
//                           <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-purple-500/15 text-[#00f2fe]">
//                             {tx.username?.substring(0, 1).toUpperCase() || "U"}
//                           </div>
//                           <span className="text-sm font-medium text-[var(--color-ink)]">
//                             {tx.username || "Unknown"}
//                           </span>
//                         </div>
//                       </td>
//                       <td className="py-3.5 px-5">
//                         <span className="font-bold text-base text-[#00f2fe]">
//                           ${formatCompactNumber(tx.amount || 0)}
//                         </span>
//                       </td>
//                       <td className="py-3.5 px-5">
//                         <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--color-success-bg)] text-[var(--color-success-text)]">
//                           <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
//                           {tx.status || "N/A"}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//               </tbody>
//             </table>
//           </div>
//           <div className="px-5 py-3 border-t border-[var(--color-navy-light)]">
//             <button className="flex items-center gap-1.5 text-sm font-medium transition-all hover:gap-2.5 text-[var(--color-primary)] hover:text-[#00f2fe]">
//               View All Transactions <ChevronRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//         {/* ── Recent Users ── */}
//         <div className="rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <UserPlus className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Recent Registrations
//             </h3>
//           </div>
//           <div className="divide-y divide-[var(--color-navy-light)]">
//             {data.recentActivity?.slice(0, 5).map((activity, i) => (
//               <div
//                 key={i}
//                 className="flex items-center gap-4 px-5 py-3.5 transition-all cursor-pointer hover:bg-purple-500/15/50"
//               >
//                 <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/20">
//                   {activity.username?.substring(0, 2).toUpperCase() || "U"}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-semibold truncate text-[var(--color-ink)]">
//                     {activity.username || "Unknown"}
//                   </p>
//                   <p className="text-xs truncate text-[var(--color-muted)]">
//                     {activity.email || "N/A"}
//                   </p>
//                 </div>
//                 <p className="text-xs flex-shrink-0 text-[var(--color-muted)]">
//                   {formatDate(activity.created_at)}
//                 </p>
//               </div>
//             ))}
//           </div>
//           <div className="px-5 py-3 border-t border-[var(--color-navy-light)]">
//             <button className="flex items-center gap-1.5 text-sm font-medium transition-all hover:gap-2.5 text-[var(--color-primary)] hover:text-[#00f2fe]">
//               View All Users <ChevronRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;



// import React, { useState, useEffect } from "react";
// import {
//   Users,
//   TrendingUp,
//   Activity,
//   CreditCard,
//   PieChart,
//   ArrowUpRight,
//   RefreshCw,
//   Calendar,
//   Clock,
//   AlertCircle,
//   Shield,
//   Database,
//   UserPlus,
//   Wallet,
//   BarChart3,
//   ChevronRight,
//   LayoutDashboard,
//   Gift,
//   ArrowDownUp,
//   Briefcase,
// } from "lucide-react";
// import api from "../../api/axiosInstance";

// const Dashboard = () => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [refreshKey, setRefreshKey] = useState(0);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         setError(null);
//         const response = await api.get("/admin/dashboard");
//         if (response.data && response.data.success) {
//           setData(response.data.data);
//         } else {
//           throw new Error(
//             response.data?.message || "No data received from API",
//           );
//         }
//       } catch (err) {
//         console.error("Fetch Error:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [refreshKey]);

//   const handleRefresh = () => setRefreshKey((prev) => prev + 1);

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const formatCompactNumber = (num) => {
//     return num != null ? Number(num).toFixed(2) : "0.00";
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[var(--color-abyss)] text-[var(--color-ink)]">
//         <div className="flex flex-col items-center gap-4">
//           <div className="relative w-16 h-16">
//             <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--color-primary)] animate-spin" />
//             <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-[var(--color-accent)] animate-spin [animation-direction:reverse]" />
//           </div>
//           <p className="text-sm font-medium tracking-widest uppercase text-[var(--color-muted)]">
//             Loading Dashboard
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--color-abyss)]">
//         <div className="max-w-md w-full rounded-2xl p-8 text-center bg-[var(--color-navy)] border border-[var(--color-error-text)]/30 shadow-xl">
//           <AlertCircle className="w-12 h-12 mx-auto mb-4 text-[var(--color-error)]" />
//           <p className="text-[var(--color-ink)] font-bold text-xl mb-2">
//             Connection Error
//           </p>
//           <p className="text-sm mb-6 text-[var(--color-muted)]">{error}</p>
//           <button
//             onClick={handleRefresh}
//             className="px-6 py-2.5 rounded-xl text-sm font-semibold text-[var(--color-error-text)] bg-[var(--color-error-bg)] hover:bg-[var(--color-error-bg)]/80 transition-all border border-[var(--color-error-text)]/30"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[var(--color-abyss)] text-[var(--color-muted)]">
//         <p>No data available</p>
//       </div>
//     );
//   }

//   const mainStats = [
//     {
//       title: "Total Users",
//       value: formatCompactNumber(data.userStats?.totalUsers || 0),
//       subtitle: `${data.userStats?.activeUsers || 0} active`,
//       icon: Users,
//     },
//     {
//       title: "Total Deposits",
//       value: `$${formatCompactNumber(data.financialStats?.totalDeposits?.total || 0)}`,
//       subtitle: `${data.financialStats?.totalDeposits?.count || 0} transactions`,
//       icon: CreditCard,
//     },
//     {
//       title: "Total Withdrawals",
//       value: `$${formatCompactNumber(data.financialStats?.totalWithdrawals?.total || 0)}`,
//       subtitle: `${data.financialStats?.totalWithdrawals?.count || 0} transactions`,
//       icon: ArrowUpRight,
//     },
//     {
//       title: "ROI Distributed",
//       value: `$${formatCompactNumber(data.financialStats?.totalROIDistributed?.total || 0)}`,
//       subtitle: `${data.financialStats?.totalROIDistributed?.count || 0} distributions`,
//       icon: TrendingUp,
//     },
//   ];

//   const quickStats = [
//     {
//       title: "New Today",
//       value: data.userStats?.newUsersToday || 0,
//       icon: UserPlus,
//     },
//     {
//       title: "This Month",
//       value: data.userStats?.newUsersThisMonth || 0,
//       icon: Calendar,
//     },
//     {
//       title: "Blocked Users",
//       value: data.userStats?.blockedUsers || 0,
//       icon: Shield,
//     },
//     {
//       title: "Total Tables",
//       value: data.systemHealth?.total_tables || 0,
//       icon: Database,
//     },
//   ];

//   const financialCards = [
//     {
//       label: "Deposits",
//       value: data.financialStats?.totalDeposits?.total || 0,
//       count: data.financialStats?.totalDeposits?.count || 0,
//       icon: CreditCard,
//     },
//     {
//       label: "Pending Dep.",
//       value: data.financialStats?.pendingDeposits?.total || 0,
//       count: data.financialStats?.pendingDeposits?.count || 0,
//       icon: Clock,
//     },
//     {
//       label: "Withdrawals",
//       value: data.financialStats?.totalWithdrawals?.total || 0,
//       count: data.financialStats?.totalWithdrawals?.count || 0,
//       icon: ArrowDownUp,
//     },
//     {
//       label: "Pending With.",
//       value: data.financialStats?.pendingWithdrawals?.total || 0,
//       count: data.financialStats?.pendingWithdrawals?.count || 0,
//       icon: Clock,
//     },
//     {
//       label: "ROI Dist.",
//       value: data.financialStats?.totalROIDistributed?.total || 0,
//       count: data.financialStats?.totalROIDistributed?.count || 0,
//       icon: Gift,
//     },
//   ];

//   // ✅ FIX: planStats se activeInvestors (755), investmentStats se business volume
//   const totalBusiness = data.investmentStats?.total || 0;
//   const totalBusinessCount = data.planStats?.reduce((sum, p) => sum + (p.users || 0), 0) || 0;

//   return (
//     <div className="min-h-screen bg-[var(--color-abyss)] text-[var(--color-ink)]">
//       <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 space-y-6">

//         {/* ── Header ── */}
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//           <div className="flex items-center gap-4">
//             <div className="relative flex-shrink-0">
//               <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
//                 <LayoutDashboard className="w-5 h-5" />
//               </div>
//               <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
//             </div>
//             <div>
//               <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-[var(--color-ink)]">
//                 Admin{" "}
//                 <span className="text-[#00f2fe]">
//                   Dashboard
//                 </span>
//               </h1>
//               <p className="text-xs tracking-wider uppercase mt-0.5 text-[var(--color-muted)]">
//                 Real-time platform overview
//               </p>
//             </div>
//           </div>
//           <button
//             onClick={handleRefresh}
//             className="group flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all bg-purple-500/15 border border-[var(--color-primary)]/30 text-[#00f2fe] hover:bg-purple-500/15/80"
//           >
//             <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-700 text-[var(--color-primary)]" />
//             Refresh
//           </button>
//         </div>

//         {/* ── Total Business Card ── */}
//         <div className="relative rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-primary)]/30 shadow-lg">
//           <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent" />

//           <div className="p-4 sm:p-6">

//             {/* Top section */}
//             <div className="flex flex-col gap-5">

//               {/* Icon + Title Row */}
//               <div className="flex items-center gap-4">
//                 <div className="relative flex-shrink-0">
//                   <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center bg-purple-500/15 border border-[var(--color-primary)]/40 text-[var(--color-primary)]">
//                     <Briefcase className="w-6 h-6 sm:w-7 sm:h-7" />
//                   </div>
//                   <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[var(--color-accent)] animate-pulse" />
//                 </div>
//                 <div>
//                   <p className="text-xs uppercase tracking-widest font-semibold text-[var(--color-muted)] mb-0.5">
//                     Platform
//                   </p>
//                   <h2 className="text-lg sm:text-xl font-bold text-[var(--color-ink)]">
//                     Total Business
//                   </h2>
//                 </div>
//               </div>

//               {/* Stats Grid — 1 col on mobile, 3 col on sm+ */}
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-0 sm:divide-x sm:divide-[var(--color-navy-light)]">

//                 {/* Business Volume */}
//                 <div className="flex flex-col sm:pr-8">
//                   <p className="text-xs uppercase tracking-wider text-[var(--color-muted)] mb-1">
//                     Business Volume
//                   </p>
//                   <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00f2fe] break-all">
//                     ${formatCompactNumber(totalBusiness)}
//                   </span>
//                 </div>

//                 {/* Active Investors */}
//                 <div className="flex flex-col sm:px-8">
//                   <p className="text-xs uppercase tracking-wider text-[var(--color-muted)] mb-1">
//                     Active Investors
//                   </p>
//                   <div className="flex items-baseline gap-2">
//                     <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-ink)]">
//                       {Number(totalBusinessCount).toLocaleString()}
//                     </span>
//                     <span className="text-sm text-[var(--color-muted)]">users</span>
//                   </div>
//                 </div>

//                 {/* Avg per user */}
//                 <div className="flex flex-col sm:pl-8">
//                   <p className="text-xs uppercase tracking-wider text-[var(--color-muted)] mb-1">
//                     Avg. Per User
//                   </p>
//                   <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-ink)] break-all">
//                     ${totalBusinessCount > 0
//                       ? formatCompactNumber(totalBusiness / totalBusinessCount)
//                       : "0.00"}
//                   </span>
//                 </div>

//               </div>
//             </div>

//             {/* Progress bar */}
//             <div className="mt-5 w-full h-1.5 rounded-full bg-[var(--color-abyss)] overflow-hidden">
//               <div
//                 className="h-full rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] transition-all duration-1000"
//                 style={{ width: totalBusiness > 0 ? "100%" : "0%" }}
//               />
//             </div>
//             <div className="mt-2 flex items-center justify-between">
//               <p className="text-xs text-[var(--color-muted)]">
//                 All active plan investments
//               </p>
//               <span className="text-xs font-semibold text-[#00f2fe]">
//                 Live
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* ── Main Stat Cards ── */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {mainStats.map((stat, i) => {
//             const Icon = stat.icon;
//             return (
//               <div
//                 key={i}
//                 className="relative rounded-2xl p-5 overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm hover:-translate-y-1 transition-all"
//               >
//                 <div className="relative">
//                   <div className="flex items-start justify-between mb-4">
//                     <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
//                       <Icon className="w-5 h-5" />
//                     </div>
//                     <div className="text-xs font-bold px-2 py-0.5 rounded-full bg-[var(--color-success-bg)] text-[var(--color-success-text)]">
//                       +12%
//                     </div>
//                   </div>
//                   <p className="text-xs uppercase tracking-widest mb-1 text-[var(--color-muted)]">
//                     {stat.title}
//                   </p>
//                   <p className="text-2xl lg:text-3xl font-bold tracking-tight mb-1 text-[var(--color-ink)]">
//                     {stat.value}
//                   </p>
//                   <p className="text-xs text-[var(--color-muted)]">
//                     {stat.subtitle}
//                   </p>
//                 </div>
//                 <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--color-primary)]" />
//               </div>
//             );
//           })}
//         </div>

//         {/* ── Quick Stats + Financial Overview ── */}
//         <div className="grid grid-cols-12 gap-4 lg:gap-6">
//           {/* Quick Stats */}
//           <div className="col-span-12 lg:col-span-3">
//             <div className="rounded-2xl h-full bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <BarChart3 className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Quick Insights
//                 </h3>
//               </div>
//               <div className="p-4 space-y-2">
//                 {quickStats.map((stat, i) => {
//                   const Icon = stat.icon;
//                   return (
//                     <div
//                       key={i}
//                       className="flex items-center justify-between px-3 py-3 rounded-xl transition-all cursor-pointer bg-[var(--color-abyss)] hover:bg-purple-500/15"
//                     >
//                       <div className="flex items-center gap-3">
//                         <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-purple-500/15 text-[var(--color-primary)]">
//                           <Icon className="w-4 h-4" />
//                         </div>
//                         <span className="text-sm text-[var(--color-muted)]">
//                           {stat.title}
//                         </span>
//                       </div>
//                       <span className="font-bold text-lg text-[var(--color-ink)]">
//                         {stat.value}
//                       </span>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>

//           {/* Financial Overview + Plan Distribution */}
//           <div className="col-span-12 lg:col-span-9 space-y-4">
//             {/* Financial Cards */}
//             <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <Wallet className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Financial Overview
//                 </h3>
//               </div>
//               <div className="p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
//                 {financialCards.map((card, i) => {
//                   const Icon = card.icon;
//                   return (
//                     <div
//                       key={i}
//                       className="rounded-xl p-3.5 cursor-pointer bg-[var(--color-abyss)] border border-[var(--color-navy-light)] hover:bg-purple-500/15 transition-all"
//                     >
//                       <Icon className="w-5 h-5 mb-3 text-[var(--color-primary)]" />
//                       <p className="text-[11px] uppercase tracking-wider mb-1.5 font-medium text-[var(--color-muted)]">
//                         {card.label}
//                       </p>
//                       <p className="font-bold text-lg leading-none mb-1 text-[var(--color-ink)]">
//                         ${formatCompactNumber(card.value)}
//                       </p>
//                       <p className="text-[11px] text-[var(--color-muted)]">
//                         {card.count} txns
//                       </p>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Plan Distribution */}
//             <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <PieChart className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Plan Distribution
//                 </h3>
//               </div>
//               <div className="p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
//                 {data.planStats?.map((plan, i) => {
//                   const pct = data.userStats?.totalUsers
//                     ? (
//                         ((plan.users || 0) / data.userStats.totalUsers) *
//                         100
//                       ).toFixed(0)
//                     : 0;
//                   return (
//                     <div
//                       key={i}
//                       className="rounded-xl p-3.5 cursor-pointer bg-[var(--color-abyss)] border border-[var(--color-navy-light)] hover:bg-purple-500/15 transition-all"
//                     >
//                       <div className="h-[3px] w-10 rounded-full mb-3 bg-[var(--color-primary)]" />
//                       <p className="text-sm font-semibold truncate mb-2 text-[var(--color-ink)]">
//                         {plan.name || "Unknown"}
//                       </p>
//                       <div className="flex items-baseline gap-1.5 mb-2">
//                         <span className="text-xl font-bold text-[var(--color-ink)]">
//                           {plan.users || 0}
//                         </span>
//                         <span className="text-[11px] text-[var(--color-muted)]">
//                           users
//                         </span>
//                         <span className="text-[11px] ml-auto font-semibold text-[#00f2fe]">
//                           {pct}%
//                         </span>
//                       </div>
//                       <div className="w-full h-1 rounded-full bg-[var(--color-navy-light)]">
//                         <div
//                           className="h-1 rounded-full transition-all duration-1000 bg-[var(--color-primary)]"
//                           style={{ width: `${pct}%` }}
//                         />
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── Today's Activity ── */}
//         <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <Activity className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Today's Activity
//             </h3>
//           </div>
//           <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
//             {data.transactionStats?.todayTransactions?.map((tx, i) => {
//               return (
//                 <div
//                   key={i}
//                   className="rounded-xl p-5 cursor-pointer bg-[var(--color-abyss)] border border-[var(--color-navy-light)] hover:bg-purple-500/15 transition-all"
//                 >
//                   <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-4 bg-purple-500/15 border border-[var(--color-primary)]/30">
//                     <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
//                     <span className="text-xs font-bold uppercase tracking-wider text-[#00f2fe]">
//                       {tx.type || "N/A"}
//                     </span>
//                   </div>
//                   <div className="flex items-end justify-between">
//                     <div>
//                       <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                         Count
//                       </p>
//                       <p className="text-3xl font-bold text-[var(--color-ink)]">
//                         {tx.count || 0}
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                         Amount
//                       </p>
//                       <p className="text-2xl font-bold text-[#00f2fe]">
//                         ${formatCompactNumber(tx.amount || 0)}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* ── Top Transactions Table ── */}
//         <div className="rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <Activity className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Top Transactions
//             </h3>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-[var(--color-abyss)] border-b border-[var(--color-navy-light)]">
//                   {["Type", "Username", "Amount", "Status"].map((h) => (
//                     <th
//                       key={h}
//                       className="text-left py-3 px-5 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-muted)]"
//                     >
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-[var(--color-navy-light)]">
//                 {data.transactionStats?.topTransactions?.slice(0, 5).map((tx, i) => (
//                   <tr
//                     key={i}
//                     className="hover:bg-purple-500/15/50 transition-all"
//                   >
//                     <td className="py-3.5 px-5">
//                       <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium capitalize bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30">
//                         {tx.type || "N/A"}
//                       </span>
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <div className="flex items-center gap-2.5">
//                         <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-purple-500/15 text-[#00f2fe]">
//                           {tx.username?.substring(0, 1).toUpperCase() || "U"}
//                         </div>
//                         <span className="text-sm font-medium text-[var(--color-ink)]">
//                           {tx.username || "Unknown"}
//                         </span>
//                       </div>
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <span className="font-bold text-base text-[#00f2fe]">
//                         ${formatCompactNumber(tx.amount || 0)}
//                       </span>
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--color-success-bg)] text-[var(--color-success-text)]">
//                         <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
//                         {tx.status || "N/A"}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           <div className="px-5 py-3 border-t border-[var(--color-navy-light)]">
//             <button className="flex items-center gap-1.5 text-sm font-medium transition-all hover:gap-2.5 text-[var(--color-primary)] hover:text-[#00f2fe]">
//               View All Transactions <ChevronRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//         {/* ── Recent Users ── */}
//         <div className="rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <UserPlus className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Recent Registrations
//             </h3>
//           </div>
//           <div className="divide-y divide-[var(--color-navy-light)]">
//             {data.recentActivity?.slice(0, 5).map((activity, i) => (
//               <div
//                 key={i}
//                 className="flex items-center gap-4 px-5 py-3.5 transition-all cursor-pointer hover:bg-purple-500/15/50"
//               >
//                 <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/20">
//                   {activity.username?.substring(0, 2).toUpperCase() || "U"}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-semibold truncate text-[var(--color-ink)]">
//                     {activity.username || "Unknown"}
//                   </p>
//                   <p className="text-xs truncate text-[var(--color-muted)]">
//                     {activity.email || "N/A"}
//                   </p>
//                 </div>
//                 <p className="text-xs flex-shrink-0 text-[var(--color-muted)]">
//                   {formatDate(activity.created_at)}
//                 </p>
//               </div>
//             ))}
//           </div>
//           <div className="px-5 py-3 border-t border-[var(--color-navy-light)]">
//             <button className="flex items-center gap-1.5 text-sm font-medium transition-all hover:gap-2.5 text-[var(--color-primary)] hover:text-[#00f2fe]">
//               View All Users <ChevronRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Dashboard;










// import React, { useState, useEffect } from "react";
// import {
//   Users,
//   TrendingUp,
//   Activity,
//   CreditCard,
//   PieChart,
//   ArrowUpRight,
//   RefreshCw,
//   Calendar,
//   Clock,
//   AlertCircle,
//   Shield,
//   Database,
//   UserPlus,
//   Wallet,
//   BarChart3,
//   ChevronRight,
//   LayoutDashboard,
//   Gift,
//   ArrowDownUp,
//   Briefcase,
//   Coins,
// } from "lucide-react";
// import api from "../../api/axiosInstance";

// const Dashboard = () => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [refreshKey, setRefreshKey] = useState(0);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         setError(null);
//         const response = await api.get("/admin/dashboard");
//         if (response.data && response.data.success) {
//           setData(response.data.data);
//         } else {
//           throw new Error(
//             response.data?.message || "No data received from API",
//           );
//         }
//       } catch (err) {
//         console.error("Fetch Error:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [refreshKey]);

//   const handleRefresh = () => setRefreshKey((prev) => prev + 1);

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const formatCompactNumber = (num) => {
//     return num != null ? Number(num).toFixed(2) : "0.00";
//   };

//   // Token quantity (MW) — thoda zyada precision, thousands separator ke saath
//   const formatTokens = (num) => {
//     return Number(num || 0).toLocaleString("en-US", {
//       minimumFractionDigits: 2,
//       maximumFractionDigits: 2,
//     });
//   };

//   // USD with thousands separator: 1142829.51 -> 1,142,829.51
//   const formatUSD = (num) => {
//     return Number(num || 0).toLocaleString("en-US", {
//       minimumFractionDigits: 2,
//       maximumFractionDigits: 2,
//     });
//   };

//   // staking_freeze_transactions ka numeric status -> readable label
//   const depositStatusLabel = (status) => {
//     const map = { 0: "pending", 1: "in progress", 2: "settled" };
//     return map[status] ?? status ?? "N/A";
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[var(--color-abyss)] text-[var(--color-ink)]">
//         <div className="flex flex-col items-center gap-4">
//           <div className="relative w-16 h-16">
//             <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--color-primary)] animate-spin" />
//             <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-[var(--color-accent)] animate-spin [animation-direction:reverse]" />
//           </div>
//           <p className="text-sm font-medium tracking-widest uppercase text-[var(--color-muted)]">
//             Loading Dashboard
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--color-abyss)]">
//         <div className="max-w-md w-full rounded-2xl p-8 text-center bg-[var(--color-navy)] border border-[var(--color-error-text)]/30 shadow-xl">
//           <AlertCircle className="w-12 h-12 mx-auto mb-4 text-[var(--color-error)]" />
//           <p className="text-[var(--color-ink)] font-bold text-xl mb-2">
//             Connection Error
//           </p>
//           <p className="text-sm mb-6 text-[var(--color-muted)]">{error}</p>
//           <button
//             onClick={handleRefresh}
//             className="px-6 py-2.5 rounded-xl text-sm font-semibold text-[var(--color-error-text)] bg-[var(--color-error-bg)] hover:bg-[var(--color-error-bg)]/80 transition-all border border-[var(--color-error-text)]/30"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[var(--color-abyss)] text-[var(--color-muted)]">
//         <p>No data available</p>
//       </div>
//     );
//   }

//   const fin = data.financialStats || {};

//   // tokens: sirf un cards me jinke paas token amount hai (ROI Distributed me nahi)
//   const mainStats = [
//     {
//       title: "Total Users",
//       value: formatCompactNumber(data.userStats?.totalUsers || 0),
//       subtitle: `${data.userStats?.activeUsers || 0} active`,
//       icon: Users,
//     },
//     {
//       title: "Total Deposits",
//       value: `$${formatCompactNumber(fin.totalDeposits?.total || 0)}`,
//       tokens: fin.totalDeposits?.total_tokens,
//       subtitle: `${fin.totalDeposits?.count || 0} transactions`,
//       icon: CreditCard,
//     },
//     {
//       title: "Total Withdrawals",
//       value: `$${formatCompactNumber(fin.totalWithdrawals?.total || 0)}`,
//       tokens: fin.totalWithdrawals?.total_tokens,
//       subtitle: `${fin.totalWithdrawals?.count || 0} transactions`,
//       icon: ArrowUpRight,
//     },
//     {
//       title: "ROI Distributed",
//       value: `$${formatCompactNumber(fin.totalROIDistributed?.total || 0)}`,
//       subtitle: `${fin.totalROIDistributed?.count || 0} distributions`,
//       icon: TrendingUp,
//     },
//   ];

//   const quickStats = [
//     {
//       title: "New Today",
//       value: data.userStats?.newUsersToday || 0,
//       icon: UserPlus,
//     },
//     {
//       title: "This Month",
//       value: data.userStats?.newUsersThisMonth || 0,
//       icon: Calendar,
//     },
//     {
//       title: "Blocked Users",
//       value: data.userStats?.blockedUsers || 0,
//       icon: Shield,
//     },
//     {
//       title: "Total Tables",
//       value: data.systemHealth?.total_tables || 0,
//       icon: Database,
//     },
//   ];

//   // Har card ka apna color theme (accent). Classes full strings me hain
//   // taaki Tailwind unhe build me include kare.
//   const ACCENTS = {
//     emerald: {
//       border: "border-emerald-200",
//       bg: "from-white to-emerald-50",
//       blob: "bg-emerald-400",
//       icon: "bg-emerald-100 text-emerald-600",
//       pill: "bg-emerald-100 text-emerald-700",
//       chip: "border-emerald-200 text-emerald-700",
//     },
//     amber: {
//       border: "border-amber-200",
//       bg: "from-white to-amber-50",
//       blob: "bg-amber-400",
//       icon: "bg-amber-100 text-amber-600",
//       pill: "bg-amber-100 text-amber-700",
//       chip: "border-amber-200 text-amber-700",
//     },
//     sky: {
//       border: "border-sky-200",
//       bg: "from-white to-sky-50",
//       blob: "bg-sky-400",
//       icon: "bg-sky-100 text-sky-600",
//       pill: "bg-sky-100 text-sky-700",
//       chip: "border-sky-200 text-sky-700",
//     },
//     rose: {
//       border: "border-rose-200",
//       bg: "from-white to-rose-50",
//       blob: "bg-rose-400",
//       icon: "bg-rose-100 text-rose-600",
//       pill: "bg-rose-100 text-rose-700",
//       chip: "border-rose-200 text-rose-700",
//     },
//     violet: {
//       border: "border-violet-200",
//       bg: "from-white to-violet-50",
//       blob: "bg-violet-400",
//       icon: "bg-violet-100 text-violet-600",
//       pill: "bg-violet-100 text-violet-700",
//       chip: "border-violet-200 text-violet-700",
//     },
//   };

//   const financialCards = [
//     {
//       label: "Total Deposits",
//       value: fin.totalDeposits?.total || 0,
//       tokens: fin.totalDeposits?.total_tokens,
//       count: fin.totalDeposits?.count || 0,
//       icon: CreditCard,
//       accent: ACCENTS.emerald,
//     },
//     {
//       label: "Pending Deposits",
//       value: fin.pendingDeposits?.total || 0,
//       tokens: fin.pendingDeposits?.total_tokens,
//       count: fin.pendingDeposits?.count || 0,
//       icon: Clock,
//       accent: ACCENTS.amber,
//     },
//     {
//       label: "Total Withdrawals",
//       value: fin.totalWithdrawals?.total || 0,
//       tokens: fin.totalWithdrawals?.total_tokens,
//       fee: fin.totalWithdrawals?.fee_usd,
//       net: fin.totalWithdrawals?.net_usd,
//       count: fin.totalWithdrawals?.count || 0,
//       icon: ArrowDownUp,
//       accent: ACCENTS.sky,
//     },
//     {
//       label: "Pending Withdrawals",
//       value: fin.pendingWithdrawals?.total || 0,
//       tokens: fin.pendingWithdrawals?.total_tokens,
//       fee: fin.pendingWithdrawals?.fee_usd,
//       net: fin.pendingWithdrawals?.net_usd,
//       count: fin.pendingWithdrawals?.count || 0,
//       icon: Clock,
//       accent: ACCENTS.rose,
//     },
//     {
//       label: "ROI Distributed",
//       value: fin.totalROIDistributed?.total || 0,
//       count: fin.totalROIDistributed?.count || 0,
//       icon: Gift,
//       accent: ACCENTS.violet,
//     },
//   ];

//   // ✅ FIX: planStats se activeInvestors (755), investmentStats se business volume
//   const totalBusiness = data.investmentStats?.total || 0;
//   const totalBusinessCount = data.planStats?.reduce((sum, p) => sum + (p.users || 0), 0) || 0;

//   return (
//     <div className="min-h-screen bg-[var(--color-abyss)] text-[var(--color-ink)]">
//       <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 space-y-6">

//         {/* ── Header ── */}
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//           <div className="flex items-center gap-4">
//             <div className="relative flex-shrink-0">
//               <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
//                 <LayoutDashboard className="w-5 h-5" />
//               </div>
//               <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
//             </div>
//             <div>
//               <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-[var(--color-ink)]">
//                 Admin{" "}
//                 <span className="text-[#00f2fe]">
//                   Dashboard
//                 </span>
//               </h1>
//               <p className="text-xs tracking-wider uppercase mt-0.5 text-[var(--color-muted)]">
//                 Real-time platform overview
//               </p>
//             </div>
//           </div>
//           <button
//             onClick={handleRefresh}
//             className="group flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all bg-purple-500/15 border border-[var(--color-primary)]/30 text-[#00f2fe] hover:bg-purple-500/15/80"
//           >
//             <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-700 text-[var(--color-primary)]" />
//             Refresh
//           </button>
//         </div>

//         {/* ── Total Business Card ── */}
//         <div className="relative rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-primary)]/30 shadow-lg">
//           <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent" />

//           <div className="p-4 sm:p-6">

//             {/* Top section */}
//             <div className="flex flex-col gap-5">

//               {/* Icon + Title Row */}
//               <div className="flex items-center gap-4">
//                 <div className="relative flex-shrink-0">
//                   <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center bg-purple-500/15 border border-[var(--color-primary)]/40 text-[var(--color-primary)]">
//                     <Briefcase className="w-6 h-6 sm:w-7 sm:h-7" />
//                   </div>
//                   <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[var(--color-accent)] animate-pulse" />
//                 </div>
//                 <div>
//                   <p className="text-xs uppercase tracking-widest font-semibold text-[var(--color-muted)] mb-0.5">
//                     Platform
//                   </p>
//                   <h2 className="text-lg sm:text-xl font-bold text-[var(--color-ink)]">
//                     Total Business
//                   </h2>
//                 </div>
//               </div>

//               {/* Stats Grid — 1 col on mobile, 3 col on sm+ */}
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-0 sm:divide-x sm:divide-[var(--color-navy-light)]">

//                 {/* Business Volume */}
//                 <div className="flex flex-col sm:pr-8">
//                   <p className="text-xs uppercase tracking-wider text-[var(--color-muted)] mb-1">
//                     Business Volume
//                   </p>
//                   <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00f2fe] break-all">
//                     ${formatCompactNumber(totalBusiness)}
//                   </span>
//                 </div>

//                 {/* Active Investors */}
//                 <div className="flex flex-col sm:px-8">
//                   <p className="text-xs uppercase tracking-wider text-[var(--color-muted)] mb-1">
//                     Active Investors
//                   </p>
//                   <div className="flex items-baseline gap-2">
//                     <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-ink)]">
//                       {Number(totalBusinessCount).toLocaleString()}
//                     </span>
//                     <span className="text-sm text-[var(--color-muted)]">users</span>
//                   </div>
//                 </div>

//                 {/* Avg per user */}
//                 <div className="flex flex-col sm:pl-8">
//                   <p className="text-xs uppercase tracking-wider text-[var(--color-muted)] mb-1">
//                     Avg. Per User
//                   </p>
//                   <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-ink)] break-all">
//                     ${totalBusinessCount > 0
//                       ? formatCompactNumber(totalBusiness / totalBusinessCount)
//                       : "0.00"}
//                   </span>
//                 </div>

//               </div>
//             </div>

//             {/* Progress bar */}
//             <div className="mt-5 w-full h-1.5 rounded-full bg-[var(--color-abyss)] overflow-hidden">
//               <div
//                 className="h-full rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] transition-all duration-1000"
//                 style={{ width: totalBusiness > 0 ? "100%" : "0%" }}
//               />
//             </div>
//             <div className="mt-2 flex items-center justify-between">
//               <p className="text-xs text-[var(--color-muted)]">
//                 All active plan investments
//               </p>
//               <span className="text-xs font-semibold text-[#00f2fe]">
//                 Live
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* ── Main Stat Cards ── */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {mainStats.map((stat, i) => {
//             const Icon = stat.icon;
//             return (
//               <div
//                 key={i}
//                 className="relative rounded-2xl p-5 overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm hover:-translate-y-1 transition-all"
//               >
//                 <div className="relative">
//                   <div className="flex items-start justify-between mb-4">
//                     <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
//                       <Icon className="w-5 h-5" />
//                     </div>
//                     <div className="text-xs font-bold px-2 py-0.5 rounded-full bg-[var(--color-success-bg)] text-[var(--color-success-text)]">
//                       +12%
//                     </div>
//                   </div>
//                   <p className="text-xs uppercase tracking-widest mb-1 text-[var(--color-muted)]">
//                     {stat.title}
//                   </p>
//                   <p className="text-2xl lg:text-3xl font-bold tracking-tight mb-1 text-[var(--color-ink)]">
//                     {stat.value}
//                   </p>
//                   {stat.tokens !== undefined && (
//                     <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full mb-2 bg-purple-500/15 border border-[var(--color-primary)]/30 text-[#00f2fe]">
//                       <Coins className="w-3.5 h-3.5" />
//                       <span className="text-xs font-bold">
//                         {formatTokens(stat.tokens)} MW
//                       </span>
//                     </div>
//                   )}
//                   <p className="text-xs text-[var(--color-muted)]">
//                     {stat.subtitle}
//                   </p>
//                 </div>
//                 <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--color-primary)]" />
//               </div>
//             );
//           })}
//         </div>

//         {/* ── Quick Stats + Financial Overview ── */}
//         <div className="grid grid-cols-12 gap-4 lg:gap-6">
//           {/* Quick Stats */}
//           <div className="col-span-12 lg:col-span-3">
//             <div className="rounded-2xl h-full bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <BarChart3 className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Quick Insights
//                 </h3>
//               </div>
//               <div className="p-4 space-y-2">
//                 {quickStats.map((stat, i) => {
//                   const Icon = stat.icon;
//                   return (
//                     <div
//                       key={i}
//                       className="flex items-center justify-between px-3 py-3 rounded-xl transition-all cursor-pointer bg-[var(--color-abyss)] hover:bg-purple-500/15"
//                     >
//                       <div className="flex items-center gap-3">
//                         <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-purple-500/15 text-[var(--color-primary)]">
//                           <Icon className="w-4 h-4" />
//                         </div>
//                         <span className="text-sm text-[var(--color-muted)]">
//                           {stat.title}
//                         </span>
//                       </div>
//                       <span className="font-bold text-lg text-[var(--color-ink)]">
//                         {stat.value}
//                       </span>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>

//           {/* Financial Overview + Plan Distribution */}
//           <div className="col-span-12 lg:col-span-9 space-y-4">
//             {/* Financial Cards */}
//             <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <Wallet className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Financial Overview
//                 </h3>
//               </div>
//               <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//                 {financialCards.map((card, i) => {
//                   const Icon = card.icon;
//                   const a = card.accent;
//                   return (
//                     <div
//                       key={i}
//                       className={`group relative overflow-hidden rounded-2xl p-4 border bg-gradient-to-br ${a.border} ${a.bg} shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300`}
//                     >
//                       {/* soft decorative glow */}
//                       <div
//                         className={`absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-20 blur-xl group-hover:opacity-30 transition-opacity ${a.blob}`}
//                       />

//                       {/* top row: icon + txn count */}
//                       <div className="relative flex items-center justify-between mb-4">
//                         <div
//                           className={`w-10 h-10 rounded-xl flex items-center justify-center ${a.icon}`}
//                         >
//                           <Icon className="w-5 h-5" />
//                         </div>
//                         <span
//                           className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${a.pill}`}
//                         >
//                           {Number(card.count).toLocaleString()} txns
//                         </span>
//                       </div>

//                       {/* label */}
//                       <p className="relative text-[11px] uppercase tracking-widest font-semibold mb-1 text-[var(--color-muted)]">
//                         {card.label}
//                       </p>

//                       {/* USD value */}
//                       <div className="relative flex items-baseline gap-1.5 mb-3">
//                         <span className="text-2xl font-extrabold tracking-tight text-[var(--color-ink)] break-all">
//                           ${formatUSD(card.value)}
//                         </span>
//                         <span className="text-[11px] font-semibold text-[var(--color-muted)]">
//                           USD
//                         </span>
//                       </div>

//                       {/* MW token value */}
//                       {card.tokens !== undefined && (
//                         <div
//                           className={`relative flex items-center justify-between gap-2 rounded-xl px-3 py-2 bg-white/80 border ${a.chip}`}
//                         >
//                           <div className="flex items-center gap-1.5">
//                             <Coins className="w-4 h-4" />
//                             <span className="text-[11px] font-semibold uppercase tracking-wider">
//                               MW Tokens
//                             </span>
//                           </div>
//                           <span className="text-sm font-bold break-all text-right">
//                             {formatTokens(card.tokens)}
//                           </span>
//                         </div>
//                       )}

//                       {/* fee / net (sirf withdrawals) */}
//                       {card.fee !== undefined && (
//                         <div className="relative mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
//                           <div className="rounded-lg px-2.5 py-1.5 bg-white/60 border border-black/5">
//                             <p className="text-[var(--color-muted)]">Admin Fee</p>
//                             <p className="font-semibold text-[var(--color-ink)]">
//                               ${formatUSD(card.fee)}
//                             </p>
//                           </div>
//                           <div className="rounded-lg px-2.5 py-1.5 bg-white/60 border border-black/5">
//                             <p className="text-[var(--color-muted)]">Net Payout</p>
//                             <p className="font-semibold text-[var(--color-ink)]">
//                               ${formatUSD(card.net)}
//                             </p>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Plan Distribution */}
//             <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <PieChart className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Plan Distribution
//                 </h3>
//               </div>
//               <div className="p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
//                 {data.planStats?.map((plan, i) => {
//                   const pct = data.userStats?.totalUsers
//                     ? (
//                         ((plan.users || 0) / data.userStats.totalUsers) *
//                         100
//                       ).toFixed(0)
//                     : 0;
//                   return (
//                     <div
//                       key={i}
//                       className="rounded-xl p-3.5 cursor-pointer bg-[var(--color-abyss)] border border-[var(--color-navy-light)] hover:bg-purple-500/15 transition-all"
//                     >
//                       <div className="h-[3px] w-10 rounded-full mb-3 bg-[var(--color-primary)]" />
//                       <p className="text-sm font-semibold truncate mb-2 text-[var(--color-ink)]">
//                         {plan.name || "Unknown"}
//                       </p>
//                       <div className="flex items-baseline gap-1.5 mb-2">
//                         <span className="text-xl font-bold text-[var(--color-ink)]">
//                           {plan.users || 0}
//                         </span>
//                         <span className="text-[11px] text-[var(--color-muted)]">
//                           users
//                         </span>
//                         <span className="text-[11px] ml-auto font-semibold text-[#00f2fe]">
//                           {pct}%
//                         </span>
//                       </div>
//                       <div className="w-full h-1 rounded-full bg-[var(--color-navy-light)]">
//                         <div
//                           className="h-1 rounded-full transition-all duration-1000 bg-[var(--color-primary)]"
//                           style={{ width: `${pct}%` }}
//                         />
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── Today's Activity ── */}
//         <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <Activity className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Today's Activity
//             </h3>
//           </div>
//           <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
//             {data.transactionStats?.todayTransactions?.map((tx, i) => {
//               return (
//                 <div
//                   key={i}
//                   className="rounded-xl p-5 cursor-pointer bg-[var(--color-abyss)] border border-[var(--color-navy-light)] hover:bg-purple-500/15 transition-all"
//                 >
//                   <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-4 bg-purple-500/15 border border-[var(--color-primary)]/30">
//                     <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
//                     <span className="text-xs font-bold uppercase tracking-wider text-[#00f2fe]">
//                       {tx.type || "N/A"}
//                     </span>
//                   </div>
//                   <div className="flex items-end justify-between">
//                     <div>
//                       <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                         Count
//                       </p>
//                       <p className="text-3xl font-bold text-[var(--color-ink)]">
//                         {tx.count || 0}
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                         Amount
//                       </p>
//                       <p className="text-2xl font-bold text-[#00f2fe]">
//                         ${formatCompactNumber(tx.amount || 0)}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* ── Top Transactions Table ── */}
//         <div className="rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <Activity className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Top Transactions
//             </h3>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-[var(--color-abyss)] border-b border-[var(--color-navy-light)]">
//                   {["Type", "Username", "Amount", "Status"].map((h) => (
//                     <th
//                       key={h}
//                       className="text-left py-3 px-5 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-muted)]"
//                     >
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-[var(--color-navy-light)]">
//                 {data.transactionStats?.topTransactions?.slice(0, 5).map((tx, i) => (
//                   <tr
//                     key={i}
//                     className="hover:bg-purple-500/15/50 transition-all"
//                   >
//                     <td className="py-3.5 px-5">
//                       <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium capitalize bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30">
//                         {tx.type || "N/A"}
//                       </span>
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <div className="flex items-center gap-2.5">
//                         <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-purple-500/15 text-[#00f2fe]">
//                           {tx.username?.substring(0, 1).toUpperCase() || "U"}
//                         </div>
//                         <span className="text-sm font-medium text-[var(--color-ink)]">
//                           {tx.username || "Unknown"}
//                         </span>
//                       </div>
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <span className="font-bold text-base text-[#00f2fe]">
//                         ${formatCompactNumber(tx.amount || 0)}
//                       </span>
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium capitalize bg-[var(--color-success-bg)] text-[var(--color-success-text)]">
//                         <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
//                         {depositStatusLabel(tx.status)}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           <div className="px-5 py-3 border-t border-[var(--color-navy-light)]">
//             <button className="flex items-center gap-1.5 text-sm font-medium transition-all hover:gap-2.5 text-[var(--color-primary)] hover:text-[#00f2fe]">
//               View All Transactions <ChevronRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//         {/* ── Recent Users ── */}
//         <div className="rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <UserPlus className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Recent Registrations
//             </h3>
//           </div>
//           <div className="divide-y divide-[var(--color-navy-light)]">
//             {data.recentActivity?.slice(0, 5).map((activity, i) => (
//               <div
//                 key={i}
//                 className="flex items-center gap-4 px-5 py-3.5 transition-all cursor-pointer hover:bg-purple-500/15/50"
//               >
//                 <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/20">
//                   {activity.username?.substring(0, 2).toUpperCase() || "U"}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-semibold truncate text-[var(--color-ink)]">
//                     {activity.username || "Unknown"}
//                   </p>
//                   <p className="text-xs truncate text-[var(--color-muted)]">
//                     {activity.email || "N/A"}
//                   </p>
//                 </div>
//                 <p className="text-xs flex-shrink-0 text-[var(--color-muted)]">
//                   {formatDate(activity.created_at)}
//                 </p>
//               </div>
//             ))}
//           </div>
//           <div className="px-5 py-3 border-t border-[var(--color-navy-light)]">
//             <button className="flex items-center gap-1.5 text-sm font-medium transition-all hover:gap-2.5 text-[var(--color-primary)] hover:text-[#00f2fe]">
//               View All Users <ChevronRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Dashboard;






// import React, { useState, useEffect } from "react";
// import {
//   Users,
//   TrendingUp,
//   Activity,
//   CreditCard,
//   PieChart,
//   ArrowUpRight,
//   RefreshCw,
//   Calendar,
//   Clock,
//   AlertCircle,
//   Shield,
//   UserPlus,
//   Wallet,
//   BarChart3,
//   ChevronRight,
//   LayoutDashboard,
//   Gift,
//   ArrowDownUp,
//   Briefcase,
//   Coins,
// } from "lucide-react";
// import api from "../../api/axiosInstance";

// const Dashboard = () => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [refreshKey, setRefreshKey] = useState(0);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         setError(null);
//         const response = await api.get("/admin/dashboard");
//         if (response.data && response.data.success) {
//           setData(response.data.data);
//         } else {
//           throw new Error(
//             response.data?.message || "No data received from API",
//           );
//         }
//       } catch (err) {
//         console.error("Fetch Error:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [refreshKey]);

//   const handleRefresh = () => setRefreshKey((prev) => prev + 1);

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const formatCompactNumber = (num) => {
//     return num != null ? Number(num).toFixed(2) : "0.00";
//   };

//   // Token quantity (MW) — thoda zyada precision, thousands separator ke saath
//   const formatTokens = (num) => {
//     return Number(num || 0).toLocaleString("en-US", {
//       minimumFractionDigits: 2,
//       maximumFractionDigits: 2,
//     });
//   };

//   // USD with thousands separator: 1142829.51 -> 1,142,829.51
//   const formatUSD = (num) => {
//     return Number(num || 0).toLocaleString("en-US", {
//       minimumFractionDigits: 2,
//       maximumFractionDigits: 2,
//     });
//   };

//   // staking_freeze_transactions ka numeric status -> readable label
//   const depositStatusLabel = (status) => {
//     const map = { 0: "pending", 1: "in progress", 2: "settled" };
//     return map[status] ?? status ?? "N/A";
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[var(--color-abyss)] text-[var(--color-ink)]">
//         <div className="flex flex-col items-center gap-4">
//           <div className="relative w-16 h-16">
//             <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--color-primary)] animate-spin" />
//             <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-[var(--color-accent)] animate-spin [animation-direction:reverse]" />
//           </div>
//           <p className="text-sm font-medium tracking-widest uppercase text-[var(--color-muted)]">
//             Loading Dashboard
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--color-abyss)]">
//         <div className="max-w-md w-full rounded-2xl p-8 text-center bg-[var(--color-navy)] border border-[var(--color-error-text)]/30 shadow-xl">
//           <AlertCircle className="w-12 h-12 mx-auto mb-4 text-[var(--color-error)]" />
//           <p className="text-[var(--color-ink)] font-bold text-xl mb-2">
//             Connection Error
//           </p>
//           <p className="text-sm mb-6 text-[var(--color-muted)]">{error}</p>
//           <button
//             onClick={handleRefresh}
//             className="px-6 py-2.5 rounded-xl text-sm font-semibold text-[var(--color-error-text)] bg-[var(--color-error-bg)] hover:bg-[var(--color-error-bg)]/80 transition-all border border-[var(--color-error-text)]/30"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[var(--color-abyss)] text-[var(--color-muted)]">
//         <p>No data available</p>
//       </div>
//     );
//   }

//   const fin = data.financialStats || {};

//   // tokens: sirf un cards me jinke paas token amount hai (ROI Distributed me nahi)
//   const mainStats = [
//     {
//       title: "Total Users",
//       value: formatCompactNumber(data.userStats?.totalUsers || 0),
//       subtitle: `${data.userStats?.activeUsers || 0} active`,
//       icon: Users,
//     },
//     {
//       title: "Total Deposits",
//       value: `$${formatCompactNumber(fin.totalDeposits?.total || 0)}`,
//       tokens: fin.totalDeposits?.total_tokens,
//       subtitle: `${fin.totalDeposits?.count || 0} transactions`,
//       icon: CreditCard,
//     },
//     {
//       title: "Total Withdrawals",
//       value: `$${formatCompactNumber(fin.totalWithdrawals?.total || 0)}`,
//       tokens: fin.totalWithdrawals?.total_tokens,
//       subtitle: `${fin.totalWithdrawals?.count || 0} transactions`,
//       icon: ArrowUpRight,
//     },
//     {
//       title: "ROI Distributed",
//       value: `$${formatCompactNumber(fin.totalROIDistributed?.total || 0)}`,
//       subtitle: `${fin.totalROIDistributed?.count || 0} distributions`,
//       icon: TrendingUp,
//     },
//   ];

//   // Quick Insights: har item ka apna rang (full class strings, Tailwind ke liye)
//   const totalUsersCount = Number(data.userStats?.totalUsers || 0);
//   const activeUsersCount = Number(data.userStats?.activeUsers || 0);
//   const activeInvestorsCount =
//     data.planStats?.reduce((sum, p) => sum + (p.users || 0), 0) || 0;
//   const activePct =
//     totalUsersCount > 0
//       ? ((activeUsersCount / totalUsersCount) * 100).toFixed(0)
//       : 0;

//   const quickStats = [
//     {
//       title: "Total Users",
//       value: totalUsersCount,
//       hint: "All registered",
//       icon: Users,
//       icon_cls: "bg-emerald-100 text-emerald-600",
//       row_cls: "border-emerald-100 hover:bg-emerald-50",
//     },
//     {
//       title: "Active Users",
//       value: activeUsersCount,
//       hint: `${activePct}% of total`,
//       icon: Activity,
//       icon_cls: "bg-sky-100 text-sky-600",
//       row_cls: "border-sky-100 hover:bg-sky-50",
//     },
//     {
//       title: "Active Investors",
//       value: activeInvestorsCount,
//       hint: "On a plan",
//       icon: Briefcase,
//       icon_cls: "bg-violet-100 text-violet-600",
//       row_cls: "border-violet-100 hover:bg-violet-50",
//     },
//     {
//       title: "New Today",
//       value: data.userStats?.newUsersToday || 0,
//       hint: "Registrations",
//       icon: UserPlus,
//       icon_cls: "bg-amber-100 text-amber-600",
//       row_cls: "border-amber-100 hover:bg-amber-50",
//     },
//     {
//       title: "This Month",
//       value: data.userStats?.newUsersThisMonth || 0,
//       hint: "Registrations",
//       icon: Calendar,
//       icon_cls: "bg-indigo-100 text-indigo-600",
//       row_cls: "border-indigo-100 hover:bg-indigo-50",
//     },
//     {
//       title: "Blocked Users",
//       value: data.userStats?.blockedUsers || 0,
//       hint: "Restricted accounts",
//       icon: Shield,
//       icon_cls: "bg-rose-100 text-rose-600",
//       row_cls: "border-rose-100 hover:bg-rose-50",
//     },
//   ];

//   // Har card ka apna color theme (accent). Classes full strings me hain
//   // taaki Tailwind unhe build me include kare.
//   const ACCENTS = {
//     emerald: {
//       border: "border-emerald-200",
//       bg: "from-white to-emerald-50",
//       blob: "bg-emerald-400",
//       icon: "bg-emerald-100 text-emerald-600",
//       pill: "bg-emerald-100 text-emerald-700",
//       chip: "border-emerald-200 text-emerald-700",
//     },
//     amber: {
//       border: "border-amber-200",
//       bg: "from-white to-amber-50",
//       blob: "bg-amber-400",
//       icon: "bg-amber-100 text-amber-600",
//       pill: "bg-amber-100 text-amber-700",
//       chip: "border-amber-200 text-amber-700",
//     },
//     sky: {
//       border: "border-sky-200",
//       bg: "from-white to-sky-50",
//       blob: "bg-sky-400",
//       icon: "bg-sky-100 text-sky-600",
//       pill: "bg-sky-100 text-sky-700",
//       chip: "border-sky-200 text-sky-700",
//     },
//     rose: {
//       border: "border-rose-200",
//       bg: "from-white to-rose-50",
//       blob: "bg-rose-400",
//       icon: "bg-rose-100 text-rose-600",
//       pill: "bg-rose-100 text-rose-700",
//       chip: "border-rose-200 text-rose-700",
//     },
//     violet: {
//       border: "border-violet-200",
//       bg: "from-white to-violet-50",
//       blob: "bg-violet-400",
//       icon: "bg-violet-100 text-violet-600",
//       pill: "bg-violet-100 text-violet-700",
//       chip: "border-violet-200 text-violet-700",
//     },
//     teal: {
//       border: "border-teal-200",
//       bg: "from-white to-teal-50",
//       blob: "bg-teal-400",
//       icon: "bg-teal-100 text-teal-600",
//       pill: "bg-teal-100 text-teal-700",
//       chip: "border-teal-200 text-teal-700",
//     },
//   };

//   const financialCards = [
//     {
//       label: "Total Deposits",
//       value: fin.totalDeposits?.total || 0,
//       tokens: fin.totalDeposits?.total_tokens,
//       count: fin.totalDeposits?.count || 0,
//       icon: CreditCard,
//       accent: ACCENTS.emerald,
//     },
//     {
//       label: "Pending Deposits",
//       value: fin.pendingDeposits?.total || 0,
//       tokens: fin.pendingDeposits?.total_tokens,
//       count: fin.pendingDeposits?.count || 0,
//       icon: Clock,
//       accent: ACCENTS.amber,
//     },
//     {
//       label: "Total Withdrawals",
//       value: fin.totalWithdrawals?.total || 0,
//       tokens: fin.totalWithdrawals?.total_tokens,
//       fee: fin.totalWithdrawals?.fee_usd,
//       net: fin.totalWithdrawals?.net_usd,
//       count: fin.totalWithdrawals?.count || 0,
//       icon: ArrowDownUp,
//       accent: ACCENTS.sky,
//     },
//     {
//       label: "Pending Withdrawals",
//       value: fin.pendingWithdrawals?.total || 0,
//       tokens: fin.pendingWithdrawals?.total_tokens,
//       fee: fin.pendingWithdrawals?.fee_usd,
//       net: fin.pendingWithdrawals?.net_usd,
//       count: fin.pendingWithdrawals?.count || 0,
//       icon: Clock,
//       accent: ACCENTS.rose,
//     },
//     {
//       label: "ROI Distributed",
//       value: fin.totalROIDistributed?.total || 0,
//       count: fin.totalROIDistributed?.count || 0,
//       icon: Gift,
//       accent: ACCENTS.violet,
//     },
//     {
//       // 6th card: grid ko poora karta hai (3 x 2) aur profit dikhata hai
//       label: "Net Profit",
//       value: fin.profitLoss?.profit || 0,
//       pill: `${fin.profitLoss?.profitMargin || 0}% margin`,
//       note: "Deposits − Withdrawals − ROI",
//       count: 0,
//       icon: TrendingUp,
//       accent: ACCENTS.teal,
//     },
//   ];

//   // Plan cards ke liye rang (plans ke hisaab se ghoomte rehte hain)
//   const PLAN_ACCENTS = [
//     ACCENTS.sky,
//     ACCENTS.emerald,
//     ACCENTS.violet,
//     ACCENTS.amber,
//     ACCENTS.rose,
//     ACCENTS.teal,
//   ];

//   // ✅ FIX: planStats se activeInvestors (755), investmentStats se business volume
//   const totalBusiness = data.investmentStats?.total || 0;
//   const totalBusinessCount = data.planStats?.reduce((sum, p) => sum + (p.users || 0), 0) || 0;

//   return (
//     <div className="min-h-screen bg-[var(--color-abyss)] text-[var(--color-ink)]">
//       <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 space-y-6">

//         {/* ── Header ── */}
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//           <div className="flex items-center gap-4">
//             <div className="relative flex-shrink-0">
//               <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
//                 <LayoutDashboard className="w-5 h-5" />
//               </div>
//               <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
//             </div>
//             <div>
//               <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-[var(--color-ink)]">
//                 Admin{" "}
//                 <span className="text-[#00f2fe]">
//                   Dashboard
//                 </span>
//               </h1>
//               <p className="text-xs tracking-wider uppercase mt-0.5 text-[var(--color-muted)]">
//                 Real-time platform overview
//               </p>
//             </div>
//           </div>
//           <button
//             onClick={handleRefresh}
//             className="group flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all bg-purple-500/15 border border-[var(--color-primary)]/30 text-[#00f2fe] hover:bg-purple-500/15/80"
//           >
//             <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-700 text-[var(--color-primary)]" />
//             Refresh
//           </button>
//         </div>

//         {/* ── Total Business Card ── */}
//         <div className="relative rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-primary)]/30 shadow-lg">
//           <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent" />

//           <div className="p-4 sm:p-6">

//             {/* Top section */}
//             <div className="flex flex-col gap-5">

//               {/* Icon + Title Row */}
//               <div className="flex items-center gap-4">
//                 <div className="relative flex-shrink-0">
//                   <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center bg-purple-500/15 border border-[var(--color-primary)]/40 text-[var(--color-primary)]">
//                     <Briefcase className="w-6 h-6 sm:w-7 sm:h-7" />
//                   </div>
//                   <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[var(--color-accent)] animate-pulse" />
//                 </div>
//                 <div>
//                   <p className="text-xs uppercase tracking-widest font-semibold text-[var(--color-muted)] mb-0.5">
//                     Platform
//                   </p>
//                   <h2 className="text-lg sm:text-xl font-bold text-[var(--color-ink)]">
//                     Total Business
//                   </h2>
//                 </div>
//               </div>

//               {/* Stats Grid — 1 col on mobile, 3 col on sm+ */}
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-0 sm:divide-x sm:divide-[var(--color-navy-light)]">

//                 {/* Business Volume */}
//                 <div className="flex flex-col sm:pr-8">
//                   <p className="text-xs uppercase tracking-wider text-[var(--color-muted)] mb-1">
//                     Business Volume
//                   </p>
//                   <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00f2fe] break-all">
//                     ${formatCompactNumber(totalBusiness)}
//                   </span>
//                 </div>

//                 {/* Active Investors */}
//                 <div className="flex flex-col sm:px-8">
//                   <p className="text-xs uppercase tracking-wider text-[var(--color-muted)] mb-1">
//                     Active Investors
//                   </p>
//                   <div className="flex items-baseline gap-2">
//                     <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-ink)]">
//                       {Number(totalBusinessCount).toLocaleString()}
//                     </span>
//                     <span className="text-sm text-[var(--color-muted)]">users</span>
//                   </div>
//                 </div>

//                 {/* Avg per user */}
//                 <div className="flex flex-col sm:pl-8">
//                   <p className="text-xs uppercase tracking-wider text-[var(--color-muted)] mb-1">
//                     Avg. Per User
//                   </p>
//                   <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-ink)] break-all">
//                     ${totalBusinessCount > 0
//                       ? formatCompactNumber(totalBusiness / totalBusinessCount)
//                       : "0.00"}
//                   </span>
//                 </div>

//               </div>
//             </div>

//             {/* Progress bar */}
//             <div className="mt-5 w-full h-1.5 rounded-full bg-[var(--color-abyss)] overflow-hidden">
//               <div
//                 className="h-full rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] transition-all duration-1000"
//                 style={{ width: totalBusiness > 0 ? "100%" : "0%" }}
//               />
//             </div>
//             <div className="mt-2 flex items-center justify-between">
//               <p className="text-xs text-[var(--color-muted)]">
//                 All active plan investments
//               </p>
//               <span className="text-xs font-semibold text-[#00f2fe]">
//                 Live
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* ── Main Stat Cards ── */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {mainStats.map((stat, i) => {
//             const Icon = stat.icon;
//             return (
//               <div
//                 key={i}
//                 className="relative rounded-2xl p-5 overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm hover:-translate-y-1 transition-all"
//               >
//                 <div className="relative">
//                   <div className="flex items-start justify-between mb-4">
//                     <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
//                       <Icon className="w-5 h-5" />
//                     </div>
//                     <div className="text-xs font-bold px-2 py-0.5 rounded-full bg-[var(--color-success-bg)] text-[var(--color-success-text)]">
//                       +12%
//                     </div>
//                   </div>
//                   <p className="text-xs uppercase tracking-widest mb-1 text-[var(--color-muted)]">
//                     {stat.title}
//                   </p>
//                   <p className="text-2xl lg:text-3xl font-bold tracking-tight mb-1 text-[var(--color-ink)]">
//                     {stat.value}
//                   </p>
//                   {stat.tokens !== undefined && (
//                     <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full mb-2 bg-purple-500/15 border border-[var(--color-primary)]/30 text-[#00f2fe]">
//                       <Coins className="w-3.5 h-3.5" />
//                       <span className="text-xs font-bold">
//                         {formatTokens(stat.tokens)} MW
//                       </span>
//                     </div>
//                   )}
//                   <p className="text-xs text-[var(--color-muted)]">
//                     {stat.subtitle}
//                   </p>
//                 </div>
//                 <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--color-primary)]" />
//               </div>
//             );
//           })}
//         </div>

//         {/* ── Quick Stats + Financial Overview ── */}
//         <div className="grid grid-cols-12 gap-4 lg:gap-6">
//           {/* Quick Stats */}
//           <div className="col-span-12">
//             <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <BarChart3 className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Quick Insights
//                 </h3>
//               </div>
//               {/* Responsive tiles: mobile 2 col, tablet 3 col, desktop 6 col (ek row) */}
//               <div className="p-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
//                 {quickStats.map((stat, i) => {
//                   const Icon = stat.icon;
//                   return (
//                     <div
//                       key={i}
//                       className={`group rounded-2xl border bg-[#0c041e]/90 p-4 flex flex-col justify-between gap-4 min-h-[120px] transition-all duration-300 cursor-pointer hover:shadow-md hover:-translate-y-0.5 ${stat.row_cls}`}
//                     >
//                       <div
//                         className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${stat.icon_cls}`}
//                       >
//                         <Icon className="w-5 h-5" />
//                       </div>
//                       <div className="min-w-0">
//                         <p className="text-2xl font-extrabold tracking-tight leading-none mb-1.5 text-[var(--color-ink)]">
//                           {Number(stat.value).toLocaleString()}
//                         </p>
//                         <p className="text-sm font-semibold truncate text-[var(--color-ink)]">
//                           {stat.title}
//                         </p>
//                         <p className="text-[11px] truncate text-[var(--color-muted)]">
//                           {stat.hint}
//                         </p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>

//           {/* Financial Overview + Plan Distribution */}
//           <div className="col-span-12 space-y-4">
//             {/* Financial Cards */}
//             <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <Wallet className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Financial Overview
//                 </h3>
//               </div>
//               <div className="p-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
//                 {financialCards.map((card, i) => {
//                   const Icon = card.icon;
//                   const a = card.accent;
//                   return (
//                     <div
//                       key={i}
//                       className={`group relative overflow-hidden rounded-2xl p-4 border bg-gradient-to-br ${a.border} ${a.bg} shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300`}
//                     >
//                       {/* soft decorative glow */}
//                       <div
//                         className={`absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-20 blur-xl group-hover:opacity-30 transition-opacity ${a.blob}`}
//                       />

//                       {/* top row: icon + txn count */}
//                       <div className="relative flex items-center justify-between mb-4">
//                         <div
//                           className={`w-10 h-10 rounded-xl flex items-center justify-center ${a.icon}`}
//                         >
//                           <Icon className="w-5 h-5" />
//                         </div>
//                         <span
//                           className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${a.pill}`}
//                         >
//                           {card.pill ?? `${Number(card.count).toLocaleString()} txns`}
//                         </span>
//                       </div>

//                       {/* label */}
//                       <p className="relative text-[11px] uppercase tracking-widest font-semibold mb-1 text-[var(--color-muted)]">
//                         {card.label}
//                       </p>

//                       {/* USD value */}
//                       <div className="relative flex flex-wrap items-baseline gap-x-1.5 gap-y-0 mb-3">
//                         <span className="text-2xl font-extrabold tracking-tight text-[var(--color-ink)] whitespace-nowrap">
//                           ${formatUSD(card.value)}
//                         </span>
//                         <span className="text-[11px] font-semibold text-[var(--color-muted)]">
//                           USD
//                         </span>
//                       </div>

//                       {/* MW token value */}
//                       {card.tokens !== undefined && (
//                         <div
//                           className={`relative flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl px-3 py-2 bg-white/80 border ${a.chip}`}
//                         >
//                           <div className="flex items-center gap-1.5 whitespace-nowrap">
//                             <Coins className="w-4 h-4 flex-shrink-0" />
//                             <span className="text-[11px] font-semibold uppercase tracking-wider">
//                               MW Tokens
//                             </span>
//                           </div>
//                           <span className="ml-auto text-sm font-bold whitespace-nowrap text-right">
//                             {formatTokens(card.tokens)}
//                           </span>
//                         </div>
//                       )}

//                       {/* short note (sirf Net Profit card) */}
//                       {card.note && (
//                         <p className="relative text-[11px] font-medium text-[var(--color-muted)]">
//                           {card.note}
//                         </p>
//                       )}

//                       {/* fee / net (sirf withdrawals) */}
//                       {card.fee !== undefined && (
//                         <div className="relative mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
//                           <div className="rounded-lg px-2.5 py-1.5 bg-white/60 border border-black/5">
//                             <p className="text-[var(--color-muted)]">Admin Fee</p>
//                             <p className="font-semibold text-[var(--color-ink)]">
//                               ${formatUSD(card.fee)}
//                             </p>
//                           </div>
//                           <div className="rounded-lg px-2.5 py-1.5 bg-white/60 border border-black/5">
//                             <p className="text-[var(--color-muted)]">Net Payout</p>
//                             <p className="font-semibold text-[var(--color-ink)]">
//                               ${formatUSD(card.net)}
//                             </p>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Plan Distribution */}
//             <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <PieChart className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Plan Distribution
//                 </h3>
//               </div>
//               {/* 1 plan = poori width ka banner; zyada plans = responsive grid */}
//               <div
//                 className={`p-4 grid gap-4 ${
//                   (data.planStats?.length || 0) > 1
//                     ? "grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3"
//                     : "grid-cols-1"
//                 }`}
//               >
//                 {data.planStats?.map((plan, i) => {
//                   const a = PLAN_ACCENTS[i % PLAN_ACCENTS.length];
//                   const users = Number(plan.users || 0);
//                   const invested = Number(plan.total_invested || 0);
//                   const pct = data.userStats?.totalUsers
//                     ? ((users / data.userStats.totalUsers) * 100).toFixed(0)
//                     : 0;
//                   const avg = users > 0 ? invested / users : 0;
//                   return (
//                     <div
//                       key={plan.id ?? i}
//                       className={`group relative overflow-hidden rounded-2xl p-5 border bg-gradient-to-br ${a.border} ${a.bg} shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300`}
//                     >
//                       {/* soft decorative glow */}
//                       <div
//                         className={`absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-20 blur-2xl group-hover:opacity-30 transition-opacity ${a.blob}`}
//                       />

//                       {/* header: icon + plan name + share pill */}
//                       <div className="relative flex items-center justify-between gap-3 mb-5">
//                         <div className="flex items-center gap-3 min-w-0">
//                           <div
//                             className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${a.icon}`}
//                           >
//                             <PieChart className="w-5 h-5" />
//                           </div>
//                           <div className="min-w-0">
//                             <p className="text-[11px] uppercase tracking-widest font-semibold text-[var(--color-muted)]">
//                               Plan
//                             </p>
//                             <p className="text-base font-bold truncate text-[var(--color-ink)]">
//                               {plan.name || "Unknown"}
//                             </p>
//                           </div>
//                         </div>
//                         <span
//                           className={`text-[11px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${a.pill}`}
//                         >
//                           {pct}% of users
//                         </span>
//                       </div>

//                       {/* stats: users / invested / avg */}
//                       <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
//                         <div className="rounded-xl px-3.5 py-3 bg-white/70 border border-black/5">
//                           <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                             Users
//                           </p>
//                           <p className="text-xl font-extrabold tracking-tight whitespace-nowrap text-[var(--color-ink)]">
//                             {users.toLocaleString()}
//                           </p>
//                         </div>
//                         <div className="rounded-xl px-3.5 py-3 bg-white/70 border border-black/5">
//                           <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                             Total Invested
//                           </p>
//                           <p className="text-xl font-extrabold tracking-tight whitespace-nowrap text-[var(--color-ink)]">
//                             ${formatUSD(invested)}
//                           </p>
//                         </div>
//                         <div className="rounded-xl px-3.5 py-3 bg-white/70 border border-black/5">
//                           <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                             Avg. Per User
//                           </p>
//                           <p className="text-xl font-extrabold tracking-tight whitespace-nowrap text-[var(--color-ink)]">
//                             ${formatUSD(avg)}
//                           </p>
//                         </div>
//                       </div>

//                       {/* progress: plan ka users share */}
//                       <div className="relative w-full h-2 rounded-full bg-white/80 border border-black/5 overflow-hidden">
//                         <div
//                           className={`h-full rounded-full transition-all duration-1000 ${a.blob}`}
//                           style={{ width: `${pct}%` }}
//                         />
//                       </div>
//                       <p className="relative mt-2 text-[11px] text-[var(--color-muted)]">
//                         {Number(plan.investment_count || 0).toLocaleString()} investments
//                       </p>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── Today's Activity ── */}
//         <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <Activity className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Today's Activity
//             </h3>
//           </div>
//           <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
//             {data.transactionStats?.todayTransactions?.map((tx, i) => {
//               return (
//                 <div
//                   key={i}
//                   className="rounded-xl p-5 cursor-pointer bg-[var(--color-abyss)] border border-[var(--color-navy-light)] hover:bg-purple-500/15 transition-all"
//                 >
//                   <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-4 bg-purple-500/15 border border-[var(--color-primary)]/30">
//                     <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
//                     <span className="text-xs font-bold uppercase tracking-wider text-[#00f2fe]">
//                       {tx.type || "N/A"}
//                     </span>
//                   </div>
//                   <div className="flex items-end justify-between">
//                     <div>
//                       <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                         Count
//                       </p>
//                       <p className="text-3xl font-bold text-[var(--color-ink)]">
//                         {tx.count || 0}
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                         Amount
//                       </p>
//                       <p className="text-2xl font-bold text-[#00f2fe]">
//                         ${formatCompactNumber(tx.amount || 0)}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* ── Top Transactions Table ── */}
//         <div className="rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <Activity className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Top Transactions
//             </h3>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-[var(--color-abyss)] border-b border-[var(--color-navy-light)]">
//                   {["Type", "Username", "Amount", "Status"].map((h) => (
//                     <th
//                       key={h}
//                       className="text-left py-3 px-5 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-muted)]"
//                     >
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-[var(--color-navy-light)]">
//                 {data.transactionStats?.topTransactions?.slice(0, 5).map((tx, i) => (
//                   <tr
//                     key={i}
//                     className="hover:bg-purple-500/15/50 transition-all"
//                   >
//                     <td className="py-3.5 px-5">
//                       <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium capitalize bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30">
//                         {tx.type || "N/A"}
//                       </span>
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <div className="flex items-center gap-2.5">
//                         <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-purple-500/15 text-[#00f2fe]">
//                           {tx.username?.substring(0, 1).toUpperCase() || "U"}
//                         </div>
//                         <span className="text-sm font-medium text-[var(--color-ink)]">
//                           {tx.username || "Unknown"}
//                         </span>
//                       </div>
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <span className="font-bold text-base text-[#00f2fe]">
//                         ${formatCompactNumber(tx.amount || 0)}
//                       </span>
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium capitalize bg-[var(--color-success-bg)] text-[var(--color-success-text)]">
//                         <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
//                         {depositStatusLabel(tx.status)}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           <div className="px-5 py-3 border-t border-[var(--color-navy-light)]">
//             <button className="flex items-center gap-1.5 text-sm font-medium transition-all hover:gap-2.5 text-[var(--color-primary)] hover:text-[#00f2fe]">
//               View All Transactions <ChevronRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//         {/* ── Recent Users ── */}
//         <div className="rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <UserPlus className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Recent Registrations
//             </h3>
//           </div>
//           <div className="divide-y divide-[var(--color-navy-light)]">
//             {data.recentActivity?.slice(0, 5).map((activity, i) => (
//               <div
//                 key={i}
//                 className="flex items-center gap-4 px-5 py-3.5 transition-all cursor-pointer hover:bg-purple-500/15/50"
//               >
//                 <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/20">
//                   {activity.username?.substring(0, 2).toUpperCase() || "U"}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-semibold truncate text-[var(--color-ink)]">
//                     {activity.username || "Unknown"}
//                   </p>
//                   <p className="text-xs truncate text-[var(--color-muted)]">
//                     {activity.email || "N/A"}
//                   </p>
//                 </div>
//                 <p className="text-xs flex-shrink-0 text-[var(--color-muted)]">
//                   {formatDate(activity.created_at)}
//                 </p>
//               </div>
//             ))}
//           </div>
//           <div className="px-5 py-3 border-t border-[var(--color-navy-light)]">
//             <button className="flex items-center gap-1.5 text-sm font-medium transition-all hover:gap-2.5 text-[var(--color-primary)] hover:text-[#00f2fe]">
//               View All Users <ChevronRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Dashboard;





// import React, { useState, useEffect } from "react";
// import {
//   Users,
//   TrendingUp,
//   Activity,
//   CreditCard,
//   PieChart,
//   ArrowUpRight,
//   RefreshCw,
//   Calendar,
//   Clock,
//   AlertCircle,
//   Shield,
//   UserPlus,
//   Wallet,
//   BarChart3,
//   ChevronRight,
//   LayoutDashboard,
//   Gift,
//   ArrowDownUp,
//   Briefcase,
//   Coins,
// } from "lucide-react";
// import api from "../../api/axiosInstance";

// const Dashboard = () => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [refreshKey, setRefreshKey] = useState(0);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         setError(null);
//         const response = await api.get("/admin/dashboard");
//         if (response.data && response.data.success) {
//           setData(response.data.data);
//         } else {
//           throw new Error(
//             response.data?.message || "No data received from API",
//           );
//         }
//       } catch (err) {
//         console.error("Fetch Error:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [refreshKey]);

//   const handleRefresh = () => setRefreshKey((prev) => prev + 1);

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const formatCompactNumber = (num) => {
//     return num != null ? Number(num).toFixed(2) : "0.00";
//   };

//   // Token quantity (MW) — thoda zyada precision, thousands separator ke saath
//   const formatTokens = (num) => {
//     return Number(num || 0).toLocaleString("en-US", {
//       minimumFractionDigits: 2,
//       maximumFractionDigits: 2,
//     });
//   };

//   // USD with thousands separator: 1142829.51 -> 1,142,829.51
//   const formatUSD = (num) => {
//     return Number(num || 0).toLocaleString("en-US", {
//       minimumFractionDigits: 2,
//       maximumFractionDigits: 2,
//     });
//   };

//   // staking_freeze_transactions ka numeric status -> readable label
//   const depositStatusLabel = (status) => {
//     const map = { 0: "pending", 1: "in progress", 2: "settled" };
//     return map[status] ?? status ?? "N/A";
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[var(--color-abyss)] text-[var(--color-ink)]">
//         <div className="flex flex-col items-center gap-4">
//           <div className="relative w-16 h-16">
//             <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--color-primary)] animate-spin" />
//             <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-[var(--color-accent)] animate-spin [animation-direction:reverse]" />
//           </div>
//           <p className="text-sm font-medium tracking-widest uppercase text-[var(--color-muted)]">
//             Loading Dashboard
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--color-abyss)]">
//         <div className="max-w-md w-full rounded-2xl p-8 text-center bg-[var(--color-navy)] border border-[var(--color-error-text)]/30 shadow-xl">
//           <AlertCircle className="w-12 h-12 mx-auto mb-4 text-[var(--color-error)]" />
//           <p className="text-[var(--color-ink)] font-bold text-xl mb-2">
//             Connection Error
//           </p>
//           <p className="text-sm mb-6 text-[var(--color-muted)]">{error}</p>
//           <button
//             onClick={handleRefresh}
//             className="px-6 py-2.5 rounded-xl text-sm font-semibold text-[var(--color-error-text)] bg-[var(--color-error-bg)] hover:bg-[var(--color-error-bg)]/80 transition-all border border-[var(--color-error-text)]/30"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[var(--color-abyss)] text-[var(--color-muted)]">
//         <p>No data available</p>
//       </div>
//     );
//   }

//   const fin = data.financialStats || {};

//   // tokens: sirf un cards me jinke paas token amount hai (ROI Distributed me nahi)
//   const mainStats = [
//     {
//       title: "Total Users",
//       value: formatCompactNumber(data.userStats?.totalUsers || 0),
//       subtitle: `${data.userStats?.activeUsers || 0} active`,
//       icon: Users,
//     },
//     {
//       title: "Total Deposits",
//       value: `$${formatCompactNumber(fin.totalDeposits?.total || 0)}`,
//       tokens: fin.totalDeposits?.total_tokens,
//       subtitle: `${fin.totalDeposits?.count || 0} transactions`,
//       icon: CreditCard,
//     },
//     {
//       title: "Total Withdrawals",
//       value: `$${formatCompactNumber(fin.totalWithdrawals?.total || 0)}`,
//       tokens: fin.totalWithdrawals?.total_tokens,
//       subtitle: `${fin.totalWithdrawals?.count || 0} transactions`,
//       icon: ArrowUpRight,
//     },
//     {
//       title: "ROI Distributed",
//       value: `$${formatCompactNumber(fin.totalROIDistributed?.total || 0)}`,
//       subtitle: `${fin.totalROIDistributed?.count || 0} distributions`,
//       icon: TrendingUp,
//     },
//   ];

//   // Quick Insights: har item ka apna rang (full class strings, Tailwind ke liye)
//   const totalUsersCount = Number(data.userStats?.totalUsers || 0);
//   const activeUsersCount = Number(data.userStats?.activeUsers || 0);
//   const activeInvestorsCount =
//     data.planStats?.reduce((sum, p) => sum + (p.users || 0), 0) || 0;
//   const activePct =
//     totalUsersCount > 0
//       ? ((activeUsersCount / totalUsersCount) * 100).toFixed(0)
//       : 0;

//   const quickStats = [
//     {
//       title: "Total Users",
//       value: totalUsersCount,
//       hint: "All registered",
//       icon: Users,
//       icon_cls: "bg-emerald-100 text-emerald-600",
//       row_cls: "border-emerald-100 hover:bg-emerald-50",
//     },
//     {
//       title: "Active Users",
//       value: activeUsersCount,
//       hint: `${activePct}% of total`,
//       icon: Activity,
//       icon_cls: "bg-sky-100 text-sky-600",
//       row_cls: "border-sky-100 hover:bg-sky-50",
//     },
//     {
//       title: "Active Investors",
//       value: activeInvestorsCount,
//       hint: "On a plan",
//       icon: Briefcase,
//       icon_cls: "bg-violet-100 text-violet-600",
//       row_cls: "border-violet-100 hover:bg-violet-50",
//     },
//     {
//       title: "New Today",
//       value: data.userStats?.newUsersToday || 0,
//       hint: "Registrations",
//       icon: UserPlus,
//       icon_cls: "bg-amber-100 text-amber-600",
//       row_cls: "border-amber-100 hover:bg-amber-50",
//     },
//     {
//       title: "This Month",
//       value: data.userStats?.newUsersThisMonth || 0,
//       hint: "Registrations",
//       icon: Calendar,
//       icon_cls: "bg-indigo-100 text-indigo-600",
//       row_cls: "border-indigo-100 hover:bg-indigo-50",
//     },
//     {
//       title: "Blocked Users",
//       value: data.userStats?.blockedUsers || 0,
//       hint: "Restricted accounts",
//       icon: Shield,
//       icon_cls: "bg-rose-100 text-rose-600",
//       row_cls: "border-rose-100 hover:bg-rose-50",
//     },
//   ];

//   // Har card ka apna color theme (accent). Classes full strings me hain
//   // taaki Tailwind unhe build me include kare.
//   const ACCENTS = {
//     emerald: {
//       border: "border-emerald-200",
//       bg: "from-white to-emerald-50",
//       blob: "bg-emerald-400",
//       icon: "bg-emerald-100 text-emerald-600",
//       pill: "bg-emerald-100 text-emerald-700",
//       chip: "border-emerald-200 text-emerald-700",
//     },
//     amber: {
//       border: "border-amber-200",
//       bg: "from-white to-amber-50",
//       blob: "bg-amber-400",
//       icon: "bg-amber-100 text-amber-600",
//       pill: "bg-amber-100 text-amber-700",
//       chip: "border-amber-200 text-amber-700",
//     },
//     sky: {
//       border: "border-sky-200",
//       bg: "from-white to-sky-50",
//       blob: "bg-sky-400",
//       icon: "bg-sky-100 text-sky-600",
//       pill: "bg-sky-100 text-sky-700",
//       chip: "border-sky-200 text-sky-700",
//     },
//     rose: {
//       border: "border-rose-200",
//       bg: "from-white to-rose-50",
//       blob: "bg-rose-400",
//       icon: "bg-rose-100 text-rose-600",
//       pill: "bg-rose-100 text-rose-700",
//       chip: "border-rose-200 text-rose-700",
//     },
//     violet: {
//       border: "border-violet-200",
//       bg: "from-white to-violet-50",
//       blob: "bg-violet-400",
//       icon: "bg-violet-100 text-violet-600",
//       pill: "bg-violet-100 text-violet-700",
//       chip: "border-violet-200 text-violet-700",
//     },
//     teal: {
//       border: "border-teal-200",
//       bg: "from-white to-teal-50",
//       blob: "bg-teal-400",
//       icon: "bg-teal-100 text-teal-600",
//       pill: "bg-teal-100 text-teal-700",
//       chip: "border-teal-200 text-teal-700",
//     },
//   };

//   const financialCards = [
//     {
//       label: "Total Deposits",
//       value: fin.totalDeposits?.total || 0,
//       tokens: fin.totalDeposits?.total_tokens,
//       count: fin.totalDeposits?.count || 0,
//       icon: CreditCard,
//       accent: ACCENTS.emerald,
//     },
//     {
//       label: "Pending Deposits",
//       value: fin.pendingDeposits?.total || 0,
//       tokens: fin.pendingDeposits?.total_tokens,
//       count: fin.pendingDeposits?.count || 0,
//       icon: Clock,
//       accent: ACCENTS.amber,
//     },
//     {
//       label: "Total Withdrawals",
//       value: fin.totalWithdrawals?.total || 0,
//       tokens: fin.totalWithdrawals?.total_tokens,
//       fee: fin.totalWithdrawals?.fee_usd,
//       net: fin.totalWithdrawals?.net_usd,
//       count: fin.totalWithdrawals?.count || 0,
//       icon: ArrowDownUp,
//       accent: ACCENTS.sky,
//     },
//     {
//       label: "Pending Withdrawals",
//       value: fin.pendingWithdrawals?.total || 0,
//       tokens: fin.pendingWithdrawals?.total_tokens,
//       fee: fin.pendingWithdrawals?.fee_usd,
//       net: fin.pendingWithdrawals?.net_usd,
//       count: fin.pendingWithdrawals?.count || 0,
//       icon: Clock,
//       accent: ACCENTS.rose,
//     },
//     {
//       label: "ROI Distributed",
//       value: fin.totalROIDistributed?.total || 0,
//       count: fin.totalROIDistributed?.count || 0,
//       icon: Gift,
//       accent: ACCENTS.violet,
//     },
//     {
//       // 6th card: grid ko poora karta hai (3 x 2) aur profit dikhata hai
//       label: "Net Profit",
//       value: fin.profitLoss?.profit || 0,
//       pill: `${fin.profitLoss?.profitMargin || 0}% margin`,
//       note: "Deposits − Withdrawals − ROI",
//       count: 0,
//       icon: TrendingUp,
//       accent: ACCENTS.teal,
//     },
//   ];

//   // Plan cards ke liye rang (plans ke hisaab se ghoomte rehte hain)
//   const PLAN_ACCENTS = [
//     ACCENTS.sky,
//     ACCENTS.emerald,
//     ACCENTS.violet,
//     ACCENTS.amber,
//     ACCENTS.rose,
//     ACCENTS.teal,
//   ];

//   // ✅ FIX: planStats se activeInvestors (755), investmentStats se business volume
//   const totalBusiness = data.investmentStats?.total || 0;
//   const totalBusinessCount = data.planStats?.reduce((sum, p) => sum + (p.users || 0), 0) || 0;

//   // Plan Distribution fallback: agar backend se plan ka amount / count na aaye
//   // aur sirf 1 plan ho, to Total Business (investments table) ka number use hoga.
//   const singlePlan = (data.planStats?.length || 0) === 1;
//   const fallbackInvested = singlePlan ? Number(totalBusiness || 0) : 0;
//   const fallbackCount = singlePlan ? Number(data.investmentStats?.count || 0) : 0;

//   return (
//     <div className="min-h-screen bg-[var(--color-abyss)] text-[var(--color-ink)]">
//       <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 space-y-6">

//         {/* ── Header ── */}
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//           <div className="flex items-center gap-4">
//             <div className="relative flex-shrink-0">
//               <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
//                 <LayoutDashboard className="w-5 h-5" />
//               </div>
//               <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
//             </div>
//             <div>
//               <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-[var(--color-ink)]">
//                 Admin{" "}
//                 <span className="text-[#00f2fe]">
//                   Dashboard
//                 </span>
//               </h1>
//               <p className="text-xs tracking-wider uppercase mt-0.5 text-[var(--color-muted)]">
//                 Real-time platform overview
//               </p>
//             </div>
//           </div>
//           <button
//             onClick={handleRefresh}
//             className="group flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all bg-purple-500/15 border border-[var(--color-primary)]/30 text-[#00f2fe] hover:bg-purple-500/15/80"
//           >
//             <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-700 text-[var(--color-primary)]" />
//             Refresh
//           </button>
//         </div>

//         {/* ── Total Business Card ── */}
//         <div className="relative rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-primary)]/30 shadow-lg">
//           <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent" />

//           <div className="p-4 sm:p-6">

//             {/* Top section */}
//             <div className="flex flex-col gap-5">

//               {/* Icon + Title Row */}
//               <div className="flex items-center gap-4">
//                 <div className="relative flex-shrink-0">
//                   <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center bg-purple-500/15 border border-[var(--color-primary)]/40 text-[var(--color-primary)]">
//                     <Briefcase className="w-6 h-6 sm:w-7 sm:h-7" />
//                   </div>
//                   <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[var(--color-accent)] animate-pulse" />
//                 </div>
//                 <div>
//                   <p className="text-xs uppercase tracking-widest font-semibold text-[var(--color-muted)] mb-0.5">
//                     Platform
//                   </p>
//                   <h2 className="text-lg sm:text-xl font-bold text-[var(--color-ink)]">
//                     Total Business
//                   </h2>
//                 </div>
//               </div>

//               {/* Stats Grid — 1 col on mobile, 3 col on sm+ */}
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-0 sm:divide-x sm:divide-[var(--color-navy-light)]">

//                 {/* Business Volume */}
//                 <div className="flex flex-col sm:pr-8">
//                   <p className="text-xs uppercase tracking-wider text-[var(--color-muted)] mb-1">
//                     Business Volume
//                   </p>
//                   <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#00f2fe] break-all">
//                     ${formatCompactNumber(totalBusiness)}
//                   </span>
//                 </div>

//                 {/* Active Investors */}
//                 <div className="flex flex-col sm:px-8">
//                   <p className="text-xs uppercase tracking-wider text-[var(--color-muted)] mb-1">
//                     Active Investors
//                   </p>
//                   <div className="flex items-baseline gap-2">
//                     <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-ink)]">
//                       {Number(totalBusinessCount).toLocaleString()}
//                     </span>
//                     <span className="text-sm text-[var(--color-muted)]">users</span>
//                   </div>
//                 </div>

//                 {/* Avg per user */}
//                 <div className="flex flex-col sm:pl-8">
//                   <p className="text-xs uppercase tracking-wider text-[var(--color-muted)] mb-1">
//                     Avg. Per User
//                   </p>
//                   <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-ink)] break-all">
//                     ${totalBusinessCount > 0
//                       ? formatCompactNumber(totalBusiness / totalBusinessCount)
//                       : "0.00"}
//                   </span>
//                 </div>

//               </div>
//             </div>

//             {/* Progress bar */}
//             <div className="mt-5 w-full h-1.5 rounded-full bg-[var(--color-abyss)] overflow-hidden">
//               <div
//                 className="h-full rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] transition-all duration-1000"
//                 style={{ width: totalBusiness > 0 ? "100%" : "0%" }}
//               />
//             </div>
//             <div className="mt-2 flex items-center justify-between">
//               <p className="text-xs text-[var(--color-muted)]">
//                 All active plan investments
//               </p>
//               <span className="text-xs font-semibold text-[#00f2fe]">
//                 Live
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* ── Main Stat Cards ── */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {mainStats.map((stat, i) => {
//             const Icon = stat.icon;
//             return (
//               <div
//                 key={i}
//                 className="relative rounded-2xl p-5 overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm hover:-translate-y-1 transition-all"
//               >
//                 <div className="relative">
//                   <div className="flex items-start justify-between mb-4">
//                     <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
//                       <Icon className="w-5 h-5" />
//                     </div>
//                     <div className="text-xs font-bold px-2 py-0.5 rounded-full bg-[var(--color-success-bg)] text-[var(--color-success-text)]">
//                       +12%
//                     </div>
//                   </div>
//                   <p className="text-xs uppercase tracking-widest mb-1 text-[var(--color-muted)]">
//                     {stat.title}
//                   </p>
//                   <p className="text-2xl lg:text-3xl font-bold tracking-tight mb-1 text-[var(--color-ink)]">
//                     {stat.value}
//                   </p>
//                   {stat.tokens !== undefined && (
//                     <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full mb-2 bg-purple-500/15 border border-[var(--color-primary)]/30 text-[#00f2fe]">
//                       <Coins className="w-3.5 h-3.5" />
//                       <span className="text-xs font-bold">
//                         {formatTokens(stat.tokens)} MW
//                       </span>
//                     </div>
//                   )}
//                   <p className="text-xs text-[var(--color-muted)]">
//                     {stat.subtitle}
//                   </p>
//                 </div>
//                 <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--color-primary)]" />
//               </div>
//             );
//           })}
//         </div>

//         {/* ── Quick Stats + Financial Overview ── */}
//         <div className="grid grid-cols-12 gap-4 lg:gap-6">
//           {/* Quick Stats */}
//           <div className="col-span-12">
//             <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <BarChart3 className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Quick Insights
//                 </h3>
//               </div>
//               {/* Responsive tiles: mobile 2 col, tablet 3 col, desktop 6 col (ek row) */}
//               <div className="p-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
//                 {quickStats.map((stat, i) => {
//                   const Icon = stat.icon;
//                   return (
//                     <div
//                       key={i}
//                       className={`group rounded-2xl border bg-[#0c041e]/90 p-4 flex flex-col justify-between gap-4 min-h-[120px] transition-all duration-300 cursor-pointer hover:shadow-md hover:-translate-y-0.5 ${stat.row_cls}`}
//                     >
//                       <div
//                         className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${stat.icon_cls}`}
//                       >
//                         <Icon className="w-5 h-5" />
//                       </div>
//                       <div className="min-w-0">
//                         <p className="text-2xl font-extrabold tracking-tight leading-none mb-1.5 text-[var(--color-ink)]">
//                           {Number(stat.value).toLocaleString()}
//                         </p>
//                         <p className="text-sm font-semibold truncate text-[var(--color-ink)]">
//                           {stat.title}
//                         </p>
//                         <p className="text-[11px] truncate text-[var(--color-muted)]">
//                           {stat.hint}
//                         </p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>

//           {/* Financial Overview + Plan Distribution */}
//           <div className="col-span-12 space-y-4">
//             {/* Financial Cards */}
//             <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <Wallet className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Financial Overview
//                 </h3>
//               </div>
//               <div className="p-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
//                 {financialCards.map((card, i) => {
//                   const Icon = card.icon;
//                   const a = card.accent;
//                   return (
//                     <div
//                       key={i}
//                       className={`group relative overflow-hidden rounded-2xl p-4 border bg-gradient-to-br ${a.border} ${a.bg} shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300`}
//                     >
//                       {/* soft decorative glow */}
//                       <div
//                         className={`absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-20 blur-xl group-hover:opacity-30 transition-opacity ${a.blob}`}
//                       />

//                       {/* top row: icon + txn count */}
//                       <div className="relative flex items-center justify-between mb-4">
//                         <div
//                           className={`w-10 h-10 rounded-xl flex items-center justify-center ${a.icon}`}
//                         >
//                           <Icon className="w-5 h-5" />
//                         </div>
//                         <span
//                           className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${a.pill}`}
//                         >
//                           {card.pill ?? `${Number(card.count).toLocaleString()} txns`}
//                         </span>
//                       </div>

//                       {/* label */}
//                       <p className="relative text-[11px] uppercase tracking-widest font-semibold mb-1 text-[var(--color-muted)]">
//                         {card.label}
//                       </p>

//                       {/* USD value */}
//                       <div className="relative flex flex-wrap items-baseline gap-x-1.5 gap-y-0 mb-3">
//                         <span className="text-2xl font-extrabold tracking-tight text-[var(--color-ink)] whitespace-nowrap">
//                           ${formatUSD(card.value)}
//                         </span>
//                         <span className="text-[11px] font-semibold text-[var(--color-muted)]">
//                           USD
//                         </span>
//                       </div>

//                       {/* MW token value */}
//                       {card.tokens !== undefined && (
//                         <div
//                           className={`relative flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl px-3 py-2 bg-white/80 border ${a.chip}`}
//                         >
//                           <div className="flex items-center gap-1.5 whitespace-nowrap">
//                             <Coins className="w-4 h-4 flex-shrink-0" />
//                             <span className="text-[11px] font-semibold uppercase tracking-wider">
//                               MW Tokens
//                             </span>
//                           </div>
//                           <span className="ml-auto text-sm font-bold whitespace-nowrap text-right">
//                             {formatTokens(card.tokens)}
//                           </span>
//                         </div>
//                       )}

//                       {/* short note (sirf Net Profit card) */}
//                       {card.note && (
//                         <p className="relative text-[11px] font-medium text-[var(--color-muted)]">
//                           {card.note}
//                         </p>
//                       )}

//                       {/* fee / net (sirf withdrawals) */}
//                       {card.fee !== undefined && (
//                         <div className="relative mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
//                           <div className="rounded-lg px-2.5 py-1.5 bg-white/60 border border-black/5">
//                             <p className="text-[var(--color-muted)]">Admin Fee</p>
//                             <p className="font-semibold text-[var(--color-ink)]">
//                               ${formatUSD(card.fee)}
//                             </p>
//                           </div>
//                           <div className="rounded-lg px-2.5 py-1.5 bg-white/60 border border-black/5">
//                             <p className="text-[var(--color-muted)]">Net Payout</p>
//                             <p className="font-semibold text-[var(--color-ink)]">
//                               ${formatUSD(card.net)}
//                             </p>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Plan Distribution */}
//             <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//               <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//                 <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//                   <PieChart className="w-4 h-4" />
//                 </div>
//                 <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//                   Plan Distribution
//                 </h3>
//               </div>
//               {/* 1 plan = poori width ka banner; zyada plans = responsive grid */}
//               <div
//                 className={`p-4 grid gap-4 ${
//                   (data.planStats?.length || 0) > 1
//                     ? "grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3"
//                     : "grid-cols-1"
//                 }`}
//               >
//                 {data.planStats?.map((plan, i) => {
//                   const a = PLAN_ACCENTS[i % PLAN_ACCENTS.length];
//                   const users = Number(plan.users || 0);
//                   // Backend se amount aaye to wahi; warna (sirf 1 plan par) Total Business ka number
//                   const apiInvested = Number(plan.total_invested || 0);
//                   const invested = apiInvested > 0 ? apiInvested : fallbackInvested;
//                   const apiCount = Number(plan.investment_count || 0);
//                   const investmentCount = apiCount > 0 ? apiCount : fallbackCount;
//                   const pct = data.userStats?.totalUsers
//                     ? ((users / data.userStats.totalUsers) * 100).toFixed(0)
//                     : 0;
//                   const avg = users > 0 ? invested / users : 0;
//                   return (
//                     <div
//                       key={plan.id ?? i}
//                       className={`group relative overflow-hidden rounded-2xl p-5 border bg-gradient-to-br ${a.border} ${a.bg} shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300`}
//                     >
//                       {/* soft decorative glow */}
//                       <div
//                         className={`absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-20 blur-2xl group-hover:opacity-30 transition-opacity ${a.blob}`}
//                       />

//                       {/* header: icon + plan name + share pill */}
//                       <div className="relative flex items-center justify-between gap-3 mb-5">
//                         <div className="flex items-center gap-3 min-w-0">
//                           <div
//                             className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${a.icon}`}
//                           >
//                             <PieChart className="w-5 h-5" />
//                           </div>
//                           <div className="min-w-0">
//                             <p className="text-[11px] uppercase tracking-widest font-semibold text-[var(--color-muted)]">
//                               Plan
//                             </p>
//                             <p className="text-base font-bold truncate text-[var(--color-ink)]">
//                               {plan.name || "Unknown"}
//                             </p>
//                           </div>
//                         </div>
//                         <span
//                           className={`text-[11px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${a.pill}`}
//                         >
//                           {pct}% of users
//                         </span>
//                       </div>

//                       {/* stats: users / invested / avg */}
//                       <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
//                         <div className="rounded-xl px-3.5 py-3 bg-white/70 border border-black/5">
//                           <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                             Users
//                           </p>
//                           <p className="text-xl font-extrabold tracking-tight whitespace-nowrap text-[var(--color-ink)]">
//                             {users.toLocaleString()}
//                           </p>
//                         </div>
//                         <div className="rounded-xl px-3.5 py-3 bg-white/70 border border-black/5">
//                           <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                             Total Invested ({users.toLocaleString()} users)
//                           </p>
//                           <p className="text-xl font-extrabold tracking-tight whitespace-nowrap text-[var(--color-ink)]">
//                             ${formatUSD(invested)}
//                           </p>
//                         </div>
//                         <div className="rounded-xl px-3.5 py-3 bg-white/70 border border-black/5">
//                           <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                             Avg. Per User
//                           </p>
//                           <p className="text-xl font-extrabold tracking-tight whitespace-nowrap text-[var(--color-ink)]">
//                             ${formatUSD(avg)}
//                           </p>
//                         </div>
//                       </div>

//                       {/* progress: plan ka users share */}
//                       <div className="relative w-full h-2 rounded-full bg-white/80 border border-black/5 overflow-hidden">
//                         <div
//                           className={`h-full rounded-full transition-all duration-1000 ${a.blob}`}
//                           style={{ width: `${pct}%` }}
//                         />
//                       </div>
//                       <p className="relative mt-2 text-[11px] text-[var(--color-muted)]">
//                         {investmentCount.toLocaleString()} investments
//                       </p>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── Today's Activity ── */}
//         <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <Activity className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Today's Activity
//             </h3>
//           </div>
//           <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
//             {data.transactionStats?.todayTransactions?.map((tx, i) => {
//               return (
//                 <div
//                   key={i}
//                   className="rounded-xl p-5 cursor-pointer bg-[var(--color-abyss)] border border-[var(--color-navy-light)] hover:bg-purple-500/15 transition-all"
//                 >
//                   <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-4 bg-purple-500/15 border border-[var(--color-primary)]/30">
//                     <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
//                     <span className="text-xs font-bold uppercase tracking-wider text-[#00f2fe]">
//                       {tx.type || "N/A"}
//                     </span>
//                   </div>
//                   <div className="flex items-end justify-between">
//                     <div>
//                       <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                         Count
//                       </p>
//                       <p className="text-3xl font-bold text-[var(--color-ink)]">
//                         {tx.count || 0}
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-[11px] uppercase tracking-wider mb-1 text-[var(--color-muted)]">
//                         Amount
//                       </p>
//                       <p className="text-2xl font-bold text-[#00f2fe]">
//                         ${formatCompactNumber(tx.amount || 0)}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* ── Top Transactions Table ── */}
//         <div className="rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <Activity className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Top Transactions
//             </h3>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-[var(--color-abyss)] border-b border-[var(--color-navy-light)]">
//                   {["Type", "Username", "Amount", "Status"].map((h) => (
//                     <th
//                       key={h}
//                       className="text-left py-3 px-5 text-[11px] font-semibold uppercase tracking-widest text-[var(--color-muted)]"
//                     >
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-[var(--color-navy-light)]">
//                 {data.transactionStats?.topTransactions?.slice(0, 5).map((tx, i) => (
//                   <tr
//                     key={i}
//                     className="hover:bg-purple-500/15/50 transition-all"
//                   >
//                     <td className="py-3.5 px-5">
//                       <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium capitalize bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30">
//                         {tx.type || "N/A"}
//                       </span>
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <div className="flex items-center gap-2.5">
//                         <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-purple-500/15 text-[#00f2fe]">
//                           {tx.username?.substring(0, 1).toUpperCase() || "U"}
//                         </div>
//                         <span className="text-sm font-medium text-[var(--color-ink)]">
//                           {tx.username || "Unknown"}
//                         </span>
//                       </div>
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <span className="font-bold text-base text-[#00f2fe]">
//                         ${formatCompactNumber(tx.amount || 0)}
//                       </span>
//                     </td>
//                     <td className="py-3.5 px-5">
//                       <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium capitalize bg-[var(--color-success-bg)] text-[var(--color-success-text)]">
//                         <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
//                         {depositStatusLabel(tx.status)}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           <div className="px-5 py-3 border-t border-[var(--color-navy-light)]">
//             <button className="flex items-center gap-1.5 text-sm font-medium transition-all hover:gap-2.5 text-[var(--color-primary)] hover:text-[#00f2fe]">
//               View All Transactions <ChevronRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//         {/* ── Recent Users ── */}
//         <div className="rounded-2xl overflow-hidden bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm">
//           <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-[var(--color-navy-light)]">
//             <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
//               <UserPlus className="w-4 h-4" />
//             </div>
//             <h3 className="font-semibold text-sm tracking-wide text-[var(--color-ink)]">
//               Recent Registrations
//             </h3>
//           </div>
//           <div className="divide-y divide-[var(--color-navy-light)]">
//             {data.recentActivity?.slice(0, 5).map((activity, i) => (
//               <div
//                 key={i}
//                 className="flex items-center gap-4 px-5 py-3.5 transition-all cursor-pointer hover:bg-purple-500/15/50"
//               >
//                 <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/20">
//                   {activity.username?.substring(0, 2).toUpperCase() || "U"}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <p className="text-sm font-semibold truncate text-[var(--color-ink)]">
//                     {activity.username || "Unknown"}
//                   </p>
//                   <p className="text-xs truncate text-[var(--color-muted)]">
//                     {activity.email || "N/A"}
//                   </p>
//                 </div>
//                 <p className="text-xs flex-shrink-0 text-[var(--color-muted)]">
//                   {formatDate(activity.created_at)}
//                 </p>
//               </div>
//             ))}
//           </div>
//           <div className="px-5 py-3 border-t border-[var(--color-navy-light)]">
//             <button className="flex items-center gap-1.5 text-sm font-medium transition-all hover:gap-2.5 text-[var(--color-primary)] hover:text-[#00f2fe]">
//               View All Users <ChevronRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Dashboard;



import React, { useState, useEffect } from "react";
import {
  Users,
  TrendingUp,
  Activity,
  CreditCard,
  PieChart,
  ArrowUpRight,
  RefreshCw,
  Calendar,
  Clock,
  AlertCircle,
  Shield,
  UserPlus,
  Wallet,
  BarChart3,
  ChevronRight,
  LayoutDashboard,
  Gift,
  ArrowDownUp,
  Briefcase,
  Coins,
} from "lucide-react";
import api from "../../api/axiosInstance";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get("/admin/dashboard");
        if (response.data && response.data.success) {
          setData(response.data.data);
        } else {
          throw new Error(
            response.data?.message || "No data received from API",
          );
        }
      } catch (err) {
        console.error("Fetch Error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [refreshKey]);

  const handleRefresh = () => setRefreshKey((prev) => prev + 1);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatCompactNumber = (num) => {
    return num != null ? Number(num).toFixed(2) : "0.00";
  };

  // Token quantity (MW) — thoda zyada precision, thousands separator ke saath
  const formatTokens = (num) => {
    return Number(num || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // USD with thousands separator: 1142829.51 -> 1,142,829.51
  const formatUSD = (num) => {
    return Number(num || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // staking_freeze_transactions ka numeric status -> readable label
  const depositStatusLabel = (status) => {
    const map = { 0: "pending", 1: "in progress", 2: "settled" };
    return map[status] ?? status ?? "N/A";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-abyss)] text-[var(--color-ink)]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--color-primary)] animate-spin" />
            <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-[var(--color-accent)] animate-spin [animation-direction:reverse]" />
          </div>
          <p className="text-sm font-medium tracking-widest uppercase text-[var(--color-muted)]">
            Loading Dashboard
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--color-abyss)]">
        <div className="max-w-md w-full rounded-2xl p-8 text-center bg-[var(--color-navy)] border border-[var(--color-error-text)]/30 shadow-xl">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-[var(--color-error)]" />
          <p className="text-[var(--color-ink)] font-bold text-xl mb-2">
            Connection Error
          </p>
          <p className="text-sm mb-6 text-[var(--color-muted)]">{error}</p>
          <button
            onClick={handleRefresh}
            className="px-6 py-2.5 rounded-xl text-sm font-semibold text-[var(--color-error-text)] bg-[var(--color-error-bg)] hover:bg-[var(--color-error-bg)]/80 transition-all border border-[var(--color-error-text)]/30"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-abyss)] text-[var(--color-muted)]">
        <p>No data available</p>
      </div>
    );
  }

  const fin = data.financialStats || {};

  // tokens: sirf un cards me jinke paas token amount hai (ROI Distributed me nahi)
  const mainStats = [
    {
      title: "Total Users",
      value: formatCompactNumber(data.userStats?.totalUsers || 0),
      subtitle: `${data.userStats?.activeUsers || 0} active`,
      icon: Users,
    },
    {
      title: "Total Deposits",
      value: `$${formatCompactNumber(fin.totalDeposits?.total || 0)}`,
      tokens: fin.totalDeposits?.total_tokens,
      subtitle: `${fin.totalDeposits?.count || 0} transactions`,
      icon: CreditCard,
    },
    {
      title: "Total Withdrawals",
      value: `$${formatCompactNumber(fin.totalWithdrawals?.total || 0)}`,
      tokens: fin.totalWithdrawals?.total_tokens,
      subtitle: `${fin.totalWithdrawals?.count || 0} transactions`,
      icon: ArrowUpRight,
    },
    // {
    //   title: "ROI Distributed",
    //   value: `$${formatCompactNumber(fin.totalROIDistributed?.total || 0)}`,
    //   subtitle: `${fin.totalROIDistributed?.count || 0} distributions`,
    //   icon: TrendingUp,
    // },
  ];

  // Quick Insights: har item ka apna rang (full class strings, Tailwind ke liye)
  const totalUsersCount = Number(data.userStats?.totalUsers || 0);
  const activeUsersCount = Number(data.userStats?.activeUsers || 0);
  const activeInvestorsCount =
    data.planStats?.reduce((sum, p) => sum + (p.users || 0), 0) || 0;
  const activePct =
    totalUsersCount > 0
      ? ((activeUsersCount / totalUsersCount) * 100).toFixed(0)
      : 0;

  const quickStats = [
    {
      title: "Total Users",
      value: totalUsersCount,
      hint: "All registered",
      icon: Users,
      icon_cls: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
      row_cls: "border-emerald-500/25 hover:border-emerald-400/50 hover:bg-emerald-500/[0.06]",
    },
    {
      title: "Active Users",
      value: activeUsersCount,
      hint: `${activePct}% of total`,
      icon: Activity,
      icon_cls: "bg-cyan-500/15 text-[#00f2fe] border border-cyan-500/30",
      row_cls: "border-cyan-500/25 hover:border-[#00f2fe]/50 hover:bg-cyan-500/[0.06]",
    },
    {
      title: "Active Investors",
      value: activeInvestorsCount,
      hint: "On a plan",
      icon: Briefcase,
      icon_cls: "bg-purple-500/15 text-purple-300 border border-purple-500/30",
      row_cls: "border-purple-500/25 hover:border-purple-400/50 hover:bg-purple-500/[0.06]",
    },
    {
      title: "New Today",
      value: data.userStats?.newUsersToday || 0,
      hint: "Registrations",
      icon: UserPlus,
      icon_cls: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
      row_cls: "border-amber-500/25 hover:border-amber-400/50 hover:bg-amber-500/[0.06]",
    },
    {
      title: "This Month",
      value: data.userStats?.newUsersThisMonth || 0,
      hint: "Registrations",
      icon: Calendar,
      icon_cls: "bg-indigo-500/15 text-indigo-300 border border-indigo-500/30",
      row_cls: "border-indigo-500/25 hover:border-indigo-400/50 hover:bg-indigo-500/[0.06]",
    },
    {
      title: "Blocked Users",
      value: data.userStats?.blockedUsers || 0,
      hint: "Restricted accounts",
      icon: Shield,
      icon_cls: "bg-rose-500/15 text-rose-400 border border-rose-500/30",
      row_cls: "border-rose-500/25 hover:border-rose-400/50 hover:bg-rose-500/[0.06]",
    },
  ];

  // Har card ka apna color theme (accent). Classes full strings me hain
  // taaki Tailwind unhe build me include kare.
  const ACCENTS = {
    emerald: {
      border: "border-emerald-500/30",
      bg: "from-[#0c041e] to-emerald-950/30",
      blob: "bg-emerald-400",
      icon: "bg-emerald-500/15 text-emerald-400",
      pill: "bg-emerald-500/15 text-emerald-300",
      chip: "border-emerald-500/30 text-emerald-300",
    },
    amber: {
      border: "border-amber-500/30",
      bg: "from-[#0c041e] to-amber-950/30",
      blob: "bg-amber-400",
      icon: "bg-amber-500/15 text-amber-400",
      pill: "bg-amber-500/15 text-amber-300",
      chip: "border-amber-500/30 text-amber-300",
    },
    sky: {
      border: "border-cyan-500/30",
      bg: "from-[#0c041e] to-cyan-950/30",
      blob: "bg-[#00f2fe]",
      icon: "bg-cyan-500/15 text-[#00f2fe]",
      pill: "bg-cyan-500/15 text-[#00f2fe]",
      chip: "border-cyan-500/30 text-[#00f2fe]",
    },
    rose: {
      border: "border-rose-500/30",
      bg: "from-[#0c041e] to-rose-950/30",
      blob: "bg-rose-400",
      icon: "bg-rose-500/15 text-rose-400",
      pill: "bg-rose-500/15 text-rose-300",
      chip: "border-rose-500/30 text-rose-300",
    },
    violet: {
      border: "border-purple-500/30",
      bg: "from-[#0c041e] to-purple-950/40",
      blob: "bg-purple-400",
      icon: "bg-purple-500/15 text-purple-300",
      pill: "bg-purple-500/15 text-purple-300",
      chip: "border-purple-500/30 text-purple-300",
    },
    teal: {
      border: "border-teal-500/30",
      bg: "from-[#0c041e] to-teal-950/30",
      blob: "bg-teal-400",
      icon: "bg-teal-500/15 text-teal-400",
      pill: "bg-teal-500/15 text-teal-300",
      chip: "border-teal-500/30 text-teal-300",
    },
  };

  const financialCards = [
    {
      label: "Total Deposits",
      value: fin.totalDeposits?.total || 0,
      tokens: fin.totalDeposits?.total_tokens,
      count: fin.totalDeposits?.count || 0,
      icon: CreditCard,
      accent: ACCENTS.emerald,
    },
    {
      label: "Pending Deposits",
      value: fin.pendingDeposits?.total || 0,
      tokens: fin.pendingDeposits?.total_tokens,
      count: fin.pendingDeposits?.count || 0,
      icon: Clock,
      accent: ACCENTS.amber,
    },
    {
      label: "Total Withdrawals",
      value: fin.totalWithdrawals?.total || 0,
      tokens: fin.totalWithdrawals?.total_tokens,
      fee: fin.totalWithdrawals?.fee_usd,
      net: fin.totalWithdrawals?.net_usd,
      count: fin.totalWithdrawals?.count || 0,
      icon: ArrowDownUp,
      accent: ACCENTS.sky,
    },
    {
      label: "Pending Withdrawals",
      value: fin.pendingWithdrawals?.total || 0,
      tokens: fin.pendingWithdrawals?.total_tokens,
      fee: fin.pendingWithdrawals?.fee_usd,
      net: fin.pendingWithdrawals?.net_usd,
      count: fin.pendingWithdrawals?.count || 0,
      icon: Clock,
      accent: ACCENTS.rose,
    },
    // {
    //   label: "ROI Distributed",
    //   value: fin.totalROIDistributed?.total || 0,
    //   count: fin.totalROIDistributed?.count || 0,
    //   icon: Gift,
    //   accent: ACCENTS.violet,
    // },
    // {
    //   // 6th card: grid ko poora karta hai (3 x 2) aur profit dikhata hai
    //   label: "Net Profit",
    //   value: fin.profitLoss?.profit || 0,
    //   pill: `${fin.profitLoss?.profitMargin || 0}% margin`,
    //   note: "Deposits − Withdrawals − ROI",
    //   count: 0,
    //   icon: TrendingUp,
    //   accent: ACCENTS.teal,
    // },
  ];

  // Plan cards ke liye rang (plans ke hisaab se ghoomte rehte hain)
  const PLAN_ACCENTS = [
    ACCENTS.violet,
    ACCENTS.emerald,
    ACCENTS.amber,
    ACCENTS.rose,
    ACCENTS.teal,
    ACCENTS.sky,
  ];

  // ✅ FIX: planStats se activeInvestors (755), investmentStats se business volume
  const totalBusiness = data.investmentStats?.total || 0;
  const totalBusinessCount = data.planStats?.reduce((sum, p) => sum + (p.users || 0), 0) || 0;

  // Plan Distribution fallback: agar backend se plan ka amount / count na aaye
  // aur sirf 1 plan ho, to Total Business (investments table) ka number use hoga.
  const singlePlan = (data.planStats?.length || 0) === 1;
  const fallbackInvested = singlePlan ? Number(totalBusiness || 0) : 0;
  const fallbackCount = singlePlan ? Number(data.investmentStats?.count || 0) : 0;

  return (
    <div className="min-h-screen bg-[#070312] text-[var(--color-ink)] relative overflow-x-hidden">
      {/* Ambient NextGen Mesh Glows + Subtle Grid */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.04] -z-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="pointer-events-none fixed -top-44 -left-32 w-[520px] h-[520px] rounded-full bg-purple-600/20 blur-[160px] -z-10" />
      <div className="pointer-events-none fixed top-1/3 -right-32 w-[460px] h-[460px] rounded-full bg-fuchsia-600/15 blur-[160px] -z-10" />
      <div className="pointer-events-none fixed -bottom-40 left-1/3 w-[420px] h-[420px] rounded-full bg-[#eaff00]/8 blur-[170px] -z-10" />

      <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 space-y-7 relative z-10">

        {/* ── 1. NEXTGEN COMMAND HEADER ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 px-5 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-4">
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#7e22ce]/30 via-fuchsia-500/20 to-[#eaff00]/20 border border-purple-400/35 text-[#eaff00] shadow-[0_0_24px_rgba(168,85,247,0.3)]">
                <LayoutDashboard className="w-5 h-5" />
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#eaff00] shadow-[0_0_8px_#eaff00]" />
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white m-0">
                Admin{" "}
                <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-[#eaff00] bg-clip-text text-transparent">
                  Dashboard
                </span>
              </h1>
              <p className="text-xs tracking-wider uppercase mt-0.5 text-zinc-400 m-0">
                Real-time platform overview
              </p>
            </div>
          </div>
          <button
            onClick={handleRefresh}
            className="group flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 bg-gradient-to-r from-[#7e22ce] via-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-[#eaff00] hover:text-slate-950 text-white border border-white/15 shadow-[0_8px_24px_rgba(168,85,247,0.35)] cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-700" />
            Refresh
          </button>
        </div>

        {/* ── 2. HERO COCKPIT: PLATFORM BUSINESS CORE (5) + MAIN & QUICK STATS (7) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">

          {/* LEFT (5 Cols): Platform Total Business */}
          <div className="xl:col-span-5 relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#190a36]/90 via-[#0e0621]/95 to-[#080314]/95 backdrop-blur-xl border border-purple-400/25 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] flex flex-col justify-between gap-5">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#7e22ce] via-fuchsia-500 to-[#eaff00]" />
            <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-fuchsia-500/15 blur-3xl" />

            <div className="flex-1 flex flex-col justify-between gap-5 relative">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0 rounded-2xl bg-gradient-to-tr from-[#7e22ce]/35 to-fuchsia-500/20 border border-purple-400/35 text-[#eaff00] shadow-[0_0_20px_rgba(168,85,247,0.28)]">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-widest font-semibold text-purple-300/80 m-0">
                      Platform
                    </p>
                    <h2 className="text-xl font-extrabold text-white tracking-tight m-0">
                      Total Business
                    </h2>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eaff00]/10 border border-[#eaff00]/30 text-[11px] font-semibold text-[#eaff00] uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-pulse" />
                  Live
                </span>
              </div>

              {/* Hero Volume Display */}
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 flex items-center justify-between gap-4 shadow-inner">
                <div className="space-y-1 min-w-0">
                  <p className="text-[11px] uppercase tracking-wider font-medium text-zinc-400 m-0">
                    Business Volume
                  </p>
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight bg-gradient-to-r from-white via-purple-100 to-[#eaff00] bg-clip-text text-transparent break-all m-0">
                    ${formatCompactNumber(totalBusiness)}
                  </p>
                </div>
                <div className="flex items-end gap-1.5 h-12 shrink-0 opacity-90">
                  {[40, 75, 55, 95, 65, 85, 50].map((h, idx) => (
                    <span
                      key={idx}
                      className="w-1.5 rounded-full bg-gradient-to-t from-purple-600 via-fuchsia-400 to-[#eaff00] animate-pulse"
                      style={{ height: `${h}%`, animationDelay: `${idx * 140}ms` }}
                    />
                  ))}
                </div>
              </div>

              {/* Investors & Avg Per User */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 hover:border-purple-400/40 transition-all flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-400 mb-1 m-0">
                      Active Investors
                    </p>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold text-white">
                        {Number(totalBusinessCount).toLocaleString()}
                      </span>
                      <span className="text-xs text-zinc-400">users</span>
                    </div>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-400" />
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 hover:border-[#eaff00]/40 transition-all flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-400 mb-1 m-0">
                      Avg. Per User
                    </p>
                    <span className="text-2xl font-extrabold text-[#eaff00] break-all">
                      ${totalBusinessCount > 0
                        ? formatCompactNumber(totalBusiness / totalBusinessCount)
                        : "0.00"}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-fuchsia-500 to-[#eaff00]" />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden p-[1px] border border-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-[#eaff00] transition-all duration-1000"
                  style={{ width: totalBusiness > 0 ? "100%" : "0%" }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs">
                <p className="text-zinc-400 m-0">All active plan investments</p>
                <span className="font-semibold text-[#eaff00]">Live</span>
              </div>
            </div>
          </div>

          {/* RIGHT (7 Cols): Main Stats (3-Col) + Quick Insights (3x2 Matrix) */}
          <div className="xl:col-span-7 flex flex-col justify-between gap-5">

            {/* Main Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {mainStats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={i}
                    className="group relative rounded-2xl p-5 overflow-hidden bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.4)] hover:-translate-y-1 hover:border-purple-400/45 transition-all duration-300"
                  >
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-purple-500 via-fuchsia-500 to-[#eaff00] opacity-70 group-hover:opacity-100 transition-opacity" />
                    <div className="flex items-start justify-between mb-3.5">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-purple-500/20 to-fuchsia-500/15 border border-purple-400/30 text-purple-300 group-hover:text-[#eaff00] transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        +12%
                      </div>
                    </div>
                    <p className="text-[11px] uppercase tracking-wider mb-1 text-zinc-400 m-0">
                      {stat.title}
                    </p>
                    <p className="text-2xl lg:text-3xl font-extrabold tracking-tight mb-1 text-white m-0">
                      {stat.value}
                    </p>
                    {stat.tokens !== undefined && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full mb-1.5 bg-purple-500/15 border border-purple-400/30 text-[#eaff00]">
                        <Coins className="w-3.5 h-3.5" />
                        <span className="text-[11px] font-semibold">
                          {formatTokens(stat.tokens)} MW
                        </span>
                      </div>
                    )}
                    <p className="text-xs text-zinc-400 m-0">
                      {stat.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Quick Insights 3x2 Matrix */}
            <div className="rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.45)] overflow-hidden flex-1 flex flex-col justify-between">
              <div className="flex items-center gap-3 px-5 py-3.5 border-b border-white/10 bg-white/[0.02]">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-purple-300 border border-purple-400/30">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-sm tracking-wide text-white m-0">
                  Quick Insights
                </h3>
              </div>
              <div className="p-4 grid grid-cols-2 sm:grid-cols-3 gap-3 flex-1">
                {quickStats.map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={i}
                      className={`group rounded-2xl border bg-white/[0.025] p-3.5 flex items-center gap-3 transition-all duration-300 cursor-pointer hover:-translate-y-0.5 hover:bg-white/[0.05] ${stat.row_cls}`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${stat.icon_cls}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xl font-extrabold tracking-tight leading-none mb-1 text-white m-0">
                          {Number(stat.value).toLocaleString()}
                        </p>
                        <p className="text-xs font-semibold truncate text-zinc-200 m-0">
                          {stat.title}
                        </p>
                        <p className="text-[11px] truncate text-zinc-400 m-0">
                          {stat.hint}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ── 3. FINANCIAL OVERVIEW + PLAN DISTRIBUTION (FULL-WIDTH STACKED, ZERO EMPTY SPACE) ── */}
        <div className="space-y-6">

          {/* Financial Overview (Full-Width 4-Column Row) */}
          <div className="rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_16px_45px_rgba(0,0,0,0.45)] overflow-hidden flex flex-col">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-white/[0.02]">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-purple-300 border border-purple-400/30">
                <Wallet className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm tracking-wide text-white m-0">
                Financial Overview
              </h3>
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {financialCards.map((card, i) => {
                const Icon = card.icon;
                const a = card.accent;
                return (
                  <div
                    key={i}
                    className={`group relative overflow-hidden rounded-2xl p-4 sm:p-5 border bg-gradient-to-br ${a.border} ${a.bg} shadow-sm hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between gap-3`}
                  >
                    <div
                      className={`absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-20 blur-xl group-hover:opacity-40 transition-opacity ${a.blob}`}
                    />
                    <div>
                      <div className="relative flex items-center justify-between mb-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${a.icon}`}>
                          <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        </div>
                        <span className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full ${a.pill}`}>
                          {card.pill ?? `${Number(card.count).toLocaleString()} txns`}
                        </span>
                      </div>

                      <p className="relative text-[11px] font-mono uppercase tracking-widest font-semibold mb-1 text-zinc-400 m-0">
                        {card.label}
                      </p>
                      <div className="relative flex flex-wrap items-baseline gap-x-1.5 gap-y-0">
                        <span className="text-2xl font-black font-mono tracking-tight text-white whitespace-nowrap">
                          ${formatUSD(card.value)}
                        </span>
                        <span className="text-[11px] font-mono font-semibold text-zinc-400">
                          USD
                        </span>
                      </div>
                    </div>

                    {/* Animated Wave Bars + Token/Fee Details */}
                    <div className="space-y-2.5 relative">
                      <div className="flex items-end gap-1 h-4 opacity-50 group-hover:opacity-90 transition-opacity">
                        {[35, 70, 45, 90, 55, 80, 60, 100, 50, 75].map((h, idx) => (
                          <span
                            key={idx}
                            className={`flex-1 rounded-full animate-pulse ${a.blob}`}
                            style={{ height: `${h}%`, animationDelay: `${idx * 110}ms` }}
                          />
                        ))}
                      </div>

                      {card.tokens !== undefined && (
                        <div
                          className={`relative flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl px-3 py-2 bg-[#05010d]/85 border ${a.chip}`}
                        >
                          <div className="flex items-center gap-1.5 whitespace-nowrap">
                            <Coins className="w-4 h-4 flex-shrink-0" />
                            <span className="text-[11px] font-semibold uppercase tracking-wider">
                              MW Tokens
                            </span>
                          </div>
                          <span className="ml-auto text-sm font-bold font-mono whitespace-nowrap text-right">
                            {formatTokens(card.tokens)}
                          </span>
                        </div>
                      )}

                      {card.note && (
                        <p className="relative text-[11px] font-medium text-zinc-400 m-0">
                          {card.note}
                        </p>
                      )}

                      {card.fee !== undefined && (
                        <div className="relative grid grid-cols-2 gap-2 text-[11px]">
                          <div className="rounded-lg px-2.5 py-1.5 bg-[#05010d]/85 border border-purple-500/20">
                            <p className="text-zinc-400 m-0">Admin Fee</p>
                            <p className="font-semibold font-mono text-white m-0">
                              ${formatUSD(card.fee)}
                            </p>
                          </div>
                          <div className="rounded-lg px-2.5 py-1.5 bg-[#05010d]/85 border border-purple-500/20">
                            <p className="text-zinc-400 m-0">Net Payout</p>
                            <p className="font-semibold font-mono text-white m-0">
                              ${formatUSD(card.net)}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Plan Distribution (Full-Width Auto-Fit Grid) */}
          <div className="rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_16px_45px_rgba(0,0,0,0.45)] overflow-hidden flex flex-col">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-white/[0.02]">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-purple-300 border border-purple-400/30">
                <PieChart className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm tracking-wide text-white m-0">
                Plan Distribution
              </h3>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-4">
              {data.planStats?.map((plan, i) => {
                const a = PLAN_ACCENTS[i % PLAN_ACCENTS.length];
                const users = Number(plan.users || 0);
                const apiInvested = Number(plan.total_invested || 0);
                const invested = apiInvested > 0 ? apiInvested : fallbackInvested;
                const apiCount = Number(plan.investment_count || 0);
                const investmentCount = apiCount > 0 ? apiCount : fallbackCount;
                const pct = data.userStats?.totalUsers
                  ? ((users / data.userStats.totalUsers) * 100).toFixed(0)
                  : 0;
                const avg = users > 0 ? invested / users : 0;
                return (
                  <div
                    key={plan.id ?? i}
                    className={`group relative overflow-hidden rounded-2xl p-5 sm:p-6 border border-white/10 bg-gradient-to-br from-[#1a0b38]/90 via-[#0e0621]/95 to-[#070312]/95 shadow-[0_12px_35px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:border-purple-400/45 transition-all duration-300`}
                  >
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#7e22ce] via-fuchsia-500 to-[#eaff00] opacity-80" />
                    <div
                      className={`absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-20 blur-3xl group-hover:opacity-35 transition-opacity ${a.blob}`}
                    />
                    <div className="relative flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-purple-500/25 to-fuchsia-500/20 border border-purple-400/35 text-[#eaff00] shadow-[0_0_18px_rgba(168,85,247,0.25)]">
                          <PieChart className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-widest font-semibold text-purple-300/80 m-0">
                            Plan
                          </p>
                          <p className="text-lg font-extrabold truncate text-white m-0">
                            {plan.name || "Unknown"}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap bg-[#eaff00]/10 text-[#eaff00] border border-[#eaff00]/30">
                        {pct}% of users
                      </span>
                    </div>

                    <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-4">
                      <div className="rounded-2xl px-4 py-3 bg-white/[0.03] border border-white/10 hover:border-purple-400/35 transition-colors">
                        <p className="text-[10px] uppercase tracking-wider mb-1 text-zinc-400 m-0">
                          Users with this plan
                        </p>
                        <p className="text-2xl font-extrabold tracking-tight whitespace-nowrap text-white m-0">
                          {users.toLocaleString()}
                        </p>
                        <p className="mt-0.5 text-[11px] text-zinc-400 m-0">
                          of {totalUsersCount.toLocaleString()} total users
                        </p>
                      </div>
                      <div className="rounded-2xl px-4 py-3 bg-white/[0.03] border border-white/10 hover:border-fuchsia-400/35 transition-colors">
                        <p className="text-[10px] uppercase tracking-wider mb-1 text-zinc-400 m-0">
                          Total Invested ({users.toLocaleString()} users)
                        </p>
                        <p className="text-2xl font-extrabold tracking-tight whitespace-nowrap bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent m-0">
                          ${formatUSD(invested)}
                        </p>
                      </div>
                      <div className="rounded-2xl px-4 py-3 bg-white/[0.03] border border-white/10 hover:border-[#eaff00]/35 transition-colors">
                        <p className="text-[10px] uppercase tracking-wider mb-1 text-zinc-400 m-0">
                          Avg. Per User
                        </p>
                        <p className="text-2xl font-extrabold tracking-tight whitespace-nowrap text-[#eaff00] m-0">
                          ${formatUSD(avg)}
                        </p>
                      </div>
                    </div>

                    <div className="relative flex items-center justify-between gap-4">
                      <div className="flex-1 h-2 rounded-full bg-white/10 border border-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-[#eaff00] transition-all duration-1000"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="text-xs font-medium text-zinc-300 whitespace-nowrap m-0">
                        {investmentCount.toLocaleString()} investments
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── 4. LIVE ACTIVITY & TRANSACTIONS (FULL-WIDTH STACKED, ZERO EMPTY SPACE) ── */}
        <div className="space-y-6">

          {/* Today's Activity (Full-Width 3-Column Row) */}
          <div className="rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_16px_45px_rgba(0,0,0,0.45)] overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-white/[0.02]">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-purple-300 border border-purple-400/30">
                <Activity className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm tracking-wide text-white m-0">
                Today's Activity
              </h3>
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {data.transactionStats?.todayTransactions?.map((tx, i) => {
                const activityStyles = [
                  {
                    border: "hover:border-emerald-400/45",
                    glow: "bg-emerald-500/15",
                    pill: "bg-emerald-500/15 border-emerald-400/30 text-emerald-300",
                    dot: "bg-emerald-400",
                    bar: "from-emerald-500 to-teal-300",
                  },
                  {
                    border: "hover:border-fuchsia-400/45",
                    glow: "bg-fuchsia-500/15",
                    pill: "bg-fuchsia-500/15 border-fuchsia-400/30 text-fuchsia-300",
                    dot: "bg-fuchsia-400",
                    bar: "from-fuchsia-500 to-rose-400",
                  },
                  {
                    border: "hover:border-[#eaff00]/45",
                    glow: "bg-[#eaff00]/10",
                    pill: "bg-purple-500/15 border-purple-400/30 text-[#eaff00]",
                    dot: "bg-[#eaff00]",
                    bar: "from-purple-500 to-[#eaff00]",
                  },
                ];
                const st = activityStyles[i % activityStyles.length];
                return (
                  <div
                    key={i}
                    className={`group relative overflow-hidden rounded-2xl p-5 cursor-pointer bg-gradient-to-br from-white/[0.04] to-white/[0.015] border border-white/10 ${st.border} hover:-translate-y-0.5 transition-all duration-300`}
                  >
                    <div className={`pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition-opacity ${st.glow}`} />
                    <div className="relative flex items-center justify-between mb-4">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${st.pill}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                        <span className="text-[11px] font-bold uppercase tracking-wider">
                          {tx.type || "N/A"}
                        </span>
                      </div>
                      <TrendingUp className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                    </div>
                    <div className="relative flex items-end justify-between mb-3">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider mb-1 text-zinc-400 m-0">
                          Count
                        </p>
                        <p className="text-3xl font-extrabold text-white leading-none m-0">
                          {tx.count || 0}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] uppercase tracking-wider mb-1 text-zinc-400 m-0">
                          Amount
                        </p>
                        <p className="text-2xl font-extrabold text-[#eaff00] leading-none m-0">
                          ${formatCompactNumber(tx.amount || 0)}
                        </p>
                      </div>
                    </div>
                    <div className="relative w-full h-1 rounded-full bg-white/5 overflow-hidden">
                      <div className={`h-full w-2/3 rounded-full bg-gradient-to-r ${st.bar}`} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Transactions Table */}
          <div className="rounded-3xl overflow-hidden bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_16px_45px_rgba(0,0,0,0.45)]">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-white/[0.02]">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-purple-300 border border-purple-400/30">
                <Activity className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm tracking-wide text-white m-0">
                Top Transactions
              </h3>
            </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-white/[0.03] border-b border-white/10">
                      {["Type", "Username", "Amount", "Status"].map((h) => (
                        <th
                          key={h}
                          className="text-left py-3.5 px-5 text-[11px] font-semibold uppercase tracking-widest text-zinc-400"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {data.transactionStats?.topTransactions?.length > 0 ? (
                      data.transactionStats.topTransactions.slice(0, 5).map((tx, i) => (
                        <tr
                          key={i}
                          className="hover:bg-white/[0.04] transition-all"
                        >
                          <td className="py-3.5 px-5">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold capitalize bg-purple-500/15 text-purple-200 border border-purple-400/30">
                              {tx.type || "N/A"}
                            </span>
                          </td>
                          <td className="py-3.5 px-5">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 bg-gradient-to-br from-purple-500/30 to-fuchsia-500/25 text-white border border-purple-400/40">
                                {tx.username?.substring(0, 1).toUpperCase() || "U"}
                              </div>
                              <span className="text-sm font-semibold text-white">
                                {tx.username || "Unknown"}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-5">
                            <span className="font-extrabold text-base text-[#eaff00]">
                              ${formatCompactNumber(tx.amount || 0)}
                            </span>
                          </td>
                          <td className="py-3.5 px-5">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold capitalize bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              {depositStatusLabel(tx.status)}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="py-8 px-5 text-center">
                          <div className="inline-flex flex-col items-center gap-2">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/[0.04] border border-white/10 text-zinc-400">
                              <Activity className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-medium text-zinc-400">
                              No transactions recorded yet
                            </span>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="px-5 py-3.5 border-t border-white/10 bg-white/[0.015] flex justify-end">
                <button className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold transition-all bg-purple-500/15 text-purple-200 border border-purple-400/30 hover:bg-[#eaff00] hover:text-slate-950 hover:border-[#eaff00] cursor-pointer">
                  View All Transactions <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          {/* Recent Registrations (Modern Bento User Grid) */}
          <div className="rounded-3xl overflow-hidden bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_16px_45px_rgba(0,0,0,0.45)] flex flex-col">
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/10 bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-purple-300 border border-purple-400/30">
                  <UserPlus className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-sm tracking-wide text-white m-0">
                  Recent Registrations
                </h3>
              </div>
              <span className="w-2 h-2 rounded-full bg-[#eaff00] animate-ping" />
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {data.recentActivity?.slice(0, 5).map((activity, i) => (
                <div
                  key={i}
                  className="group flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.025] border border-white/10 hover:border-purple-400/45 hover:bg-white/[0.05] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  <div className="relative w-11 h-11 rounded-2xl flex items-center justify-center text-xs font-extrabold flex-shrink-0 bg-gradient-to-br from-[#7e22ce]/40 via-fuchsia-500/30 to-[#eaff00]/20 text-white border border-purple-400/40 shadow-[0_0_14px_rgba(168,85,247,0.25)]">
                    {activity.username?.substring(0, 2).toUpperCase() || "U"}
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0e0621]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate text-white m-0">
                      {activity.username || "Unknown"}
                    </p>
                    <p className="text-xs truncate text-zinc-400 m-0">
                      {activity.email || "N/A"}
                    </p>
                    <p className="text-[10px] font-medium text-purple-300/80 mt-1 m-0">
                      {formatDate(activity.created_at)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-5 py-3.5 border-t border-white/10 bg-white/[0.015] flex justify-end">
              <button className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold transition-all bg-purple-500/15 text-purple-200 border border-purple-400/30 hover:bg-[#eaff00] hover:text-slate-950 hover:border-[#eaff00] cursor-pointer">
                View All Users <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

                                                export default Dashboard;
