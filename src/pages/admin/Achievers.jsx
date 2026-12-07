// import React, { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight, Download, Filter, Search, Calendar, DollarSign, User, CheckCircle2 } from 'lucide-react';
// import api from '../../api/axiosInstance';
// const TransactionDashboard = () => {
//   const [transactions, setTransactions] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [transactionType, setTransactionType] = useState('IB_Commission');

//   // Get transaction type from URL parameters
//   const getTransactionTypeFromURL = () => {
//     const urlParams = new URLSearchParams(window.location.search);
//     return urlParams.get('transaction_type') || 'IB_Commission';
//   };

//   const fetchTransactions = async (page = 1, type = null) => {
//     setLoading(true);
//     setError(null);

//     try {
//       const currentType = type || transactionType;
//       const apiUrl = `/tr/all?transaction_type=${currentType}&page=${page}`;

//       const res = await api.get(apiUrl);
//       const data = res.data;

//       setTransactions(data.transactions || []);
//       setTotalPages(data.totalPages || 1);
//       setCurrentPage(data.currentPage || page);
//     } catch (err) {
//       setError(`Failed to fetch transactions: ${err.message}`);
//       console.error('Error fetching transactions:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const urlTransactionType = getTransactionTypeFromURL();
//     setTransactionType(urlTransactionType);
//     fetchTransactions(1, urlTransactionType);
//   }, []);

//   const handlePageChange = (page) => {
//     if (page >= 1 && page <= totalPages) {
//       fetchTransactions(page);
//     }
//   };

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   const formatAmount = (amount) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD'
//     }).format(amount);
//   };

//   const getStatusColor = (status) => {
//     switch (status.toLowerCase()) {
//       case 'complete':
//         return 'bg-green-100 text-green-800 border-[var(--color-success-bg)]';
//       case 'pending':
//         return 'bg-yellow-100 text-yellow-800 border-[var(--color-warning-bg)]';
//       case 'failed':
//         return 'bg-red-100 text-red-800 border-[var(--color-error-bg)]';
//       default:
//         return 'bg-[var(--color-ink)] text-gray-800 border-[var(--color-ink)]';
//     }
//   };

