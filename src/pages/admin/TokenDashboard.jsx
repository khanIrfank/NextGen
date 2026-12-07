
// import React, { useState, useEffect } from 'react';
// import { TrendingUp, TrendingDown, Users, DollarSign, Lock, Activity } from 'lucide-react';

// export default function TokenDashboard() {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     fetchData();
//   }, []);

// const fetchData = async () => {
//   try {
//     setLoading(true);

//     const token = localStorage.getItem('adminToken'); // ✅ 'token' nahi, 'adminToken'

//     const response = await fetch(`${ROOT_API}/api/v1/admin/dashboard`, {
//       headers: {
//         'Authorization': `Bearer ${token}`,
//         'Content-Type': 'application/json',
//       }
//     });

//     if (response.status === 401) {
//       throw new Error('Unauthorized - Please login again');
//     }

//     const result = await response.json();

//     if (result.success) setData(result.data);
//     else throw new Error('Failed to fetch data');

//   } catch (err) {
//     setError(err.message);
//   } finally {
//     setLoading(false);
//   }
// };

//   if (loading) {
//     return (
//       <div className=" bg-[var(--color-abyss)] flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-[var(--color-ink)] text-lg">Loading dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-[var(--color-abyss)] flex items-center justify-center">
//         <div className="bg-[var(--color-error)] border border-[var(--color-error)] rounded-lg p-6 max-w-md">
//           <p className="text-[var(--color-error)] text-center">{error}</p>
//           <button 
//             onClick={fetchData}
//             className="mt-4 w-full bg-[var(--color-error)] hover:bg-[var(--color-error-text)] text-[var(--color-ink)] py-2 rounded-lg"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const { overallStats, tokenStats, recentTransactions, stakingPerformance } = data;

//   const StatCard = ({ icon: Icon, label, value, trend,bgColor }) => (
//     <div className={`${bgColor} border border-[var(--color-ink)] rounded-xl p-6 hover:border-[var(--color-primary)] transition-all`}>
//       <div className="flex justify-between mb-3 items-center">
//         <Icon className="w-8 h-8 text-[var(--color-primary)]" />
//         {trend !== undefined && (
//           <span className={`text-sm flex items-center ${trend > 0 ? 'text-[var(--color-success)]' : 'text-[var(--color-error)]'}`}>
//             {trend > 0 ? <TrendingUp className="w-4 h-4 mr-1"/> : <TrendingDown className="w-4 h-4 mr-1"/>}
//             {trend}%
//           </span>
//         )}
//       </div>
//       <p className="text-[var(--color-muted)] text-xs">{label}</p>
//       <p className="text-[var(--color-ink)] text-2xl font-bold mt-1">{value}</p>
//     </div>
//   );

//   const TokenCard = ({ token }) => (
//     <div className="bg-[#0F0F0F] border border-[var(--color-primary)] rounded-xl p-6 hover:shadow-[0_0_20px_rgba(128,0,255,0.25)] transition-all">
//       <div className="flex justify-between mb-3">
//         <div>
//           <h3 className="text-[var(--color-ink)] font-bold">{token.token_name}</h3>
//           <p className="text-[var(--color-muted)] text-xs">{token.symbol}</p>
//         </div>
//         <div className={`px-3 py-1 rounded-full flex items-center text-xs font-semibold ${
//           parseFloat(token.price_change_percentage) > 0 
//             ? 'bg-[var(--color-success)] text-[var(--color-success)]'
//             : 'bg-[var(--color-error)] text-[var(--color-error)]'
//         }`}>
//           {token.price_change_percentage}%
//         </div>
//       </div>

//       <div className="grid grid-cols-2 gap-4 text-sm mb-3">
//         <div>
//           <p className="text-[var(--color-muted)] text-xs">Current Price</p>
//           <p className="text-[var(--color-ink)] font-semibold">${parseFloat(token.current_price).toFixed(2)}</p>
//         </div>
//         <div>
//           <p className="text-[var(--color-muted)] text-xs">Initial Price</p>
//           <p className="text-[var(--color-muted)]">${parseFloat(token.initial_price).toFixed(2)}</p>
//         </div>
//       </div>

