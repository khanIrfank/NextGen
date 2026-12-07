

import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance'; // ✅ axiosInstance import kiya
import { 
  Search, 
  Filter, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Download,
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  RefreshCw,
  Award,
  Calendar,
  Wallet,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';

// Transaction Status Options
const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'completed', label: 'Completed' },
  { value: 'pending', label: 'Pending' },
  { value: 'rejected', label: 'Rejected' }
];

const REWARD_LEVEL_OPTIONS = [
  { value: '', label: 'All Levels' },
  { value: '1', label: 'Level 1' },
  { value: '2', label: 'Level 2' },
  { value: '3', label: 'Level 3' },
  { value: '4', label: 'Level 4' },
  { value: '5', label: 'Level 5' }
];

// Stats Card Component
const StatsCard = ({ icon: Icon, title, value, color }) => {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-5 shadow-sm hover:-translate-y-0.5 transition-all">
      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-[var(--color-muted)] text-xs font-medium uppercase tracking-wider mb-1">{title}</p>
          <p className="text-2xl font-bold text-[var(--color-ink)]">{value}</p>
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-purple-500/15 border border-[var(--color-primary)]/30 text-[var(--color-primary)]">
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};

// Status Badge Component
const StatusBadge = ({ status }) => {
  const statusConfig = {
    completed: { icon: CheckCircle, color: "emerald", text: "Completed" },
    pending: { icon: Clock, color: "amber", text: "Pending" },
    rejected: { icon: AlertCircle, color: "rose", text: "Rejected" },
  };
  
  const config = statusConfig[status?.toLowerCase()] || statusConfig.pending;
  const Icon = config.icon;
  const colors = {
    emerald: "bg-[var(--color-success-bg)] text-[var(--color-success-text)] border-[var(--color-success)]/30",
    amber: "bg-[var(--color-warning-bg)] text-[var(--color-warning-text)] border-[var(--color-warning)]/30",
    rose: "bg-[var(--color-error-bg)] text-[var(--color-error-text)] border-[var(--color-error)]/30",
  };
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full border ${colors[config.color]}`}>
      <Icon className="w-3 h-3" />
      {config.text}
    </span>
  );
};

// Level Badge Component
const LevelBadge = ({ level }) => {
  const levelColors = {
    1: "from-blue-600 to-blue-500",
    2: "from-indigo-600 to-indigo-500",
    3: "from-purple-600 to-purple-500",
    4: "from-pink-600 to-pink-500",
    5: "from-rose-600 to-rose-500",
  };
  
  const gradient = levelColors[level] || levelColors[1];
  
  return (
    <span className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${gradient} text-[var(--color-ink)] shadow-lg`}>
      <Award className="w-3 h-3 mr-1" />
      Level {level}
    </span>
  );
};

const RewardTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    per_page: 10,
    current_page: 1,
    last_page: 1,
    from: 0,
    to: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    reward_level: '',
    username: '',
    email: '',
    date_from: '',
    date_to: '',
    amount_min: '',
    amount_max: ''
  });

  // ✅ API call function — axiosInstance use ho raha hai, BASE_URL nahi chahiye
  const fetchTransactions = async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.get(`/tr/rewards`, {
        params: {
          page: params.page || 1,
          limit: params.limit || 10,
          ...params.filters
        }
      });
      
      if (response.data && response.data.transactions) {
        setTransactions(response.data.transactions);
        setPagination(response.data.pagination || {
          total: response.data.transactions.length,
          per_page: 10,
          current_page: 1,
          last_page: 1,
          from: 1,
          to: response.data.transactions.length
        });
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch transactions');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Load transactions on component mount
  useEffect(() => {
    fetchTransactions({ page: 1, limit: 10, filters });
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchTransactions({ page: 1, limit: pagination.per_page, filters });
  };

  // Calculate stats from transactions
  const stats = React.useMemo(() => {
    if (!transactions || transactions.length === 0) {
      return { totalAmount: 0, totalTransactions: 0, averageAmount: 0, uniqueUsers: 0 };
    }

    const totalAmount = transactions.reduce((sum, transaction) => sum + (transaction.amount || 0), 0);
    const totalTransactions = transactions.length;
    const averageAmount = totalTransactions > 0 ? totalAmount / totalTransactions : 0;
    const uniqueUsers = new Set(transactions.map(t => t.user_id)).size;

    return { totalAmount, totalTransactions, averageAmount, uniqueUsers };
  }, [transactions]);

  // Handle filter changes
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Apply filters
  const applyFilters = () => {
    fetchTransactions({ page: 1, limit: pagination.per_page, filters });
    setShowFilters(false);
  };

  // Reset filters
  const handleResetFilters = () => {
    const resetFilters = {
      reward_level: '',
      username: '',
      email: '',
      date_from: '',
      date_to: '',
      amount_min: '',
      amount_max: ''
    };
    setFilters(resetFilters);
    fetchTransactions({ page: 1, limit: pagination.per_page, filters: resetFilters });
  };

  // Handle pagination
  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.last_page) {
      setPagination(prev => ({ ...prev, current_page: page }));
      fetchTransactions({ page, limit: pagination.per_page, filters });
    }
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  // Format date
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const getPageNumbers = () => {
    const delta = 2;
    const pages = [];
    const lastPage = pagination.last_page;
    const current = pagination.current_page;
    
    for (let i = 1; i <= lastPage; i++) {
      if (i === 1 || i === lastPage || (i >= current - delta && i <= current + delta)) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }
    return pages;
  };

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-5">

        {/* Top Cyber Vault Banner + Unified Segmented HUD */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#130526] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-5 sm:p-6 shadow-lg">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00] via-purple-500 to-[#00f2fe]" />
          <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
          <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#eaff00]/40 animate-[spin_16s_linear_infinite]" />
                  <div className="relative w-12 h-12 rounded-2xl bg-amber-500/15 border border-[#eaff00]/35 flex items-center justify-center text-[#eaff00]">
                    <Award className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#eaff00] to-[#00f2fe] bg-clip-text text-transparent">
                    Reward Transactions
                  </h1>
                  <p className="text-slate-400 text-xs sm:text-sm mt-0.5">Monitor and manage all reward transactions</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={handleRefresh}
                  disabled={refreshing}
                  className="group flex items-center gap-1.5 px-3.5 py-2 bg-[#05010d] hover:bg-purple-500/20 border border-[#00f2fe]/35 rounded-xl text-[#00f2fe] text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
                  <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
                </button>
                <button className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 text-xs font-bold rounded-xl hover:bg-emerald-500/25 transition-all cursor-pointer">
                  <Download className="w-3.5 h-3.5" />
                  Export
                </button>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white text-xs font-bold rounded-xl hover:opacity-90 transition-all cursor-pointer"
                >
                  <Filter className="w-3.5 h-3.5" />
                  Filters
                </button>
              </div>
            </div>

            {/* Unified Segmented 4-Metric HUD */}
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-purple-500/25 rounded-xl bg-[#05010d]/90 border border-purple-500/30 overflow-hidden shrink-0">
              <div className="px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Total Amount</p>
                <p className="text-lg font-extrabold text-[#eaff00]">{formatCurrency(stats.totalAmount)}</p>
              </div>
              <div className="px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Total Transactions</p>
                <p className="text-lg font-extrabold text-[#00f2fe]">{stats.totalTransactions.toLocaleString()}</p>
              </div>
              <div className="px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Average Amount</p>
                <p className="text-lg font-extrabold text-purple-300">{formatCurrency(stats.averageAmount)}</p>
              </div>
              <div className="px-4 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Unique Users</p>
                <p className="text-lg font-extrabold text-emerald-400">{stats.uniqueUsers.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Advanced Filters Drawer */}
        {showFilters && (
          <div className="relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-purple-500/25">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#00f2fe]" />
                <h3 className="text-base font-bold text-white">Advanced Filters</h3>
              </div>
              <button onClick={() => setShowFilters(false)} className="p-1.5 rounded-lg bg-[#05010d] border border-purple-500/25 text-slate-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-5">
              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Reward Level</label>
                <select
                  value={filters.reward_level}
                  onChange={(e) => handleFilterChange('reward_level', e.target.value)}
                  className="w-full px-3 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-sm focus:outline-none focus:border-[#00f2fe] cursor-pointer"
                >
                  {REWARD_LEVEL_OPTIONS.map(option => (
                    <option key={option.value} value={option.value} className="bg-[#0b041c] text-white">{option.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Username</label>
                <input
                  type="text"
                  value={filters.username}
                  onChange={(e) => handleFilterChange('username', e.target.value)}
                  placeholder="Search by username"
                  className="w-full px-3 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-[#00f2fe]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Email</label>
                <input
                  type="email"
                  value={filters.email}
                  onChange={(e) => handleFilterChange('email', e.target.value)}
                  placeholder="Search by email"
                  className="w-full px-3 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-[#00f2fe]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Date From</label>
                <input
                  type="date"
                  value={filters.date_from}
                  onChange={(e) => handleFilterChange('date_from', e.target.value)}
                  className="w-full px-3 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-sm focus:outline-none focus:border-[#00f2fe]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Date To</label>
                <input
                  type="date"
                  value={filters.date_to}
                  onChange={(e) => handleFilterChange('date_to', e.target.value)}
                  className="w-full px-3 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-sm focus:outline-none focus:border-[#00f2fe]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Min Amount</label>
                <input
                  type="number"
                  value={filters.amount_min}
                  onChange={(e) => handleFilterChange('amount_min', e.target.value)}
                  placeholder="0"
                  className="w-full px-3 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-[#00f2fe]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Max Amount</label>
                <input
                  type="number"
                  value={filters.amount_max}
                  onChange={(e) => handleFilterChange('amount_max', e.target.value)}
                  placeholder="1000"
                  className="w-full px-3 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:border-[#00f2fe]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 p-4 sm:p-5 border-t border-purple-500/25">
              <button
                onClick={applyFilters}
                className="px-5 py-2 bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white font-bold rounded-xl hover:opacity-90 transition-all text-xs cursor-pointer"
              >
                Apply Filters
              </button>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2 bg-[#05010d] border border-purple-500/30 text-slate-300 hover:text-white font-semibold rounded-xl transition-all text-xs cursor-pointer"
              >
                Reset All
              </button>
            </div>
          </div>
        )}

        {/* Horizontal Reward Tiers Segmented Bar */}
        <div className="rounded-2xl bg-[#0b041c] border border-purple-500/35 p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-lg">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00f2fe] px-1.5">Reward Tiers:</span>
            {REWARD_LEVEL_OPTIONS.map((opt) => {
              const isActive = filters.reward_level === opt.value;
              return (
                <button
                  key={opt.value || 'all'}
                  onClick={() => {
                    const updated = { ...filters, reward_level: opt.value };
                    setFilters(updated);
                    fetchTransactions({ page: 1, limit: pagination.per_page, filters: updated });
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600/30 to-[#00f2fe]/20 border-[#00f2fe]/70 text-[#00f2fe]'
                      : 'bg-[#05010d] border-purple-500/20 text-slate-400 hover:text-white'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-400 px-1">
            <span>Showing {pagination.from || 0} to {pagination.to || 0} of {pagination.total || 0} results</span>
            <span className="px-2.5 py-0.5 font-bold rounded-full bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30">
              {pagination.total} total
            </span>
          </div>
        </div>

        {/* Full-Width Reward Ledger Stream */}
        <div className="space-y-4">
          {loading ? (
            <div className="flex items-center justify-center py-14 rounded-2xl bg-[#0b041c] border border-purple-500/30">
              <div className="w-10 h-10 border-2 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-14 rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#080316] to-[#05010d] border border-rose-500/35 p-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-500/15 border border-rose-500/35 flex items-center justify-center">
                  <AlertCircle className="w-8 h-8 text-rose-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Error Loading Data</h3>
                <p className="text-sm text-rose-400 mb-4">{error}</p>
                <button
                  onClick={() => fetchTransactions({ page: 1, limit: pagination.per_page, filters })}
                  className="px-5 py-2 bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white font-bold rounded-xl transition-all hover:opacity-90 text-xs cursor-pointer"
                >
                  Try Again
                </button>
              </div>
            </div>
          ) : transactions.length === 0 ? (
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#080316] to-[#05010d] border border-purple-500/35 p-10 flex flex-col items-center justify-center text-center shadow-lg">
              <div className="relative mb-4">
                <div className="w-20 h-20 rounded-full border border-dashed border-[#eaff00]/40 animate-[spin_14s_linear_infinite] flex items-center justify-center" />
                <div className="absolute inset-2 rounded-full border border-purple-500/40 bg-[#05010d] flex items-center justify-center">
                  <Award className="w-7 h-7 text-[#eaff00]" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-1">No transactions found</h3>
              <p className="text-slate-400 text-xs">There are no transactions matching your criteria.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
                {transactions.map((transaction, idx) => (
                  <div
                    key={transaction.id || idx}
                    className="group relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#070212] to-[#05010d] border border-purple-500/35 hover:border-[#00f2fe]/60 p-4 transition-all duration-300 shadow-lg"
                  >
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe]/80 via-purple-500/80 to-[#eaff00]/60 opacity-75 group-hover:opacity-100" />

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-bold text-[#00f2fe] bg-purple-500/15 border border-[#00f2fe]/30 px-2.5 py-0.5 rounded-full">
                        #{transaction.id}
                      </span>
                      <LevelBadge level={transaction.reward_level} />
                    </div>

                    <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3 space-y-1">
                      <div className="text-sm font-bold text-white truncate">{transaction.username || 'N/A'}</div>
                      <div className="text-xs text-slate-400 truncate">{transaction.email || 'N/A'}</div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-lg font-extrabold text-emerald-400">{formatCurrency(transaction.amount)}</span>
                      <StatusBadge status={transaction.status} />
                    </div>

                    <div className="pt-2 border-t border-purple-500/20 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#00f2fe]" />
                        {formatDate(transaction.createdAt)}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {pagination.last_page > 1 && (
                <div className="rounded-xl bg-[#0b041c] border border-purple-500/30 px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="text-xs text-slate-400">
                    Page {pagination.current_page} of {pagination.last_page}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handlePageChange(pagination.current_page - 1)}
                      disabled={pagination.current_page <= 1}
                      className="p-2 rounded-xl border border-purple-500/30 bg-[#05010d] hover:border-[#00f2fe]/50 disabled:opacity-40 transition-all text-white cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {getPageNumbers().map((page, idx) => (
                      <button
                        key={idx}
                        onClick={() => typeof page === 'number' && handlePageChange(page)}
                        disabled={typeof page !== 'number'}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          page === pagination.current_page
                            ? 'bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white border border-[#00f2fe]/40'
                            : typeof page === 'number'
                            ? 'text-slate-400 hover:text-white bg-[#05010d] border border-purple-500/25'
                            : 'text-slate-400 cursor-default'
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      onClick={() => handlePageChange(pagination.current_page + 1)}
                      disabled={pagination.current_page >= pagination.last_page}
                      className="p-2 rounded-xl border border-purple-500/30 bg-[#05010d] hover:border-[#00f2fe]/50 disabled:opacity-40 transition-all text-white cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RewardTransactions;
