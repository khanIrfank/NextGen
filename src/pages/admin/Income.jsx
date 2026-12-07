import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

import { useParams } from "react-router-dom";
import SuccessAlert from "../../components/common/SuccessAlert";
import ErrorAlert from "../../components/common/ErrorAlert";
import Confirmation from "../../components/modals/Confirmation";
import Loader from "../../components/common/Loader";
import { TbBinaryTree } from "react-icons/tb";
import {
  getAllUsers,
  clearErrors,
  deleteUsers,
  clearMessage,
} from "../../redux/userSlice";
import { useDispatch, useSelector } from "react-redux";

export default function Income() {
  const { action } = useParams(); // Get any params (if needed for actions)
  const dispatch = useDispatch();
  const { users, loading, error, message } = useSelector(
    (state) => state.users
  );
  const [allUser, setAllUser] = useState(users);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalopen, setModalopen] = useState(false);
  const [deleteID, setdeleteID] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10); // Set number of items per page
  const IconContainer = ({ children }) => (
    <div className="relative z-0 flex items-center justify-center">
      {children}
    </div>
  );
  useEffect(() => {
    dispatch(getAllUsers());
    setAllUser(users);
    if (error) {
      const errorInterval = setInterval(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      const messageInterval = setInterval(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, error, message]);

  const handleSearch = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    setAllUser(
      users?.filter((p) => p.username?.toLowerCase().includes(searchTerm))
    );
    setSearchQuery(e.target.value);
  };
  const totalPages = Math.ceil(
    (searchQuery ? allUser : users)?.length / itemsPerPage
  );
  const currentUsers = (searchQuery ? allUser : users)?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePagination = (direction) => {
    if (direction === "next" && currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    } else if (direction === "prev" && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Modal close function
  function isClose() {
    setModalopen(false);
  }

  // Handle delete action
  function handleDelete(id) {
    setdeleteID(id);
    if (deleteID) {
      console.log(id);
      setModalopen(true);
    }
  }

  const activeList = searchQuery ? allUser : users;

  return (
    <div className="min-h-screen bg-[#06020e] p-4 sm:p-6 lg:p-8 text-white">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Split Command Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Editorial Hero */}
          <div className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-6 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
            <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
            <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1.5 rounded-2xl border border-dashed border-[#00f2fe]/40 animate-[spin_16s_linear_infinite]" />
                  <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/40 flex items-center justify-center text-[#00f2fe] shadow-[0_0_20px_rgba(0,242,254,0.2)]">
                    <TbBinaryTree className="w-6 h-6" />
                  </div>
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#eaff00] border-2 border-[#06020e] animate-pulse" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                    Income Dashboard
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    Overview of user plan, salary, trade & reward incomes
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex items-end gap-1 h-5">
                <span className="w-1 h-2 rounded-full bg-[#00f2fe] animate-pulse" />
                <span className="w-1 h-5 rounded-full bg-purple-400 animate-pulse [animation-delay:150ms]" />
                <span className="w-1 h-3 rounded-full bg-[#eaff00] animate-pulse [animation-delay:300ms]" />
                <span className="w-1 h-4 rounded-full bg-[#00f2fe] animate-pulse [animation-delay:450ms]" />
              </div>
            </div>
          </div>

          {/* Right Search & Live Count Dock */}
          <div className="lg:col-span-5 relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 p-5 shadow-lg">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00]/70 via-[#00f2fe] to-purple-500" />
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30">
                {activeList?.length || 0}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div>
              <label htmlFor="search" className="sr-only">
                Search
              </label>
              <input
                id="search"
                name="search"
                value={searchQuery}
                onChange={(e) => handleSearch(e)}
                type="text"
                placeholder="Search by username or email..."
                className="w-full px-3.5 py-2.5 bg-[#05010d] border border-purple-500/30 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Display Success or Error Alerts */}
        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error} />}

        {/* Income Stream Cards Matrix */}
        <div className="relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/30 shadow-lg p-4 sm:p-6 space-y-5">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]/70" />

          <div className={`${loading ? "h-[300px] flex items-center justify-center" : ""}`}>
            {loading ? (
              <Loader />
            ) : currentUsers?.length === 0 ? (
              <div className="p-10 text-center text-xs text-slate-400 rounded-xl border border-purple-500/25 bg-[#05010d]">
                No income data found matching your search.
              </div>
            ) : (
              <div className="max-h-[660px] overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
                  {currentUsers?.map((item, index) => (
                    <div
                      key={index}
                      className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#070212] to-[#05010d] border border-purple-500/35 hover:border-[#00f2fe]/60 p-4 sm:p-5 transition-all duration-300 shadow-lg"
                    >
                      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe]/80 via-purple-500/80 to-[#eaff00]/60 opacity-70 group-hover:opacity-100 transition-opacity" />

                      {/* Top Row: User Email + Active Plan + Tree Link */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative shrink-0">
                            <div className="absolute -inset-0.5 rounded-xl border border-dashed border-[#00f2fe]/35 animate-[spin_16s_linear_infinite]" />
                            <div className="relative w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/35 flex items-center justify-center text-[#00f2fe] font-bold text-sm uppercase">
                              {item?.email?.charAt(0) || 'U'}
                            </div>
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white truncate">{item?.email}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Active Plan:</span>
                              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30">
                                {item?.active_plan || '0'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <Link
                          to={`/admin/refferal/${item?.refferal_code}`}
                          className="shrink-0 p-2.5 rounded-xl bg-[#05010d] border border-purple-500/30 hover:border-[#00f2fe]/60 hover:bg-purple-500/15 transition-all"
                        >
                          <IconContainer>
                            <TbBinaryTree
                              className="w-4 h-4 cursor-pointer text-[#00f2fe] hover:scale-110 transition-transform"
                              title="details"
                            />
                          </IconContainer>
                        </Link>
                      </div>

                      {/* Bottom 4-Tile Telemetry Strip */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">Salary</span>
                          <p className="text-xs sm:text-sm font-bold text-white mt-0.5">{item?.total_salary || '0'}</p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">Trade</span>
                          <p className="text-xs sm:text-sm font-bold text-[#00f2fe] mt-0.5">{item?.roi_income_day || 0} / {item?.roi_income || 0}</p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">Level Day / Total</span>
                          <p className="text-xs sm:text-sm font-bold text-[#eaff00] mt-0.5">{item?.level_month_day || 0} / {item?.level_month || 0}</p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">Reward</span>
                          <p className="text-xs sm:text-sm font-bold text-emerald-400 mt-0.5">{item?.reward || '0'}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 border-t border-purple-500/25">
              <button
                onClick={() => handlePagination("prev")}
                disabled={currentPage === 1}
                className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#05010d] text-[#00f2fe] border border-purple-500/35 hover:bg-purple-500/20 hover:border-[#00f2fe]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                Previous
              </button>
              <div className="text-sm font-semibold text-slate-400">
                Page <span className="text-white font-bold">{currentPage}</span> of <span className="text-white font-bold">{totalPages}</span>
              </div>
              <button
                onClick={() => handlePagination("next")}
                disabled={currentPage === totalPages}
                className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#05010d] text-[#00f2fe] border border-purple-500/35 hover:bg-purple-500/20 hover:border-[#00f2fe]/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                Next
              </button>
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {modalopen && (
          <Confirmation
            isClose={isClose}
            deletefunction={deleteUsers}
            id={deleteID}
          />
        )}
      </div>
    </div>
  );
}