//   const totalAmount = transactions.reduce((sum, tx) => sum + tx.amount, 0);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
//         <div className="max-w-7xl mx-auto">
//           <div className="animate-pulse space-y-6">
//             <div className="bg-[var(--color-ink)] rounded-xl shadow-lg p-6">
//               <div className="h-8 bg-[var(--color-ink)] rounded w-1/3 mb-4"></div>
//               <div className="space-y-4">
//                 {[...Array(3)].map((_, i) => (
//                   <div key={i} className="h-20 bg-[var(--color-ink)] rounded"></div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
//         <div className="max-w-7xl mx-auto">
//           <div className="bg-[var(--color-ink)] rounded-xl shadow-lg p-8 text-center">
//             <div className="text-[var(--color-error-text)] text-6xl mb-4">⚠️</div>
//             <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Data</h2>
//             <p className="text-[var(--color-muted)] mb-4">{error}</p>
//             <button
//               onClick={() => fetchTransactions(currentPage)}
//               className="bg-[var(--color-primary-dark)] hover:bg-[var(--color-primary-dark)] text-[var(--color-ink)] px-6 py-2 rounded-lg transition-colors"
//             >
//               Retry
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
//       <div className="max-w-7xl mx-auto space-y-6">
//         {/* Header */}
//         <div className="bg-[var(--color-ink)] rounded-xl shadow-lg p-6">
//           <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-900 mb-2">
//                 Transaction Dashboard
//               </h1>
//               <p className="text-[var(--color-muted)]">
//                 Viewing {transactionType.replace('_', ' ')} transactions
//               </p>
//             </div>
//             <div className="flex items-center space-x-3">
//               <button className="flex items-center px-4 py-2 bg-[var(--color-primary-dark)] text-[var(--color-ink)] rounded-lg hover:bg-[var(--color-primary-dark)] transition-colors">
//                 <Download className="w-4 h-4 mr-2" />
//                 Export
//               </button>
//               <button className="flex items-center px-4 py-2 bg-[var(--color-navy-light)] text-[var(--color-ink)] rounded-lg hover:bg-[var(--color-navy-light)] transition-colors">
//                 <Filter className="w-4 h-4 mr-2" />
//                 Filter
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <div className="bg-[var(--color-ink)] rounded-xl shadow-lg p-6">
//             <div className="flex items-center">
//               <div className="bg-blue-100 p-3 rounded-lg">
//                 <DollarSign className="w-6 h-6 text-[#00f2fe]" />
//               </div>
//               <div className="ml-4">
//                 <p className="text-sm font-medium text-[var(--color-muted)]">Total Amount</p>
//                 <p className="text-2xl font-bold text-gray-900">{formatAmount(totalAmount)}</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-[var(--color-ink)] rounded-xl shadow-lg p-6">
//             <div className="flex items-center">
//               <div className="bg-green-100 p-3 rounded-lg">
//                 <CheckCircle2 className="w-6 h-6 text-[var(--color-success-text)]" />
//               </div>
//               <div className="ml-4">
//                 <p className="text-sm font-medium text-[var(--color-muted)]">Total Transactions</p>
//                 <p className="text-2xl font-bold text-gray-900">{transactions.length}</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-[var(--color-ink)] rounded-xl shadow-lg p-6">
//             <div className="flex items-center">
//               <div className="bg-purple-100 p-3 rounded-lg">
//                 <User className="w-6 h-6 text-[#00f2fe]" />
//               </div>
//               <div className="ml-4">
//                 <p className="text-sm font-medium text-[var(--color-muted)]">Unique Users</p>
//                 <p className="text-2xl font-bold text-gray-900">
//                   {new Set(transactions.map(tx => tx.user_id)).size}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Transactions Table */}
//         <div className="bg-[var(--color-ink)] rounded-xl shadow-lg overflow-hidden">
//           <div className="p-6 border-b border-[var(--color-ink)]">
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//               <h2 className="text-xl font-semibold text-gray-900">Recent Transactions</h2>
//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
//                 <input
//                   type="text"
//                   placeholder="Search transactions..."
//                   className="pl-10 pr-4 py-2 border border-[var(--color-muted)] rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                     Transaction ID
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                     User
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                     Amount
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                     Source
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                     Status
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                     Date
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="bg-[var(--color-ink)] divide-y divide-[var(--color-ink)]">
//                 {transactions.map((transaction) => (
//                   <tr key={transaction.transaction_id} className="hover:bg-gray-50 transition-colors">
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm font-medium text-gray-900">
//                         #{transaction.transaction_id}
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center">
//                         <div className="flex-shrink-0 h-10 w-10">
//                           <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
//                             <span className="text-[var(--color-ink)] font-medium text-sm">
//                               {transaction.username.charAt(0)}
//                             </span>
//                           </div>
//                         </div>
//                         <div className="ml-4">
//                           <div className="text-sm font-medium text-gray-900">
//                             {transaction.username}
//                           </div>
//                           <div className="text-sm text-[var(--color-muted)]">
//                             {transaction.email}
//                           </div>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm font-medium text-[var(--color-success-text)]">
//                         {formatAmount(transaction.amount)}
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-900">{transaction.source}</div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(transaction.status)}`}>
//                         {transaction.status}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-900">
//                         {formatDate(transaction.created_at)}
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* Pagination */}
//           <div className="bg-[var(--color-ink)] px-6 py-4 border-t border-[var(--color-ink)]">
//             <div className="flex items-center justify-between">
//               <div className="text-sm text-gray-700">
//                 Showing page <span className="font-medium">{currentPage}</span> of{' '}
//                 <span className="font-medium">{totalPages}</span>
//               </div>

//               <nav className="flex items-center space-x-2">
//                 <button
//                   onClick={() => handlePageChange(currentPage - 1)}
//                   disabled={currentPage === 1}
//                   className={`p-2 rounded-lg border ${currentPage === 1
//                       ? 'text-[var(--color-muted)] border-[var(--color-ink)] cursor-not-allowed'
//                       : 'text-[var(--color-muted)] border-[var(--color-muted)] hover:bg-gray-50'
//                     }`}
//                 >
//                   <ChevronLeft className="w-5 h-5" />
//                 </button>

//                 {[...Array(totalPages)].map((_, index) => {
//                   const page = index + 1;
//                   return (
//                     <button
//                       key={page}
//                       onClick={() => handlePageChange(page)}
//                       className={`px-4 py-2 rounded-lg border ${currentPage === page
//                           ? 'bg-[var(--color-primary-dark)] text-[var(--color-ink)] border-[var(--color-primary-dark)]'
//                           : 'text-[var(--color-muted)] border-[var(--color-muted)] hover:bg-gray-50'
//                         }`}
//                     >
//                       {page}
//                     </button>
//                   );
//                 })}

//                 <button
//                   onClick={() => handlePageChange(currentPage + 1)}
//                   disabled={currentPage === totalPages}
//                   className={`p-2 rounded-lg border ${currentPage === totalPages
//                       ? 'text-[var(--color-muted)] border-[var(--color-ink)] cursor-not-allowed'
//                       : 'text-[var(--color-muted)] border-[var(--color-muted)] hover:bg-gray-50'
//                     }`}
//                 >
//                   <ChevronRight className="w-5 h-5" />
//                 </button>
//               </nav>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TransactionDashboard;

























