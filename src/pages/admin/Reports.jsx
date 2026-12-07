import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllDeposite } from "../../redux/depositeSlice";
import { getAllUsers } from "../../redux/userSlice";
import { getAllWithdrawal } from "../../redux/withdrawalSlice";
import Loader from "../../components/common/Loader";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import { Search, ChevronLeft, ChevronRight, RefreshCw, FileText, Users, DollarSign, Clock } from "lucide-react";

export default function Reports() {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.users);
  const { allwithdrawal } = useSelector((state) => state.allwithdrawal);
  const { alldeposite, loading, error, message } = useSelector(
    (state) => state.alldeposite
  );

  const [allUser, setAllUser] = useState();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedReportId, setSelectedReportId] = useState(null);

  useEffect(() => {
    fetchAllData();
  }, [dispatch]);

  const fetchAllData = async () => {
    setRefreshing(true);
    await Promise.all([
      dispatch(getAllUsers()),
      dispatch(getAllWithdrawal()),
      dispatch(getAllDeposite())
    ]);
    setTimeout(() => setRefreshing(false), 500);
  };

  function findLastEntryByCreatedAt(arr) {
    if (!arr || arr.length === 0) return {};
    return arr.reduce(
      (acc, current) => (acc.created_at > current.created_at ? acc : current),
      {}
    );
  }

  const combinedArray = users?.map((user) => {
    let lastWithdrawal = findLastEntryByCreatedAt(
      allwithdrawal?.filter((w) => w.user_id === user.id)
    );
    let lastDeposit = findLastEntryByCreatedAt(
      alldeposite?.filter((d) => d.user_id === user.id)
    );
    return {
      id: user?.id,
      name: user?.username,
      last_login: user?.last_login,
      created_at: user?.created_at,
      updated_at: user?.updated_at,
      active_plan: user?.active_plan,
      activation_date: user?.activation_date,
      last_withdrawal_created_at: lastWithdrawal?.createdAT || lastWithdrawal?.created_at || null,
      last_withdrawal_amount: lastWithdrawal?.amount || null,
      last_deposit_created_at: lastDeposit?.createdAT || lastDeposit?.created_at || null,
      last_deposit_amount: lastDeposit?.amount || null,
    };
  });

  useEffect(() => {
    setAllUser(combinedArray);
    if (searchQuery) {
      setAllUser(
        combinedArray?.filter((p) =>
          p.name?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
  }, [searchQuery, combinedArray]);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentData = (searchQuery ? allUser : combinedArray)?.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(
    (searchQuery ? allUser : combinedArray)?.length / itemsPerPage
  );

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  // Calculate statistics
  const totalUsers = users?.length || 0;
  const totalDeposits = alldeposite?.reduce((sum, d) => sum + parseFloat(d.amount || 0), 0) || 0;
  const totalWithdrawals = allwithdrawal?.reduce((sum, w) => sum + parseFloat(w.amount || 0), 0) || 0;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const activeReport = currentData?.find((u) => u.id === selectedReportId) || currentData?.[0];
  const flowTotal = totalDeposits + totalWithdrawals;
  const depositPct = flowTotal > 0 ? Math.round((totalDeposits / flowTotal) * 100) : 50;

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Top Asymmetric Analytics Dock */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 5 Cols: Editorial Header + Total Users Vault */}
          <div className="lg:col-span-5 relative flex flex-col justify-between gap-5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-6 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
            <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                  <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe]">
                    <FileText className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                    Reports & Analytics
                  </h1>
                  <p className="text-slate-400 text-xs sm:text-sm mt-0.5">User activity and transaction reports</p>
                </div>
              </div>

              <button
                onClick={fetchAllData}
                disabled={refreshing}
                className="group flex items-center gap-1.5 px-3.5 py-2 bg-[#05010d] hover:bg-purple-500/20 border border-[#00f2fe]/35 rounded-xl text-[#00f2fe] text-xs font-semibold transition-all duration-300 disabled:opacity-50 cursor-pointer shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 transition-transform duration-500 ${refreshing ? 'animate-spin' : 'group-hover:rotate-180'}`} />
                <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
              </button>
            </div>

            <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-slate-400 text-[11px] uppercase tracking-wider font-semibold">Total Users</p>
                <p className="text-2xl font-extrabold text-white mt-0.5">{totalUsers.toLocaleString()}</p>
                <p className="text-xs text-slate-400 mt-0.5">Registered users</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-end gap-1 h-5">
                  <span className="w-1 h-2 rounded-full bg-[#00f2fe] animate-pulse" />
                  <span className="w-1 h-5 rounded-full bg-purple-400 animate-pulse [animation-delay:150ms]" />
                  <span className="w-1 h-3 rounded-full bg-[#eaff00] animate-pulse [animation-delay:300ms]" />
                </div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-purple-500/15 border border-purple-500/30 text-[#00f2fe]">
                  <Users className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Deposits vs Withdrawals + Search Command */}
          <div className="lg:col-span-7 relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-6 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00]/70 via-[#00f2fe] to-purple-500" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#05010d]/90 border border-emerald-500/30 p-4">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-slate-400 text-[11px] uppercase tracking-wider font-semibold">Total Deposits</p>
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-2xl font-extrabold text-emerald-400">{formatCurrency(totalDeposits)}</p>
                <p className="text-xs text-slate-400 mt-1">From {alldeposite?.length || 0} transactions</p>
              </div>

              <div className="rounded-xl bg-[#05010d]/90 border border-rose-500/30 p-4">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-slate-400 text-[11px] uppercase tracking-wider font-semibold">Total Withdrawals</p>
                  <DollarSign className="w-4 h-4 text-rose-400" />
                </div>
                <p className="text-2xl font-extrabold text-rose-400">{formatCurrency(totalWithdrawals)}</p>
                <p className="text-xs text-slate-400 mt-1">From {allwithdrawal?.length || 0} transactions</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="h-1.5 w-full rounded-full bg-[#05010d] border border-purple-500/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-[#00f2fe] to-purple-500 transition-all duration-700"
                  style={{ width: `${depositPct}%` }}
                />
              </div>

              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  id="search"
                  name="search"
                  value={searchQuery}
                  onChange={handleSearch}
                  type="text"
                  placeholder="Search by name..."
                  className="block w-full pl-10 pr-9 py-2.5 bg-[#05010d] border border-purple-500/30 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] transition-all text-sm"
                />
                {searchQuery && (
                  <button
                    onClick={handleClearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error} />}

        {/* Master-Detail Split Activity Cockpit */}
        <div className={`${loading ? "min-h-[400px] flex items-center justify-center rounded-2xl bg-[#0b041c] border border-purple-500/30" : ""}`}>
          {loading ? (
            <Loader isLoading={loading} />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left 5 Cols: Scrollable User Activity Rail */}
              <div className="lg:col-span-5 lg:h-[385px] flex flex-col justify-between relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-4 sm:p-5 shadow-lg">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-transparent" />

                <div className="flex items-center justify-between gap-2 pb-3 border-b border-purple-500/20">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#00f2fe]" />
                    <h2 className="text-white font-bold text-base">User Activity Report</h2>
                  </div>
                  <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30">
                    {combinedArray?.length || 0} users
                  </span>
                </div>

                {currentData?.length > 0 ? (
                  <div className="flex-1 overflow-y-auto py-3 pr-1 space-y-2.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
                    {currentData.map((item, index) => {
                      const isSelected = activeReport?.id === item?.id;
                      return (
                        <button
                          key={item?.id || index}
                          type="button"
                          onClick={() => setSelectedReportId(item?.id)}
                          className={`w-full text-left flex items-center justify-between gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                            isSelected
                              ? "bg-gradient-to-r from-purple-600/20 via-[#0e0524] to-[#05010d] border-[#00f2fe]/70 shadow-[0_0_18px_rgba(0,242,254,0.15)]"
                              : "bg-[#05010d]/85 border-purple-500/20 hover:border-purple-500/50"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs uppercase shrink-0 border ${
                              isSelected
                                ? "bg-[#00f2fe]/20 text-[#00f2fe] border-[#00f2fe]/50"
                                : "bg-purple-500/15 text-slate-300 border-purple-500/30"
                            }`}>
                              {item?.name?.charAt(0) || 'U'}
                            </div>
                            <div className="min-w-0">
                              <p className={`text-sm font-semibold truncate ${isSelected ? "text-[#00f2fe]" : "text-white"}`}>
                                {item?.name || 'N/A'}
                              </p>
                              <p className="text-[11px] text-slate-400">
                                {formatDate(item?.last_login)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {item?.last_deposit_amount && (
                              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                {formatCurrency(item.last_deposit_amount)}
                              </span>
                            )}
                            <ChevronRight className={`w-4 h-4 ${isSelected ? "text-[#00f2fe]" : "text-slate-500"}`} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center gap-2 py-8">
                    <div className="w-12 h-12 rounded-full bg-[#05010d] border border-purple-500/25 flex items-center justify-center">
                      <Search className="w-5 h-5 text-slate-400" />
                    </div>
                    <p className="text-slate-400 text-sm">No users found</p>
                    {searchQuery && (
                      <button
                        onClick={handleClearSearch}
                        className="text-xs text-[#00f2fe] hover:underline cursor-pointer"
                      >
                        Clear search
                      </button>
                    )}
                  </div>
                )}

                {totalPages > 1 && (
                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-purple-500/20">
                    <button
                      onClick={handlePrevious}
                      disabled={currentPage === 1}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-[#05010d] border border-purple-500/30 rounded-lg hover:border-[#00f2fe]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      Previous
                    </button>
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="px-2.5 py-0.5 font-bold bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30 rounded-md">
                        {currentPage}
                      </span>
                      <span className="text-slate-400">of {totalPages}</span>
                    </div>
                    <button
                      onClick={handleNext}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-[#05010d] border border-purple-500/30 rounded-lg hover:border-[#00f2fe]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1 cursor-pointer"
                    >
                      Next
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Right 7 Cols: Live User Activity Dossier */}
              <div className="lg:col-span-7 lg:h-[385px]">
                {activeReport ? (
                  <div className="relative h-full flex flex-col justify-between gap-3.5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-5 shadow-[0_0_35px_rgba(168,85,247,0.12)]">
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
                    <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
                    <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

                    {/* Dossier Header */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="relative shrink-0">
                          <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                          <div className="relative w-11 h-11 rounded-2xl bg-purple-500/20 border border-[#00f2fe]/35 flex items-center justify-center text-[#00f2fe] font-extrabold text-lg uppercase">
                            {activeReport?.name?.charAt(0) || 'U'}
                          </div>
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-xl font-extrabold text-white truncate">
                            {activeReport?.name || 'N/A'}
                          </h3>
                          <p className="text-xs text-slate-400 mt-0.5">User Activity Report</p>
                        </div>
                      </div>

                      <div className="flex items-end gap-1 h-5 shrink-0">
                        <span className="w-1 h-2.5 rounded-full bg-[#00f2fe] animate-pulse" />
                        <span className="w-1 h-5 rounded-full bg-purple-400 animate-pulse [animation-delay:150ms]" />
                        <span className="w-1 h-3 rounded-full bg-[#eaff00] animate-pulse [animation-delay:300ms]" />
                        <span className="w-1 h-4 rounded-full bg-[#00f2fe] animate-pulse [animation-delay:450ms]" />
                      </div>
                    </div>

                    {/* Financial Snapshot: Last Deposit & Last Withdrawal */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4 flex items-center justify-between gap-3">
                        <div className="space-y-1">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Last Deposit</p>
                          <p className="text-sm font-semibold text-slate-200">
                            {formatDate(activeReport?.last_deposit_created_at)}
                          </p>
                          {activeReport?.last_deposit_amount && (
                            <div className="inline-flex px-2.5 py-0.5 text-xs font-bold rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                              {formatCurrency(activeReport?.last_deposit_amount)}
                            </div>
                          )}
                        </div>
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                          <DollarSign className="w-4 h-4" />
                        </div>
                      </div>

                      <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-4 flex items-center justify-between gap-3">
                        <div className="space-y-1">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Last Withdrawal</p>
                          <p className="text-sm font-semibold text-slate-200">
                            {formatDate(activeReport?.last_withdrawal_created_at)}
                          </p>
                          {activeReport?.last_withdrawal_amount && (
                            <div className="inline-flex px-2.5 py-0.5 text-xs font-bold rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30">
                              {formatCurrency(activeReport?.last_withdrawal_amount)}
                            </div>
                          )}
                        </div>
                        <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-400 shrink-0">
                          <DollarSign className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    {/* 4-Tile Timeline Matrix */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3.5 flex flex-col justify-between">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#00f2fe]" /> Activation Date
                        </p>
                        <p className="text-sm font-bold text-[#00f2fe] mt-1.5">
                          {activeReport?.activation_date ? formatDate(activeReport.activation_date) : 'N/A'}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3.5 flex flex-col justify-between">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <Clock className="w-3 h-3 text-purple-400" /> Last Update
                        </p>
                        <p className="text-sm font-bold text-white mt-1.5">
                          {formatDate(activeReport?.updated_at)}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3.5 flex flex-col justify-between">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#eaff00]" /> Last Login
                        </p>
                        <p className="text-sm font-bold text-[#eaff00] mt-1.5">
                          {formatDate(activeReport?.last_login)}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3.5 flex flex-col justify-between">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" /> Created At
                        </p>
                        <p className="text-sm font-bold text-slate-200 mt-1.5">
                          {formatDate(activeReport?.created_at)}
                        </p>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="pt-2.5 border-t border-purple-500/20 flex items-center justify-between text-xs text-slate-400">
                      <span>
                        Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, (searchQuery ? allUser : combinedArray)?.length || 0)} of {(searchQuery ? allUser : combinedArray)?.length || 0} results
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-75" />
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center rounded-2xl bg-[#0b041c] border border-purple-500/30 p-8 text-slate-400 text-sm">
                    No users found
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
