import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllTickets } from "../../../redux/ticketSlice";
import { Link } from "react-router-dom";
const TicketsTable = () => {
  const dispatch = useDispatch();
  const { tickets, loading, error } = useSelector((state) => state.tickets);

  const [filteredTickets, setFilteredTickets] = useState(tickets);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [dateFilter, setDateFilter] = useState({ start: "", end: "" });

  useEffect(() => {
    dispatch(fetchAllTickets());
  }, [dispatch]);

  useEffect(() => {
    let filtered = [...tickets];

    // Filter by search term (username or email)
    if (searchTerm) {
      filtered = filtered.filter(
        (ticket) =>
          (ticket.creator.username &&
            ticket.creator.username
              .toLowerCase()
              .includes(searchTerm.toLowerCase())) ||
          (ticket.creator.email &&
            ticket.creator.email
              .toLowerCase()
              .includes(searchTerm.toLowerCase()))
      );
    }

    // Filter by status
    if (statusFilter) {
      filtered = filtered.filter((ticket) => ticket.status === statusFilter);
    }

    // Filter by priority
    if (priorityFilter) {
      filtered = filtered.filter(
        (ticket) => ticket.priority === priorityFilter
      );
    }

    // Filter by date range
    if (dateFilter.start && dateFilter.end) {
      const startDate = new Date(dateFilter.start);
      const endDate = new Date(dateFilter.end);
      filtered = filtered.filter(
        (ticket) =>
          new Date(ticket.created_at) >= startDate &&
          new Date(ticket.created_at) <= endDate
      );
    }

    setFilteredTickets(filtered);
  }, [tickets, searchTerm, statusFilter, priorityFilter, dateFilter]);

  if (loading) return (
    <div className="min-h-screen bg-[var(--color-abyss)] flex items-center justify-center p-4">
      <div className="flex flex-col items-center gap-3 bg-[var(--color-navy)] px-8 py-6 rounded-2xl border border-[var(--color-navy-light)] shadow-sm">
        <div className="w-10 h-10 border-3 border-[var(--color-primary)] border-t-[var(--color-primary-dark)] rounded-full animate-spin"></div>
        <p className="text-[var(--color-ink)] font-semibold text-sm">Loading tickets...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-[var(--color-abyss)] flex items-center justify-center p-4">
      <div className="bg-[var(--color-navy)] rounded-2xl border border-[var(--color-navy-light)] p-6 max-w-md w-full text-center shadow-sm">
        <p className="text-[var(--color-error-text)] font-semibold text-sm mb-4">Error loading tickets: {error}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--color-abyss)] p-4 sm:p-6 lg:p-8 space-y-6 text-[var(--color-ink)]">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--color-ink)]">Ticket List</h1>
          <p className="text-[var(--color-muted)] text-sm mt-0.5">Manage user support tickets and inquiries</p>
        </div>

        {/* Search Bar and Filters */}
        <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-5 shadow-sm">
          <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              {/* Search Bar */}
              <input
                type="text"
                className="px-3.5 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-sm text-[var(--color-ink)] placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] flex-1"
                placeholder="Search by username or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {/* Status Filter */}
              <select
                className="px-3.5 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-primary)] cursor-pointer"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="" className="bg-[var(--color-abyss)] text-[var(--color-ink)]">All Status</option>
                <option value="open" className="bg-[var(--color-abyss)] text-[var(--color-success-text)]">Open</option>
                <option value="in-progress" className="bg-[var(--color-abyss)] text-[var(--color-warning-text)]">In-progress</option>
                <option value="resolved" className="bg-[var(--color-abyss)] text-[#00f2fe]">Resolved</option>
                <option value="closed" className="bg-[var(--color-abyss)] text-[var(--color-error-text)]">Closed</option>
              </select>

              {/* Priority Filter */}
              <select
                className="px-3.5 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-primary)] cursor-pointer"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="" className="bg-[var(--color-abyss)] text-[var(--color-ink)]">All Priority</option>
                <option value="low" className="bg-[var(--color-abyss)] text-[var(--color-success-text)]">Low</option>
                <option value="medium" className="bg-[var(--color-abyss)] text-[var(--color-warning-text)]">Medium</option>
                <option value="high" className="bg-[var(--color-abyss)] text-[var(--color-error-text)]">High</option>
              </select>
            </div>

            {/* Date Filter */}
            <div className="flex items-center gap-2">
              <input
                type="date"
                className="px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-primary)]"
                value={dateFilter.start}
                onChange={(e) => setDateFilter({ ...dateFilter, start: e.target.value })}
              />
              <span className="text-xs text-[var(--color-muted)] font-semibold">to</span>
              <input
                type="date"
                className="px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-primary)]"
                value={dateFilter.end}
                onChange={(e) => setDateFilter({ ...dateFilter, end: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Tickets Display */}
        {!loading && !error && filteredTickets?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTickets.map((ticket, index) => (
              <div
                key={ticket.ticket_id}
                className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-5 shadow-sm hover:-translate-y-0.5 transition-all relative space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--color-navy-light)] pb-3">
                    <span className="text-xs font-mono font-bold text-[#00f2fe] px-2.5 py-1 bg-purple-500/15 rounded-lg border border-[var(--color-primary)]/30">
                      #{index + 1}
                    </span>
                    <span
                      className={`px-2.5 py-1 text-xs font-bold rounded-full border ${
                        ticket.status === "open"
                          ? "bg-[var(--color-success-bg)] text-[var(--color-success-text)] border-[var(--color-success)]/30"
                          : ticket.status === "in-progress"
                          ? "bg-[var(--color-warning-bg)] text-[var(--color-warning-text)] border-[var(--color-warning)]/30"
                          : ticket.status === "resolved"
                          ? "bg-purple-500/15 text-[#00f2fe] border-[var(--color-primary)]/30"
                          : "bg-[var(--color-error-bg)] text-[var(--color-error-text)] border-[var(--color-error)]/30"
                      }`}
                    >
                      {ticket.status}
                    </span>
                  </div>

                  <h2 className="text-base font-bold text-[var(--color-ink)] line-clamp-1">
                    {ticket.subject}
                  </h2>

                  <p className="text-xs text-[var(--color-muted)] line-clamp-2">
                    <span className="font-semibold text-[var(--color-ink)]">Description:</span>{" "}
                    {ticket.description}
                  </p>

                  <div className="flex justify-between items-center text-xs pt-1">
                    <span className="text-[var(--color-muted)] font-medium">
                      Priority:{" "}
                      <span
                        className={`font-bold ${
                          ticket.priority === "low"
                            ? "text-[var(--color-success-text)]"
                            : ticket.priority === "medium"
                            ? "text-[var(--color-warning-text)]"
                            : "text-[var(--color-error-text)]"
                        }`}
                      >
                        {ticket.priority}
                      </span>
                    </span>
                    <span className="text-[var(--color-muted)]">
                      Creator: <span className="font-semibold text-[var(--color-ink)]">{ticket.creator?.username || "Unknown"}</span>
                    </span>
                  </div>

                  <p className="text-xs text-[var(--color-muted)]">
                    Created At: <span className="font-medium text-[var(--color-ink)]">{new Date(ticket.created_at).toLocaleString()}</span>
                  </p>
                </div>

                {/* View Details Button */}
                <div className="pt-2 border-t border-[var(--color-navy-light)]">
                  <Link
                    to={`/admin/ticket/${ticket.ticket_id}`}
                    className="w-full text-center block bg-purple-500/15 hover:bg-purple-500/15/80 text-[#00f2fe] font-bold text-xs py-2 px-3 rounded-xl border border-[var(--color-primary)]/30 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !loading && (
            <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] p-8 text-center shadow-sm">
              <p className="text-sm font-semibold text-[var(--color-muted)]">No tickets available matching your criteria.</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default TicketsTable;

