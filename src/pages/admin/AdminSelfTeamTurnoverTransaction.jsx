import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ChevronLeft, ChevronRight, Download, Filter, Search, Calendar, DollarSign, User, CheckCircle2, RefreshCw, TrendingUp, Clock, AlertCircle } from 'lucide-react';
import { getSelfTeamTurnoverTransactions } from '../../redux/transactionSlice';

const AdminSelfTeamTurnoverTransaction = () => {
  const dispatch = useDispatch();

  // ✅ Redux se data — local useState/axios hata diya
  const {
    turnoverTransactions,
    turnoverPagination,
    loading,
    error,
  } = useSelector((state) => state.transaction); // ⚠️ apne store config ke hisaab se key confirm kar lena

  const [currentPage, setCurrentPage] = useState(1);
  const [transactionType, setTransactionType] = useState('Self_Team_Turnover_Income');
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const transactions = turnoverTransactions || [];
  const totalPages = turnoverPagination?.totalPages || 1;

  const fetchTurnover = (page = 1) => {
    dispatch(getSelfTeamTurnoverTransactions({ page, limit: 10 }));
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await dispatch(getSelfTeamTurnoverTransactions({ page: currentPage, limit: 10 }));
    setRefreshing(false);
  };

  useEffect(() => {
    fetchTurnover(1);
  }, [dispatch]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      fetchTurnover(page);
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
            onClick={() => fetchTurnover(currentPage)}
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

export default AdminSelfTeamTurnoverTransaction;