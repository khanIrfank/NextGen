import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import {
  getAchieverTransactionsByUserId,
  clearErrors,
  clearMessage,
} from "../../redux/transactionSlice";
import CyberTransactionLedger from "../../components/user/common/CyberTransactionLedger";

export default function AchieverTransactions() {
  const dispatch = useDispatch();

  const { auth } = useSelector((state) => state.auth);
  const { myAchieverTransactions, loading, error, message } = useSelector(
    (state) => state.transaction
  );
  const transaction = myAchieverTransactions;

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const entriesPerPage = 20;

  useEffect(() => {
    if (auth?.id) {
      dispatch(getAchieverTransactionsByUserId({ limit: 1000 }));
    }
  }, [dispatch, auth?.id]);

  useEffect(() => {
    let errorInterval, messageInterval;
    if (error) errorInterval = setInterval(() => dispatch(clearErrors()), 3000);
    if (message) messageInterval = setInterval(() => dispatch(clearMessage()), 3000);
    return () => {
      if (errorInterval) clearInterval(errorInterval);
      if (messageInterval) clearInterval(messageInterval);
    };
  }, [error, message, dispatch]);

  const processedTransactions = useMemo(() => {
    if (!transaction?.length) return [];

    let data = [...transaction].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    if (searchTerm) {
      data = data.filter((item) =>
        Object.values(item).some(
          (v) => v && v.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    return data;
  }, [transaction, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(processedTransactions.length / entriesPerPage));
  const currentTransactions = useMemo(
    () =>
      processedTransactions.slice(
        (currentPage - 1) * entriesPerPage,
        currentPage * entriesPerPage
      ),
    [processedTransactions, currentPage, entriesPerPage]
  );

  const goToNextPage = () => { if (currentPage < totalPages) setCurrentPage((p) => p + 1); };
  const goToPreviousPage = () => { if (currentPage > 1) setCurrentPage((p) => p - 1); };

  const formatCurrency = (value) => {
    if (!value && value !== 0) {
      return "0.00 $";
    }
    const formatted = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    })
      .format(value)
      .replace("$", "");

    return `${formatted} $`;
  };

  const formatDate = (ds) =>
    ds
      ? new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(ds))
      : "";

  const totalRevenue = transaction?.reduce(
    (a, b) => a + (parseFloat(b.amount) || 0),
    0
  );

  const recentPayout =
    transaction?.length > 0
      ? formatCurrency(transaction[0]?.amount)
      : formatCurrency(null);

  const userInitials = auth?.fullname
    ? auth.fullname
      .trim()
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0].toUpperCase())
      .join("")
    : "MW";

  const TABLE_HEADERS = ["Ref", "Amount", "Rank", "Slot Number", "Email", "Date"];

  return (
    <CyberTransactionLedger
      variant="achiever"
      defaultView="grid"
      title="Achiever Transactions"
      subtitle="Rank & Milestone Honors Pool"
      userInitials={userInitials}
      stats={[
        { label: "Total Data", value: transaction?.length || 0, accent: "blue" },
        { label: "Revenue", value: formatCurrency(totalRevenue), accent: "gold" },
        { label: "Recent Payout", value: recentPayout, accent: "teal" },
        { label: "Filtered", value: processedTransactions.length, accent: "slate" },
      ]}
      searchTerm={searchTerm}
      onSearchChange={(val) => { setSearchTerm(val); setCurrentPage(1); }}
      searchPlaceholder="Search by ID, Rank, Email…"
      headers={TABLE_HEADERS}
      loading={loading}
      data={currentTransactions}
      pagination={{
        currentPage,
        totalPages,
        onPrev: goToPreviousPage,
        onNext: goToNextPage,
        totalFiltered: processedTransactions.length,
      }}
      renderCard={(item, index) => (
        <motion.div
          key={item?.id ?? index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.02 }}
          className="relative rounded-3xl bg-gradient-to-br from-[#1b0b38]/95 via-[#0b041c]/95 to-[#06020e]/95 border border-[#eaff00]/35 p-5 overflow-hidden hover:border-[#eaff00]/75 transition-all"
        >
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#eaff00] to-[#00f2fe]" />
          <div className="flex items-center justify-between mb-3">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#eaff00]/15 text-[#eaff00] border border-[#eaff00]/35">
              {item?.rank || "Achiever"} &bull; Slot {item?.slot_number ?? "—"}
            </span>
            <span className="font-mono text-lg font-black text-emerald-400">
              +{formatCurrency(item?.amount)}
            </span>
          </div>
          <p className="text-xs font-mono text-zinc-300 truncate m-0">
            {item?.email || "—"}
          </p>
          <div className="mt-3 pt-2.5 border-t border-purple-500/15 flex items-center justify-between text-[11px] font-mono text-zinc-400">
            <span>#{(currentPage - 1) * entriesPerPage + index + 1}</span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} className="text-[#eaff00]" />
              {formatDate(item?.created_at || item?.createdAt)}
            </span>
          </div>
        </motion.div>
      )}
      renderRow={(item, index) => (
        <motion.tr
          key={item?.id ?? index}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ delay: index * 0.02 }}
          className="border-b border-purple-500/10 hover:bg-white/[0.04] transition-all group"
        >
          <td className="px-6 py-4 text-xs font-mono font-bold text-zinc-500 group-hover:text-zinc-300">
            {(currentPage - 1) * entriesPerPage + index + 1}
          </td>
          <td className="px-6 py-4 font-mono text-sm font-black text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]">
            {`+${formatCurrency(item?.amount)}`}
          </td>
          <td className="px-6 py-4 font-mono text-sm font-black text-[#eaff00]">
            {item?.rank_name || item?.rank_id || "—"}
          </td>
          <td className="px-6 py-4 text-xs font-mono font-bold text-zinc-300">
            {item?.slot_number ?? "—"}
          </td>
          <td className="px-6 py-4 text-xs font-mono text-zinc-300 font-semibold">
            {item?.email || "—"}
          </td>
          <td className="px-6 py-4 text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Clock size={12} className="text-[#00f2fe]" />
              <span>{formatDate(item?.createdAt)}</span>
            </div>
          </td>
        </motion.tr>
      )}
    />
  );
}