//       <div className="text-sm border-t border-[var(--color-ink)] pt-3 space-y-2">
//         <div className="flex justify-between">
//           <span className="text-[var(--color-muted)]">Purchased</span>
//           <span className="text-[var(--color-ink)]">{parseFloat(token.total_purchased).toFixed(2)}</span>
//         </div>
//         <div className="flex justify-between">
//           <span className="text-[var(--color-muted)]">Staked</span>
//           <span className="text-[var(--color-primary)]">{parseFloat(token.total_staked).toFixed(2)}</span>
//         </div>
//         <div className="flex justify-between">
//           <span className="text-[var(--color-muted)]">Buyers</span>
//           <span className="text-[var(--color-ink)]">{token.unique_buyers}</span>
//         </div>
//       </div>
//     </div>
//   );

//   const TransactionRow = ({ tx }) => (
//     <div className="flex justify-between items-center py-4 px-4 text-sm hover:bg-[var(--color-ink)] transition-colors border-b border-[var(--color-ink)]">
//       <div>
//         <p className="text-[var(--color-ink)] font-medium">{tx.token_name} ({tx.symbol})</p>
//         <p className="text-[var(--color-muted)]">{tx.username}</p>
//       </div>
//       <div className="text-right">
//         <p className="text-[var(--color-ink)] font-semibold">${parseFloat(tx.usd_value).toLocaleString()}</p>
//         <p className="text-[var(--color-muted)]">{parseFloat(tx.amount).toFixed(2)} {tx.symbol}</p>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-[var(--color-abyss)] p-6">
//       <div className="max-w-7xl mx-auto">

//         {/* Header */}
//         <div className="mb-5">
//           <h1 className="text-2xl  font-bold text-[var(--color-ink)]">Token Dashboard</h1>
//           <p className="text-[var(--color-muted)] text-lg mt-1">Live Stats & Analytics</p>
//         </div>

//         {/* Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//           <StatCard bgColor="bg-blue-900/60" icon={Users} label="Total Users" value={overallStats?.total_users}/>
//           <StatCard bgColor="bg-green-900/60" icon={Activity} label="Active Tokens" value={overallStats?.active_tokens}/>
//           <StatCard bgColor="bg-pink-900/60" icon={DollarSign} label="Total Purchases" value={`$${parseFloat(overallStats?.total_purchases_usd).toLocaleString()}`}/>
//           <StatCard  bgColor="bg-amber-900/60" icon={Lock} label="Total Staked" value={`$${parseFloat(overallStats?.total_staked_usd).toLocaleString()}`}/>
//         </div>

//         {/* Token List */}
//         <h2 className="text-xl font-bold text-[var(--color-ink)] mb-3">Active Tokens</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
//           {tokenStats?.map(t => <TokenCard key={t.id} token={t}/> )}
//         </div>

//         {/* Recent Transactions */}
//         <h2 className="text-xl font-bold text-[var(--color-ink)] mb-3">Recent Transactions</h2>
//         <div className="bg-[#0F0F0F] border border-[var(--color-ink)] rounded-xl overflow-hidden">
//           {recentTransactions?.map(tx => <TransactionRow key={tx.id} tx={tx}/> )}
//         </div>

//       </div>
//     </div>
//   );
// }



import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Users, DollarSign, Lock, Activity, AlertCircle } from 'lucide-react';
import { ROOT_API } from "../../baseurl";