import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Download, Filter, Search, Calendar, DollarSign, User, CheckCircle2, RefreshCw, TrendingUp, Clock, AlertCircle } from 'lucide-react';
import api from '../../api/axiosInstance';

const TransactionDashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [transactionType, setTransactionType] = useState('IB_Commission');
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  // Get transaction type from URL parameters
  const getTransactionTypeFromURL = () => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('transaction_type') || 'IB_Commission';
  };

  const fetchTransactions = async (page = 1, type = null) => {
    setLoading(true);
    setError(null);

    try {
      const currentType = type || transactionType;
      const apiUrl = `/tr/all?transaction_type=${currentType}&page=${page}`;

      const res = await api.get(apiUrl);
      const data = res.data;

      setTransactions(data.transactions || []);
      setTotalPages(data.totalPages || 1);
      setCurrentPage(data.currentPage || page);
    } catch (err) {
      setError(`Failed to fetch transactions: ${err.message}`);
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchTransactions(currentPage);
  };

  useEffect(() => {
    const urlTransactionType = getTransactionTypeFromURL();
    setTransactionType(urlTransactionType);
    fetchTransactions(1, urlTransactionType);
  }, []);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      fetchTransactions(page);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete':
      case 'success':
        return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/35';
      case 'pending':
        return 'bg-amber-500/15 text-[#eaff00] border border-[#eaff00]/35';
      case 'failed':
        return 'bg-rose-500/15 text-rose-400 border border-rose-500/35';
      default:
        return 'bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30';
    }
  };

  const getTransactionTypeColor = (type) => {
    return 'bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30';
  };

  // Filter transactions based on search
  const filteredTransactions = transactions.filter(tx => 
    searchQuery === '' || 
    tx.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.transaction_id?.toString().includes(searchQuery) ||
    tx.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalAmount = filteredTransactions.reduce((sum, tx) => sum + (tx.amount || 0), 0);
  const uniqueUsers = new Set(filteredTransactions.map(tx => tx.user_id)).size;

  if (loading && transactions.length === 0) {
    return (
      <div className="min-h-screen bg-[#06020e] flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-4 bg-[#0b041c] px-10 py-8 rounded-2xl border border-purple-500/35 shadow-lg">
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#00f2fe]/50 animate-[spin_6s_linear_infinite]" />
            <div className="w-12 h-12 border-4 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
          </div>
          <p className="text-slate-200 font-semibold text-sm">Loading transactions...</p>
        </div>
      </div>
    );
  }

  if (error && transactions.length === 0) {
    return (
      <div className="min-h-screen bg-[#06020e] flex items-center justify-center p-4">
        <div className="relative overflow-hidden bg-[#0b041c] rounded-2xl border border-rose-500/40 p-8 max-w-md w-full shadow-[0_0_30px_rgba(244,63,94,0.15)] text-center">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-rose-500 via-purple-500 to-[#00f2fe]" />
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-500/15 border border-rose-500/35 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-rose-400" />
          </div>
          <h2 className="text-lg font-bold text-white mb-2">Error Loading Data</h2>
          <p className="text-sm text-slate-400 mb-6">{error}</p>
          <button
            onClick={() => fetchTransactions(currentPage)}
            className="w-full bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 hover:from-purple-500 hover:to-[#00f2fe] text-white font-bold py-2.5 px-4 rounded-xl transition-all text-sm shadow-sm cursor-pointer"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Top Asymmetric 12-Col Command Dock */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 5 Cols: Hero Volume Vault */}
          <div className="lg:col-span-5 relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-6 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
            <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                  <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe]">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                    Transaction Dashboard
                  </h1>
                  <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                    Viewing <span className="text-[#00f2fe] font-semibold">{transactionType.replace('_', ' ')}</span> transactions
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider">Total Amount</p>
                <p className="text-2xl font-extrabold text-[#00f2fe] mt-0.5">{formatAmount(totalAmount)}</p>
                <p className="text-xs text-slate-400 mt-0.5">From {filteredTransactions.length} transactions</p>
              </div>
              <div className="flex items-end gap-1 h-6">
                <span className="w-1.5 h-3 rounded-full bg-[#00f2fe] animate-pulse" />
                <span className="w-1.5 h-6 rounded-full bg-purple-400 animate-pulse [animation-delay:150ms]" />
                <span className="w-1.5 h-4 rounded-full bg-[#eaff00] animate-pulse [animation-delay:300ms]" />
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="flex-1 group flex items-center justify-center gap-2 px-4 py-2 bg-[#05010d] hover:bg-purple-500/20 border border-[#00f2fe]/35 rounded-xl text-[#00f2fe] font-semibold transition-all text-xs sm:text-sm disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
                <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-400 font-bold rounded-xl transition-all text-xs sm:text-sm cursor-pointer">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>

          {/* Right 7 Cols: Stats & Search Dock */}
          <div className="lg:col-span-7 relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-6 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00]/70 via-[#00f2fe] to-purple-500" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#05010d]/90 border border-emerald-500/30 p-4 flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1">Total Transactions</p>
                  <p className="text-2xl font-extrabold text-emerald-400">{filteredTransactions.length.toLocaleString()}</p>
                  <p className="text-xs text-slate-400 mt-1">Processed records</p>
                </div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              </div>

              <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/30 p-4 flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1">Unique Users</p>
                  <p className="text-2xl font-extrabold text-[#eaff00]">{uniqueUsers.toLocaleString()}</p>
                  <p className="text-xs text-slate-400 mt-1">Active participants</p>
                </div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-purple-500/15 border border-[#00f2fe]/30 text-[#00f2fe]">
                  <User className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-white font-bold text-base flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#00f2fe]" />
                  Recent Transactions
                </h2>
                <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30">
                  {filteredTransactions.length} records
                </span>
              </div>

              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by name, ID or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2.5 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] transition-all w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Cyber Transaction Cards Matrix */}
        <div className="relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/30 shadow-lg p-4 sm:p-6 space-y-5">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]/70" />

          {loading ? (
            <div className="py-16 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-[#00f2fe]"></div>
              <p className="text-slate-400 text-sm mt-3">Loading transactions...</p>
            </div>
          ) : filteredTransactions.length === 0 ? (
            <div className="py-12 text-center rounded-xl bg-[#05010d] border border-purple-500/25">
              <div className="w-12 h-12 mx-auto rounded-full bg-purple-500/15 flex items-center justify-center mb-3">
                <Search className="w-6 h-6 text-slate-400" />
              </div>
              <p className="text-slate-300 text-sm font-medium">No transactions found</p>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="mt-2 text-xs font-bold text-[#00f2fe] hover:underline transition-colors cursor-pointer"
                >
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <div className="max-h-[600px] overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
                {filteredTransactions.map((transaction, idx) => (
                  <div
                    key={transaction.transaction_id || idx}
                    className="group relative flex flex-col justify-between gap-3.5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#070212] to-[#05010d] border border-purple-500/35 hover:border-[#00f2fe]/60 p-4 sm:p-5 transition-all duration-300 shadow-lg"
                  >
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe]/80 via-purple-500/80 to-[#eaff00]/60 opacity-70 group-hover:opacity-100 transition-opacity" />

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-bold text-[#00f2fe] bg-purple-500/15 border border-[#00f2fe]/30 px-2.5 py-0.5 rounded-full">
                        #{transaction.transaction_id}
                      </span>
                      <span className={`inline-flex px-2.5 py-0.5 text-[11px] font-bold rounded-full ${getStatusColor(transaction.status)}`}>
                        {transaction.status || 'Unknown'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-10 w-10 rounded-xl bg-purple-500/20 border border-purple-500/35 flex items-center justify-center shrink-0">
                          <span className="text-[#00f2fe] font-bold text-sm">
                            {transaction.username?.charAt(0).toUpperCase() || 'U'}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-white truncate">
                            {transaction.username || 'Unknown'}
                          </div>
                          <div className="text-xs text-slate-400 truncate">
                            {transaction.email || 'No email'}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-lg font-extrabold text-[#eaff00]">
                          {formatAmount(transaction.amount)}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-[#05010d]/90 border border-purple-500/25 px-3.5 py-2.5 text-xs">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Source</span>
                        <span className="font-semibold text-white">{transaction.source || 'N/A'}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Date</span>
                        <span className="text-slate-300">{formatDate(transaction.created_at)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-purple-500/25">
              <div className="text-sm text-slate-400">
                Showing page <span className="font-bold text-white">{currentPage}</span> of{' '}
                <span className="font-bold text-white">{totalPages}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-xl border border-purple-500/30 bg-[#05010d] hover:border-[#00f2fe]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-white cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1">
                  {[...Array(Math.min(totalPages, 5))].map((_, index) => {
                    let page;
                    if (totalPages <= 5) {
                      page = index + 1;
                    } else if (currentPage <= 3) {
                      page = index + 1;
                    } else if (currentPage >= totalPages - 2) {
                      page = totalPages - 4 + index;
                    } else {
                      page = currentPage - 2 + index;
                    }
                    
                    if (page > 0 && page <= totalPages) {
                      return (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`px-3 py-1.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                            currentPage === page
                              ? 'bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white border border-[#00f2fe]/40'
                              : 'text-slate-400 hover:text-white bg-[#05010d] border border-purple-500/25'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    }
                    return null;
                  })}
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-xl border border-purple-500/30 bg-[#05010d] hover:border-[#00f2fe]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-white cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionDashboard;
