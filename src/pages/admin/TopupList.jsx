import { Link } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import {
  getAllTopup,
  deleteTopup,
  clearErrors,
  clearMessage,
  updateTopup,
} from "../../redux/topupSlice";
import { getAllUsers } from "../../redux/userSlice";
import Confirmation from "../../components/modals/Confirmation";
import {
  Search,
  Filter,
  Edit,
  Trash2,
  Check,
  X,
  TrendingUp,
  DollarSign,
  Clock,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  RefreshCw,
  Wallet,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

export default function TopupList() {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [editableTopup, setEditableTopup] = useState(null);
  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [values, setValues] = useState({});
  const [previewImage, setPreviewImage] = useState(null);
  const [filterquery, setFilterquery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const { alltopup, loading, error, message } = useSelector(
    (state) => state.alltopup
  );
  const { users } = useSelector((state) => state.users);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setRefreshing(true);
    await Promise.all([dispatch(getAllTopup()), dispatch(getAllUsers())]);
    setTimeout(() => setRefreshing(false), 500);
  };

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearTimeout(timer);
    }
    if (message) {
      const timer = setTimeout(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [dispatch, error, message]);

  // Memoized filtered data
  const filteredTopups = useMemo(() => {
    if (!alltopup || !Array.isArray(alltopup)) return [];

    return alltopup.filter((item) => {
      const matchesStatus = filterquery ? item?.status === filterquery : true;
      const matchesSearch = searchQuery
        ? item?.amount?.toString().includes(searchQuery) ||
        item?.userby_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item?.userto_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item?.id?.toString().includes(searchQuery)
        : true;
      return matchesStatus && matchesSearch;
    });
  }, [alltopup, filterquery, searchQuery]);

  // Calculate statistics
  const stats = {
    total: filteredTopups.length,
    totalAmount: filteredTopups.reduce((sum, item) => sum + parseFloat(item?.amount || 0), 0),
    completed: alltopup?.filter((item) => item?.status === "complete")?.length || 0,
    pending: alltopup?.filter((item) => item?.status === "pending")?.length || 0,
    declined: alltopup?.filter((item) => item?.status === "decline")?.length || 0,
    totalOverall: alltopup?.length || 0,
    totalAmountOverall: alltopup?.reduce((sum, item) => sum + parseFloat(item?.amount || 0), 0) || 0,
  };

  // Pagination calculations
  const totalItems = filteredTopups.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredTopups.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterquery]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  const handleDelete = (id) => {
    setDeleteID(id);
    setModalOpen(true);
  };

  const isClose = () => {
    setModalOpen(false);
    setPreviewImage(null);
  };

  const handleEdit = (item) => {
    setEditableTopup(item);
    setEditMode(true);
    setValues({ status: item.status });
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditableTopup(null);
    setValues({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSaveChange = (id) => {
    if (editableTopup) {
      dispatch(updateTopup({ id: id, updatedData: values }));
      setEditMode(false);
      setEditableTopup(null);
    }
  };

  const handleClearFilters = () => {
    setFilterquery("");
    setSearchQuery("");
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "complete":
      case "approved":
      case "success":
        return "bg-[var(--color-success-bg)] text-[var(--color-success-text)] border-[var(--color-success)]/30";
      case "pending":
        return "bg-[var(--color-warning-bg)] text-[var(--color-warning-text)] border-[var(--color-warning)]/30";
      case "decline":
      case "failed":
        return "bg-[var(--color-error-bg)] text-[var(--color-error-text)] border-[var(--color-error)]/30";
      case "inprogress":
        return "bg-purple-500/15 text-[#00f2fe] border-[var(--color-primary)]/30";
      default:
        return "bg-[var(--color-navy-light)] text-[var(--color-muted)] border-[var(--color-navy-light)]";
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "complete":
        return <CheckCircle className="w-3 h-3" />;
      case "pending":
        return <Clock className="w-3 h-3" />;
      case "decline":
        return <AlertCircle className="w-3 h-3" />;
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "N/A";
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "N/A";
    }
  };

  const getPageNumbers = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages);
    } else {
      if (totalPages > 1) rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const statsData = [
    { title: "Total Transactions", value: stats.totalOverall, filteredValue: stats.total, icon: TrendingUp, color: "blue" },
    { title: "Total Amount", value: `$${stats.totalAmountOverall.toLocaleString()}`, filteredValue: `$${stats.totalAmount.toLocaleString()}`, icon: DollarSign, color: "emerald" },
    { title: "Completed", value: stats.completed, icon: CheckCircle, color: "emerald" },
    { title: "Pending", value: stats.pending, icon: Clock, color: "amber" },
    { title: "Declined", value: stats.declined, icon: AlertCircle, color: "rose" },
  ];

  const colorSchemes = {
    blue: { gradient: "from-blue-600 to-blue-500", bg: "bg-[var(--color-primary)]", text: "text-[var(--color-primary)]", iconBg: "bg-[var(--color-primary)]" },
    emerald: { gradient: "from-emerald-600 to-emerald-500", bg: "bg-[var(--color-success)]", text: "text-[var(--color-success)]", iconBg: "bg-[var(--color-success)]" },
    amber: { gradient: "from-amber-600 to-amber-500", bg: "bg-[var(--color-warning)]", text: "text-[var(--color-warning)]", iconBg: "bg-[var(--color-warning)]" },
    rose: { gradient: "from-rose-600 to-rose-500", bg: "bg-[var(--color-error)]", text: "text-[var(--color-error)]", iconBg: "bg-[var(--color-error)]" },
  };

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-5">
        {/* Split Bento Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-5 flex flex-col justify-between gap-4 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe] shrink-0">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                    Topup Management
                  </h1>
                  <p className="text-slate-400 text-xs mt-0.5">Monitor and manage all topup transactions</p>
                </div>
              </div>
              <button
                onClick={fetchData}
                disabled={refreshing}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-[#05010d] hover:bg-purple-500/20 border border-[#00f2fe]/35 rounded-xl text-[#00f2fe] text-xs font-semibold cursor-pointer shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
                <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search by amount, email, or transaction ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-xs placeholder-slate-500 focus:outline-none focus:border-[#00f2fe]"
                />
              </div>
              <select
                value={filterquery}
                onChange={(e) => setFilterquery(e.target.value)}
                className="px-3 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-[#00f2fe] cursor-pointer"
              >
                <option value="" className="bg-[#0b041c] text-white">All Status</option>
                <option value="complete" className="bg-[#0b041c] text-emerald-400">Complete</option>
                <option value="decline" className="bg-[#0b041c] text-rose-400">Decline</option>
                <option value="pending" className="bg-[#0b041c] text-[#eaff00]">Pending</option>
                <option value="inprogress" className="bg-[#0b041c] text-[#00f2fe]">In Progress</option>
              </select>
              <select
                value={itemsPerPage}
                onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                className="px-3 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-[#00f2fe] cursor-pointer"
              >
                <option value={5} className="bg-[#0b041c]">5 per page</option>
                <option value={10} className="bg-[#0b041c]">10 per page</option>
                <option value={25} className="bg-[#0b041c]">25 per page</option>
                <option value={50} className="bg-[#0b041c]">50 per page</option>
                <option value={100} className="bg-[#0b041c]">100 per page</option>
              </select>
              {(filterquery || searchQuery) && (
                <button
                  onClick={handleClearFilters}
                  className="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-[#05010d] border border-purple-500/25 rounded-xl cursor-pointer shrink-0"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Right 5 Cols: 5-Metric Compact Cyber Scoreboard */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0b041c] border border-purple-500/35 p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
            {statsData.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className={`rounded-xl bg-[#05010d]/90 border border-purple-500/25 px-3 py-2.5 flex items-center justify-between gap-2 ${idx === 4 ? "sm:col-span-2 lg:col-span-2" : ""}`}>
                  <div className="min-w-0">
                    <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider truncate">{stat.title}</p>
                    <p className={`text-base font-extrabold mt-0.5 ${idx === 1 ? "text-[#eaff00]" : "text-white"}`}>{stat.value}</p>
                  </div>
                  <Icon className="w-4 h-4 text-[#00f2fe] shrink-0" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Alerts */}
        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error} />}

        {/* Vertical Connected Timeline Feed */}
        {loading ? (
          <div className="text-center py-16 rounded-2xl bg-[#0b041c] border border-purple-500/30">
            <div className="inline-block w-8 h-8 border-2 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
            <p className="text-slate-400 mt-2 text-sm">Loading transactions...</p>
          </div>
        ) : currentData.length === 0 ? (
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#080316] to-[#05010d] border border-purple-500/35 p-10 flex flex-col items-center justify-center text-center min-h-[300px]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-3 h-3 rounded-full bg-[#00f2fe] shadow-[0_0_10px_#00f2fe]" />
              <span className="w-16 h-[2px] bg-gradient-to-r from-[#00f2fe] to-purple-500" />
              <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-[#00f2fe]/40 flex items-center justify-center">
                <Search className="w-5 h-5 text-[#00f2fe]" />
              </div>
              <span className="w-16 h-[2px] bg-gradient-to-r from-purple-500 to-[#eaff00]" />
              <span className="w-3 h-3 rounded-full bg-[#eaff00] shadow-[0_0_10px_#eaff00]" />
            </div>
            <h3 className="text-base font-semibold text-white mb-1">No transactions found</h3>
            <p className="text-slate-400 text-xs">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative pl-6 max-h-[600px] overflow-y-auto pr-1 space-y-3 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#00f2fe]/60 before:via-purple-500/50 before:to-[#eaff00]/50">
              {currentData.map((item, index) => (
                <div
                  key={item?.id || index}
                  className="group relative rounded-2xl bg-gradient-to-r from-[#0e0524] via-[#090318] to-[#05010d] border border-purple-500/35 hover:border-[#00f2fe]/60 p-4 transition-all duration-200 shadow-lg"
                >
                  {/* Glowing Timeline Node */}
                  <span className="absolute -left-[21px] top-5 w-3.5 h-3.5 rounded-full bg-[#06020e] border-2 border-[#00f2fe] shadow-[0_0_8px_#00f2fe]" />

                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    {/* Left: ID + Date + Transfer Strip */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-0 flex-1">
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-mono text-[#00f2fe] font-bold bg-purple-500/15 border border-[#00f2fe]/30 px-2.5 py-0.5 rounded-full">
                          #{item?.id}
                        </span>
                        <span className="text-xs text-slate-400">{formatDate(item?.createdAT)}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 rounded-xl bg-[#05010d]/90 border border-purple-500/25 px-3 py-2 min-w-0 flex-1">
                        <div className="min-w-0">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 mr-1.5">Topup By:</span>
                          <Link to={`/admin/check/profile/${item?.userby_id}`} className="text-xs font-semibold text-white hover:text-[#00f2fe] truncate">
                            {item?.userby_email}
                          </Link>
                        </div>
                        <span className="text-[#00f2fe] font-bold text-xs">→</span>
                        <div className="min-w-0">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 mr-1.5">Topup To:</span>
                          <Link to={`/admin/check/profile/${item?.userto_id}`} className="text-xs font-semibold text-emerald-400 hover:underline truncate">
                            {item?.userto_email}
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Right: Amount + Status + Actions */}
                    <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0">
                      <span className="text-lg font-extrabold text-[#eaff00]">
                        ${parseFloat(item?.amount || 0).toLocaleString()}
                      </span>

                      {editMode && editableTopup?.id === item?.id ? (
                        <select
                          name="status"
                          value={values.status || item?.status}
                          onChange={handleChange}
                          className="px-3 py-1 bg-[#05010d] border border-[#00f2fe]/50 rounded-xl text-white text-xs focus:outline-none"
                        >
                          <option value="pending" className="bg-[#0b041c]">Pending</option>
                          <option value="inprogress" className="bg-[#0b041c]">In Progress</option>
                          <option value="decline" className="bg-[#0b041c]">Decline</option>
                          <option value="complete" className="bg-[#0b041c]">Complete</option>
                        </select>
                      ) : (
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-full border ${getStatusColor(item?.status)}`}>
                          {getStatusIcon(item?.status)}
                          {item?.status?.charAt(0)?.toUpperCase() + item?.status?.slice(1)}
                        </span>
                      )}

                      <div className="flex items-center gap-1.5">
                        {editMode && editableTopup?.id === item?.id ? (
                          <>
                            <button onClick={() => handleSaveChange(item?.id)} className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 cursor-pointer">
                              <Check className="w-4 h-4" />
                            </button>
                            <button onClick={handleCancelEdit} className="p-1.5 rounded-lg bg-rose-500/15 text-rose-400 border border-rose-500/30 cursor-pointer">
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => handleEdit(item)} className="p-1.5 rounded-lg bg-[#05010d] text-[#00f2fe] border border-purple-500/30 hover:border-[#00f2fe]/60 cursor-pointer">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDelete(item?.id)} className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20 cursor-pointer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {!loading && totalItems > 0 && totalPages > 1 && (
              <div className="rounded-xl bg-[#0b041c] border border-purple-500/30 p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-sm text-slate-400">
                  Showing {startIndex + 1} to {Math.min(endIndex, totalItems)} of {totalItems} results
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handlePageChange(1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-xl border border-purple-500/30 bg-[#05010d] hover:border-[#00f2fe]/50 disabled:opacity-40 transition-all text-white cursor-pointer"
                  >
                    <ChevronsLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-xl border border-purple-500/30 bg-[#05010d] hover:border-[#00f2fe]/50 disabled:opacity-40 transition-all text-white cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-1">
                    {getPageNumbers().map((page, idx) => (
                      <button
                        key={idx}
                        onClick={() => typeof page === "number" && handlePageChange(page)}
                        disabled={typeof page !== "number"}
                        className={`px-3 py-1.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${page === currentPage
                            ? "bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white border border-[#00f2fe]/40"
                            : typeof page === "number"
                              ? "text-slate-400 hover:text-white bg-[#05010d] border border-purple-500/25"
                              : "text-slate-400 cursor-default"
                          }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-xl border border-purple-500/30 bg-[#05010d] hover:border-[#00f2fe]/50 disabled:opacity-40 transition-all text-white cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handlePageChange(totalPages)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-xl border border-purple-500/30 bg-[#05010d] hover:border-[#00f2fe]/50 disabled:opacity-40 transition-all text-white cursor-pointer"
                  >
                    <ChevronsRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#05010d]/85 backdrop-blur-md z-50" onClick={handleClosePreview}>
          <div className="relative max-w-4xl max-h-[90vh] p-4" onClick={(e) => e.stopPropagation()}>
            <img src={previewImage} alt="Preview" className="object-contain max-w-full max-h-[85vh] rounded-2xl border border-purple-500/40 shadow-2xl" />
            <button
              onClick={handleClosePreview}
              className="absolute top-2 right-2 p-2 text-white bg-[#0b041c] border border-purple-500/40 hover:border-[#00f2fe] rounded-full transition-all duration-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {modalOpen && (
        <Confirmation isClose={isClose} deletefunction={deleteTopup} id={deleteID} />
      )}
    </div>
  );
}

