export default function TokenDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${ROOT_API}/api/v1/admin/dashboard`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      });
      const result = await response.json();
      if (result.success) setData(result.data);
      else throw new Error('Failed to fetch data');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="bg-[#06020e] flex items-center justify-center min-h-screen">
      <div className="text-center space-y-4">
        <div className="relative w-14 h-14 mx-auto">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#00f2fe]/50 animate-[spin_6s_linear_infinite]" />
          <div className="w-14 h-14 border-4 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin" />
        </div>
        <p className="text-slate-200 text-lg font-medium tracking-wide">Loading dashboard...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-[#06020e] flex items-center justify-center p-4">
      <div className="bg-[#0b041c] border border-rose-500/40 rounded-2xl p-6 max-w-md w-full shadow-[0_0_30px_rgba(244,63,94,0.15)]">
        <p className="text-rose-400 text-center font-medium">{error}</p>
        <button onClick={fetchData} className="mt-4 w-full bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 font-semibold py-2.5 rounded-xl transition-all">Retry</button>
      </div>
    </div>
  );

  // ✅ Sahi keys use karo
  const { userStats, financialStats, transactionStats, planStats, recentActivity } = data;

  const StatCard = ({ icon: Icon, label, value, iconBg = "bg-purple-500/15", iconColor = "text-[#00f2fe]", valueColor = "text-white" }) => (
    <div className="group relative flex flex-col justify-between h-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b041c] to-[#06020e] border border-purple-500/30 hover:border-[#00f2fe]/50 p-5 shadow-lg transition-all duration-300 hover:-translate-y-0.5">
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe]/70 via-purple-500/70 to-[#eaff00]/60 opacity-70 group-hover:opacity-100 transition-opacity" />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-slate-400 text-[11px] font-semibold uppercase tracking-widest mb-1.5">{label}</p>
          <p className={`text-2xl font-bold tracking-tight ${valueColor}`}>{value ?? 'N/A'}</p>
        </div>
        <div className="relative shrink-0">
          <div className="absolute -inset-1 rounded-xl border border-dashed border-purple-400/30 animate-[spin_16s_linear_infinite]" />
          <div className={`relative w-11 h-11 rounded-xl flex items-center justify-center ${iconBg} border border-purple-500/30 ${iconColor}`}>
            <Icon className="w-5 h-5" />
          </div>
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-purple-500/15 flex items-center justify-between">
        <div className="flex items-end gap-1 h-3">
          <span className="w-1 h-1.5 rounded-full bg-[#00f2fe]/70 animate-pulse" />
          <span className="w-1 h-2.5 rounded-full bg-purple-400/80 animate-pulse [animation-delay:150ms]" />
          <span className="w-1 h-2 rounded-full bg-[#eaff00]/75 animate-pulse [animation-delay:300ms]" />
          <span className="w-1 h-3 rounded-full bg-[#00f2fe]/80 animate-pulse [animation-delay:450ms]" />
        </div>
        <span className="w-2 h-2 rounded-full bg-[#00f2fe] animate-ping opacity-75" />
      </div>
    </div>
  );

  const TransactionRow = ({ tx }) => (
    <div className="flex justify-between items-center gap-4 py-3.5 px-4 text-sm bg-[#05010d]/90 hover:bg-purple-500/10 transition-all border-b border-purple-500/20 last:border-b-0">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[#00f2fe] shrink-0">
          <DollarSign className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-white font-semibold text-sm capitalize truncate">{tx.type}</p>
          <p className="text-slate-400 text-xs truncate">{tx.username}</p>
        </div>
      </div>
      <div className="text-right shrink-0">
        <p className="text-[#eaff00] font-bold text-sm">${parseFloat(tx.amount || 0).toLocaleString()}</p>
        <p className="text-slate-400 text-xs">{new Date(tx.created_at).toLocaleDateString()}</p>
      </div>
      <div className="shrink-0">
        <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30">{tx.status}</span>
      </div>
    </div>
  );

  const PlanRow = ({ plan }) => (
    <div className="flex justify-between items-center py-3.5 px-4 bg-[#05010d]/90 hover:bg-purple-500/10 transition-all border-b border-purple-500/20 last:border-b-0">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="w-2 h-2 rounded-full bg-[#00f2fe] shadow-[0_0_8px_#00f2fe] shrink-0" />
        <p className="text-white font-semibold text-sm truncate">{plan.name}</p>
      </div>
      <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30 shrink-0">{plan.users} users</span>
    </div>
  );

  const ActivityRow = ({ user }) => (
    <div className="flex justify-between items-center gap-3 py-3.5 px-4 bg-[#05010d]/90 hover:bg-purple-500/10 transition-all border-b border-purple-500/20 last:border-b-0">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-[#00f2fe]/10 border border-[#00f2fe]/30 flex items-center justify-center text-[#00f2fe] font-bold text-xs uppercase shrink-0">
          {user.username?.charAt(0) || 'U'}
        </div>
        <div className="min-w-0">
          <p className="text-white font-semibold text-sm truncate">{user.username}</p>
          <p className="text-slate-400 text-xs truncate">{user.email}</p>
        </div>
      </div>
      <p className="text-slate-400 text-xs shrink-0">{new Date(user.created_at).toLocaleDateString()}</p>
    </div>
  );

  const totalUsersCount = Number(userStats?.totalUsers || 0);
  const activeUsersCount = Number(userStats?.activeUsers || 0);
  const blockedUsersCount = Number(userStats?.blockedUsers || 0);
  const activePct = totalUsersCount > 0 ? Math.min(100, Math.round((activeUsersCount / totalUsersCount) * 100)) : 0;

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Open Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
              <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe] shadow-[0_0_20px_rgba(0,242,254,0.2)]">
                <Activity className="w-6 h-6" />
              </div>
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#eaff00] border-2 border-[#06020e] animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                Token Dashboard
              </h1>
              <p className="text-slate-400 text-sm mt-0.5">Live Stats & Analytics</p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto px-4 py-2 rounded-xl bg-[#0b041c] border border-purple-500/30">
            <div className="flex items-end gap-1 h-4">
              <span className="w-1 h-2 rounded-full bg-[#00f2fe] animate-pulse" />
              <span className="w-1 h-4 rounded-full bg-purple-400 animate-pulse [animation-delay:150ms]" />
              <span className="w-1 h-2.5 rounded-full bg-[#eaff00] animate-pulse [animation-delay:300ms]" />
              <span className="w-1 h-3.5 rounded-full bg-[#00f2fe] animate-pulse [animation-delay:450ms]" />
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>
        </div>

        {/* Top Bento Cockpit: Hero Capital Vault (Left 5) + User & ROI Matrix (Right 7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Hero Capital Vault */}
          <div className="lg:col-span-5 relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-6 shadow-[0_0_35px_rgba(168,85,247,0.12)]">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
            <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                  <div className="relative w-11 h-11 rounded-xl bg-purple-500/20 border border-[#00f2fe]/30 flex items-center justify-center text-[#00f2fe]">
                    <Lock className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-300">Total Investments</p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#eaff00] animate-pulse shadow-[0_0_8px_#eaff00]" />
            </div>

            <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 px-4 py-3.5 flex items-center justify-between gap-3">
              <p className="text-3xl font-extrabold text-[#00f2fe] drop-shadow-[0_0_14px_rgba(0,242,254,0.35)]">
                {`$${parseFloat(data?.investmentStats?.total || 0).toLocaleString()}`}
              </p>
              <div className="flex items-end gap-1 h-7">
                <span className="w-1.5 h-3 rounded-full bg-[#00f2fe]/80 animate-pulse" />
                <span className="w-1.5 h-6 rounded-full bg-purple-400/90 animate-pulse [animation-delay:150ms]" />
                <span className="w-1.5 h-4 rounded-full bg-[#eaff00]/85 animate-pulse [animation-delay:300ms]" />
                <span className="w-1.5 h-7 rounded-full bg-[#00f2fe]/90 animate-pulse [animation-delay:450ms]" />
                <span className="w-1.5 h-4 rounded-full bg-purple-400/80 animate-pulse [animation-delay:600ms]" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4 hover:border-[#00f2fe]/50 transition-all">
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Total Deposits</p>
                  <DollarSign className="w-4 h-4 text-[#00f2fe]" />
                </div>
                <p className="text-xl font-bold text-white">
                  {`$${parseFloat(financialStats?.totalDeposits?.total || 0).toLocaleString()}`}
                </p>
              </div>
              <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4 hover:border-[#eaff00]/50 transition-all">
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Total Withdrawals</p>
                  <Lock className="w-4 h-4 text-[#eaff00]" />
                </div>
                <p className="text-xl font-bold text-[#eaff00]">
                  {`$${parseFloat(financialStats?.totalWithdrawals?.total || 0).toLocaleString()}`}
                </p>
              </div>
            </div>
          </div>

          {/* Right 7-Col Matrix */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            {/* User Pulse Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              <StatCard icon={Users} label="Total Users" value={userStats?.totalUsers} />
              <StatCard icon={Activity} label="Active Users" value={userStats?.activeUsers} iconBg="bg-emerald-500/15" iconColor="text-emerald-400" valueColor="text-emerald-400" />
              <StatCard icon={Activity} label="Blocked Users" value={userStats?.blockedUsers} iconBg="bg-rose-500/15" iconColor="text-rose-400" valueColor="text-rose-400" />
            </div>

            {/* ROI Telemetry Banner */}
            <div className="relative flex-1 flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-r from-[#0b041c] via-[#100626] to-[#0b041c] border border-purple-500/35 p-5 shadow-lg">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00]/80 via-[#00f2fe] to-purple-500" />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="relative shrink-0">
                    <div className="absolute -inset-1 rounded-xl border border-dashed border-[#eaff00]/40 animate-[spin_16s_linear_infinite]" />
                    <div className="relative w-11 h-11 rounded-xl bg-amber-500/15 border border-[#eaff00]/30 flex items-center justify-center text-[#eaff00]">
                      <DollarSign className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Total ROI Distributed</p>
                    <p className="text-2xl font-extrabold text-[#eaff00]">
                      {`$${parseFloat(financialStats?.totalROIDistributed?.total || 0).toLocaleString()}`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 px-3.5 py-2 rounded-xl bg-[#05010d] border border-purple-500/25">
                  <div className="flex items-end gap-1 h-4">
                    <span className="w-1 h-2 rounded-full bg-[#eaff00] animate-pulse" />
                    <span className="w-1 h-4 rounded-full bg-[#00f2fe] animate-pulse [animation-delay:150ms]" />
                    <span className="w-1 h-3 rounded-full bg-purple-400 animate-pulse [animation-delay:300ms]" />
                    <span className="w-1 h-4 rounded-full bg-[#eaff00] animate-pulse [animation-delay:450ms]" />
                  </div>
                  <span className="text-xs font-bold text-[#00f2fe]">{activePct}%</span>
                </div>
              </div>
              <div className="mt-4">
                <div className="h-2 w-full rounded-full bg-[#05010d] border border-purple-500/20 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00] transition-all duration-700"
                    style={{ width: `${activePct}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Active Users: {activeUsersCount}</span>
                  <span>Blocked Users: {blockedUsersCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Balanced Bento: Recent Transactions (Left 7) + Recent Signups (Right 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Recent Transactions */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/30 shadow-lg p-5 space-y-4">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00]/70 via-[#00f2fe] to-purple-500" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[#eaff00]">
                  <DollarSign className="w-4 h-4" />
                </div>
                <h2 className="text-lg font-bold text-white">Recent Transactions</h2>
              </div>
              <div className="flex items-end gap-1 h-3">
                <span className="w-1 h-1.5 rounded-full bg-[#00f2fe] animate-pulse" />
                <span className="w-1 h-3 rounded-full bg-purple-400 animate-pulse [animation-delay:200ms]" />
                <span className="w-1 h-2 rounded-full bg-[#eaff00] animate-pulse [animation-delay:400ms]" />
              </div>
            </div>
            <div className="max-h-[260px] overflow-y-auto rounded-xl border border-purple-500/25 bg-[#05010d] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
              {transactionStats?.topTransactions?.length > 0 ? (
                transactionStats.topTransactions.map((tx, i) => <TransactionRow key={i} tx={tx} />)
              ) : (
                <div className="p-6 text-center text-xs text-slate-400 bg-[#05010d]">No recent transactions</div>
              )}
            </div>
          </div>

          {/* Recent Signups */}
          <div className="lg:col-span-5 relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/30 shadow-lg p-5 space-y-4">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-purple-500 via-[#00f2fe] to-[#eaff00]/70" />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#00f2fe]/15 border border-[#00f2fe]/30 flex items-center justify-center text-[#00f2fe]">
                  <Users className="w-4 h-4" />
                </div>
                <h2 className="text-lg font-bold text-white">Recent Signups</h2>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="max-h-[260px] overflow-y-auto rounded-xl border border-purple-500/25 bg-[#05010d] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
              {recentActivity?.length > 0 ? (
                recentActivity.map((user, i) => <ActivityRow key={i} user={user} />)
              ) : (
                <div className="p-6 text-center text-xs text-slate-400 bg-[#05010d]">No recent signups</div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Membership Plans Strip */}
        <div className="relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/30 shadow-lg p-5 space-y-4">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-transparent" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-[#00f2fe]">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-bold text-white">Membership Plans</h2>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#00f2fe] animate-pulse" />
          </div>
          {planStats?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[210px] overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
              {planStats.map((plan, i) => (
                <div key={i} className="rounded-xl border border-purple-500/25 overflow-hidden bg-[#05010d]">
                  <PlanRow plan={plan} />
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-xs text-slate-400 rounded-xl border border-purple-500/25 bg-[#05010d]">No plans available</div>
          )}
        </div>

      </div>
    </div>
  );
}
