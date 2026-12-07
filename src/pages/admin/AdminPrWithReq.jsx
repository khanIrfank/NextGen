import { Link } from "react-router-dom";
import AdminPagination from "../../components/common/AdminPagination";
import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import {
  getAllWithdrawal,
  deleteWithdrawal,
  clearErrors,
  clearMessage,
  updatePrincipleWithdrawal,
} from "../../redux/withdrawalSlice";
import Confirmation from "../../components/modals/Confirmation";
import { getAllUsers } from "../../redux/userSlice";
import {
  Check,
  Edit,
  Eye,
  Trash,
  RefreshCw,
  Filter,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  X,
  Timer,
  TrendingDown,
} from "lucide-react";
import WagmiCryptoComponent from "../../components/shared/WagmiCryptoComponent";

export default function AdminPrWithReq() {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [editableWithdrawal, setEditableWithdrawal] = useState(null);
  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [filterquery, setFilterquery] = useState("");
  const [values, setValues] = useState();
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 30;

  // ✅ Sirf ek WagmiCryptoComponent ke liye state
  const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);

  const { allwithdrawal, loading, error, message } = useSelector(
    (state) => state.allwithdrawal
  );

  useEffect(() => {
    fetchData();
  }, [dispatch]);

  const fetchData = async () => {
    setRefreshing(true);
    await Promise.all([dispatch(getAllWithdrawal()), dispatch(getAllUsers())]);
    setTimeout(() => setRefreshing(false), 500);
  };

  useEffect(() => {
    if (error) {
      const errorInterval = setTimeout(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearTimeout(errorInterval);
    }
    if (message) {
      const messageInterval = setTimeout(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearTimeout(messageInterval);
    }
  }, [dispatch, error, message]);

  const filteredWithdrawals = useMemo(() => {
    if (!allwithdrawal) return [];

    return allwithdrawal.filter((item) => {
      const matchesType = item?.type === "principle";
      const matchesStatus = filterquery ? item?.status === filterquery : true;
      const matchesSearch = searchQuery
        ? item?.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item?.user_name?.toLowerCase().includes(searchQuery.toLowerCase())
        : true;

      return matchesType && matchesStatus && matchesSearch;
    });
  }, [allwithdrawal, filterquery, searchQuery]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filterquery, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredWithdrawals.length / ITEMS_PER_PAGE));
  const paginatedWithdrawals = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredWithdrawals.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredWithdrawals, currentPage]);

  const handlePageChange = (direction) => {
    if (direction === 'prev') setCurrentPage((p) => Math.max(1, p - 1));
    if (direction === 'next') setCurrentPage((p) => Math.min(totalPages, p + 1));
  };

  const formatDateTime = (isoString) => {
    if (!isoString) return "N/A";
    try {
      const date = new Date(isoString);
      if (isNaN(date.getTime())) return "N/A";
      return date.toLocaleDateString("en-US", {
        year: "numeric", month: "short", day: "numeric",
        hour: "2-digit", minute: "2-digit",
      });
    } catch (e) {
      return "N/A";
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "complete": return "bg-[var(--color-success-bg)] text-[var(--color-success-text)] border border-[var(--color-success-text)]/20";
      case "pending": return "bg-[var(--color-warning-bg)] text-[var(--color-warning-text)] border border-[var(--color-warning-text)]/20";
      case "inprogress": return "bg-[var(--color-info-bg)] text-[var(--color-info-text)] border border-[var(--color-info-text)]/20";
      case "decline": return "bg-[var(--color-error-bg)] text-[var(--color-error-text)] border border-[var(--color-error-text)]/20";
      default: return "bg-purple-500/15 text-[var(--color-muted)] border border-[var(--color-navy-light)]";
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "complete": return <CheckCircle className="w-3 h-3 text-[var(--color-success)]" />;
      case "pending": return <Clock className="w-3 h-3 text-[var(--color-warning)]" />;
      case "inprogress": return <Timer className="w-3 h-3 text-[var(--color-info)]" />;
      case "decline": return <XCircle className="w-3 h-3 text-[var(--color-error)]" />;
      default: return null;
    }
  };

  const handleDelete = (id) => {
    setDeleteID(id);
    setModalOpen(true);
  };

  const isClose = () => setModalOpen(false);

  const handleEdit = (item) => {
    setEditableWithdrawal(item);
    setEditMode(true);
    setValues(item.status);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditableWithdrawal(null);
    setValues(undefined);
  };

  const handleChange = (e) => setValues(e.target.value);

  const handleSaveChange = (id) => {
    if (editableWithdrawal) {
      dispatch(
        updatePrincipleWithdrawal({
          id: id,
          status: values,
          amount: editableWithdrawal?.amount + editableWithdrawal?.deduction,
          user_id: editableWithdrawal?.user_id,
        })
      );
      setEditMode(false);
      setEditableWithdrawal(null);
      setValues(undefined);
    }
  };

  const handleClearFilters = () => {
    setFilterquery("");
    setSearchQuery("");
  };

  const totalRequests = filteredWithdrawals.length;
  const totalAmount = filteredWithdrawals.reduce((sum, w) => sum + (w.amount || 0), 0);
  const pendingCount = filteredWithdrawals.filter((w) => w.status === "pending").length;
  const completedCount = filteredWithdrawals.filter((w) => w.status === "complete").length;

  return (
    <div className="min-h-screen bg-[var(--color-abyss)] p-4 md:p-6 text-[var(--color-ink)]">
      <div className="relative max-w-[1600px] mx-auto space-y-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-purple-500/15 text-[#00f2fe] shadow-md border border-[var(--color-primary)]/30">
              <TrendingDown className="w-6 h-6 text-[var(--color-primary)]" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[var(--color-ink)] font-heading">
                Principle Withdrawal Requests
              </h1>
              <p className="text-[var(--color-muted)] text-sm mt-1">
                Manage and process principle withdrawal requests
              </p>
            </div>
          </div>
          <button
            onClick={fetchData}
            disabled={refreshing}
            className="group flex items-center gap-2 px-4 py-2 bg-[var(--color-navy)] hover:bg-purple-500/15 hover:text-[#00f2fe] border border-[var(--color-navy-light)] rounded-xl text-[var(--color-ink)] font-medium transition-all duration-300 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 transition-transform duration-500 ${refreshing ? "animate-spin" : "group-hover:rotate-180"}`} />
            <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="relative overflow-hidden rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-5 transition-all duration-300">
            <div className="relative">
              <p className="text-[var(--color-muted)] text-sm font-medium mb-1">Total Requests</p>
              <p className="text-2xl font-bold text-[var(--color-ink)]">{totalRequests}</p>
              <p className="text-xs text-[var(--color-muted)] mt-1">Principle withdrawal requests</p>
            </div>
            <div className="absolute right-5 top-5 p-3 rounded-xl bg-purple-500/15">
              <svg className="w-6 h-6 text-[#00f2fe]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-5 transition-all duration-300">
            <div className="relative">
              <p className="text-[var(--color-muted)] text-sm font-medium mb-1">Total Amount</p>
              <p className="text-2xl font-bold text-[var(--color-success-text)]">${totalAmount.toFixed(2)}</p>
              <p className="text-xs text-[var(--color-muted)] mt-1">Total requested amount</p>
            </div>
            <div className="absolute right-5 top-5 p-3 rounded-xl bg-[var(--color-success-bg)]">
              <DollarSign className="w-6 h-6 text-[var(--color-success-text)]" />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-5 transition-all duration-300">
            <div className="relative">
              <p className="text-[var(--color-muted)] text-sm font-medium mb-1">Pending</p>
              <p className="text-2xl font-bold text-[var(--color-warning-text)]">{pendingCount}</p>
              <p className="text-xs text-[var(--color-muted)] mt-1">Awaiting approval</p>
            </div>
            <div className="absolute right-5 top-5 p-3 rounded-xl bg-[var(--color-warning-bg)]">
              <Clock className="w-6 h-6 text-[var(--color-warning-text)]" />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-5 transition-all duration-300">
            <div className="relative">
              <p className="text-[var(--color-muted)] text-sm font-medium mb-1">Completed</p>
              <p className="text-2xl font-bold text-[var(--color-success-text)]">{completedCount}</p>
              <p className="text-xs text-[var(--color-muted)] mt-1">Successfully processed</p>
            </div>
            <div className="absolute right-5 top-5 p-3 rounded-xl bg-[var(--color-success-bg)]">
              <CheckCircle className="w-6 h-6 text-[var(--color-success-text)]" />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-xl overflow-hidden">

          {/* Filters */}
          <div className="p-5 border-b border-[var(--color-navy-light)]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-[var(--color-primary)]" />
                <h2 className="text-[var(--color-ink)] font-semibold text-lg">Principle Withdrawal Requests</h2>
                <span className="px-2 py-0.5 text-xs rounded-full bg-purple-500/15 text-[#00f2fe] font-medium">
                  {totalRequests} requests
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
                  <select
                    value={filterquery}
                    onChange={(e) => setFilterquery(e.target.value)}
                    className="pl-9 pr-8 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] appearance-none cursor-pointer text-sm"
                  >
                    <option value="" className="bg-[var(--color-navy)] text-[var(--color-ink)]">All Status</option>
                    <option value="complete" className="bg-[var(--color-navy)] text-[var(--color-success-text)]">Complete</option>
                    <option value="decline" className="bg-[var(--color-navy)] text-[var(--color-error-text)]">Decline</option>
                    <option value="pending" className="bg-[var(--color-navy)] text-[var(--color-warning-text)]">Pending</option>
                    <option value="inprogress" className="bg-[var(--color-navy)] text-[var(--color-info-text)]">In Progress</option>
                  </select>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]" />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    type="text"
                    placeholder="Search by name or email..."
                    className="pl-9 pr-4 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm w-full sm:w-64"
                  />
                </div>
                {(filterquery || searchQuery) && (
                  <button onClick={handleClearFilters} className="px-3 py-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          </div>

          {message && <div className="mx-5 mt-4"><SuccessAlert message={message} /></div>}
          {error && <div className="mx-5 mt-4"><ErrorAlert error={error} /></div>}

          <div className="overflow-x-auto custom-scroll">
            {loading ? (
              <div className="flex justify-center items-center py-16">
                <div className="w-10 h-10 border-2 border-[var(--color-primary-light)] border-t-[var(--color-primary)] rounded-full animate-spin"></div>
                <span className="ml-3 text-[var(--color-muted)] text-sm">Loading data...</span>
              </div>
            ) : filteredWithdrawals.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--color-abyss)] border border-[var(--color-navy-light)] flex items-center justify-center">
                  <TrendingDown className="w-8 h-8 text-[var(--color-muted)]" />
                </div>
                <p className="text-[var(--color-ink)] font-medium text-base">No principle withdrawal requests found</p>
                {(searchQuery || filterquery) && (
                  <p className="text-[var(--color-muted)] text-xs mt-1">Try adjusting your filters</p>
                )}
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-[var(--color-navy)] border-b border-[var(--color-navy-light)]">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Sr No</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">User</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Amount</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Total</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Request/Action</th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-navy-light)]">
                  {paginatedWithdrawals.map((item, index) => (
                    <tr key={item?.id || index} className="hover:bg-purple-500/15/40 transition-all duration-300 group">
                      <td className="px-4 py-3 text-sm text-[var(--color-muted)] font-mono whitespace-nowrap">
                        {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <div className="text-sm font-medium text-[var(--color-ink)]">{item?.user_name || "N/A"}</div>
                          <div className="text-xs text-[var(--color-muted)]">{item?.email || "N/A"}</div>
                          {item.status === "pending" && item?.bep20 && (
                            <button
                              onClick={() => setSelectedWithdrawal(item)}
                              className="mt-2 text-xs bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-ink)] px-3 py-1 rounded-lg transition-colors font-medium"
                            >
                              Pay
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-sm font-semibold text-[var(--color-ink)]">${item?.amount?.toFixed(2) || "0.00"}</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-sm font-semibold text-[var(--color-success-text)]">
                          ${((item?.amount || 0) + (item?.deduction || 0)).toFixed(2)}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {editMode && editableWithdrawal?.id === item?.id ? (
                          <select
                            value={values}
                            onChange={handleChange}
                            className="px-3 py-1.5 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-lg text-[var(--color-ink)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                          >
                            <option value="pending" className="bg-[var(--color-navy)]">Pending</option>
                            <option value="inprogress" className="bg-[var(--color-navy)]">In Progress</option>
                            <option value="decline" className="bg-[var(--color-navy)]">Decline</option>
                            <option value="complete" className="bg-[var(--color-navy)]">Complete</option>
                          </select>
                        ) : (
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(item?.status)}`}>
                            {getStatusIcon(item?.status)}
                            {item?.status || "N/A"}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-xs text-[var(--color-muted)] space-y-1">
                          <div>Request: {formatDateTime(item?.createdAT)}</div>
                          {item?.acceptat && <div>Action: {formatDateTime(item?.acceptat)}</div>}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-3">
                          <Link to={`/admin/check/profile/${item?.user_id}`} className="text-[#00f2fe] hover:text-[var(--color-primary)] transition-colors">
                            <Eye className="w-4 h-4" />
                          </Link>
                          {editMode && editableWithdrawal?.id === item?.id ? (
                            <>
                              <button onClick={() => handleSaveChange(item?.id)} className="text-[var(--color-success-text)] hover:opacity-80 transition-colors">
                                <Check className="w-4 h-4" />
                              </button>
                              <button onClick={handleCancelEdit} className="text-[var(--color-error-text)] hover:opacity-80 transition-colors">
                                <XCircle className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              {item?.status !== "decline" && item?.status !== "complete" && (
                                <button onClick={() => handleEdit(item)} className="text-[#00f2fe] hover:text-[var(--color-primary)] transition-colors">
                                  <Edit className="w-4 h-4" />
                                </button>
                              )}
                              <button onClick={() => handleDelete(item?.id)} className="text-[var(--color-error-text)] hover:opacity-80 transition-colors">
                                <Trash className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          {/* Pagination */}
          {!loading && filteredWithdrawals.length > 0 && (
            <div className="px-5 pb-4">
              <AdminPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </div>
          )}
        </div>
      </div>

      {/* ✅ Sirf ek WagmiCryptoComponent — Pay button click pe modal */}
      {selectedWithdrawal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[var(--color-navy)] border border-[var(--color-navy-light)] rounded-xl shadow-2xl w-full max-w-md p-6 relative">
            <button
              onClick={() => setSelectedWithdrawal(null)}
              className="absolute top-4 right-4 text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <WagmiCryptoComponent
              mode="withdrawal"
              val={parseFloat(selectedWithdrawal?.amount || 0)}
              toAddress={selectedWithdrawal?.withdrawal_address}
              user={selectedWithdrawal}
              onTransactionComplete={() => {
                // ✅ Transaction complete hone pe status update
                dispatch(
                  updatePrincipleWithdrawal({
                    id: selectedWithdrawal?.id,
                    status: "complete",
                    amount: selectedWithdrawal?.amount + selectedWithdrawal?.deduction,
                    user_id: selectedWithdrawal?.user_id,
                  })
                );
                setSelectedWithdrawal(null);
              }}
            />
          </div>
        </div>
      )}

      {modalOpen && (
        <Confirmation
          isClose={isClose}
          deletefunction={deleteWithdrawal}
          id={deleteID}
        />
      )}
    </div>
  );
}
