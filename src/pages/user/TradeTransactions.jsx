import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock } from "lucide-react";
import {
  getTransactionById,
  clearErrors,
  clearMessage,
} from "../../redux/transactionSlice";
import CyberTransactionLedger from "../../components/user/common/CyberTransactionLedger";

export default function TradeTransactions() {
  const table_name = "roi_transaction";
  const dispatch = useDispatch();

  const { auth } = useSelector((state) => state.auth);
  const { transaction, loading, error, message } = useSelector(
    (state) => state.transaction
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const entriesPerPage = 20;

  useEffect(() => {
    if (table_name && auth?.id) {
      dispatch(getTransactionById({ table_name, user_id: auth.id }));
    }
  }, [dispatch, table_name, auth?.id]);

  useEffect(() => {
    let errorInterval, messageInterval;
    if (error) errorInterval = setInterval(() => dispatch(clearErrors()), 3000);
    if (message) messageInterval = setInterval(() => dispatch(clearMessage()), 3000);
    return () => {
      if (errorInterval) clearInterval(errorInterval);
      if (messageInterval) clearInterval(messageInterval);
    };
  }, [error, message, dispatch]);

  const transactionTypes = useMemo(() => {
    if (!transaction?.length) return [];
    const types = new Set();
    transaction.forEach((item) => {
      const type =
        table_name === "invest_level_transaction"
          ? item?.type
          : table_name.split("_")[0];
      if (type) types.add(type.toLowerCase());
    });
    return Array.from(types);
  }, [transaction, table_name]);

  const processedTransactions = useMemo(() => {
    if (!transaction?.length) return [];

    let data = [...transaction].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    if (activeTab !== "all") {
      data = data.filter((item) => {
        const itemType =
          table_name === "invest_level_transaction"
            ? item?.type
            : table_name.split("_")[0];
        return itemType?.toLowerCase() === activeTab.toLowerCase();
      });
    }

    if (searchTerm) {
      data = data.filter((item) =>
        Object.values(item).some(
          (v) => v && v.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    return data;
  }, [transaction, activeTab, searchTerm, table_name]);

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
      currency: "USD"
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

  const totalRevenue = transaction
    ?.filter((i) => i.tr_type === "credit")
    .reduce((a, b) => a + (parseFloat(b.amount) || 0), 0);

  const recentPayout =
    transaction?.length > 0
      ? formatCurrency(transaction[transaction.length - 1]?.amount)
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

  const TABLE_HEADERS = ["Ref", "Amount", "Status", "Principle", "ROI", "Handler", "Date"];

  return (
    <CyberTransactionLedger
      variant="roi"
      title="ROI Ledger"
      subtitle="Live Transaction Stream"
      userInitials={userInitials}
      stats={[
        { label: "Total Data", value: transaction?.length || 0, accent: "blue" },
        { label: "Revenue", value: formatCurrency(totalRevenue), accent: "gold" },
        { label: "Recent Payout", value: recentPayout, accent: "teal" },
        { label: "Filtered", value: processedTransactions.length, accent: "slate" },
      ]}
      tabs={transactionTypes.length > 1 ? ["all", ...transactionTypes] : []}
      activeTab={activeTab}
      onTabChange={(tab) => { setActiveTab(tab); setCurrentPage(1); }}
      searchTerm={searchTerm}
      onSearchChange={(val) => { setSearchTerm(val); setCurrentPage(1); }}
      searchPlaceholder="Search by Ref, Amount..."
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
      renderRow={(item, index) => (
        <motion.tr
          key={index}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ delay: index * 0.02 }}
          className="border-b border-purple-500/10 hover:bg-white/[0.04] transition-all group"
        >
          <td className="px-6 py-4 text-xs font-mono font-bold text-zinc-500 group-hover:text-zinc-300">
            {(currentPage - 1) * entriesPerPage + index + 1}
          </td>
          <td
            className={`px-6 py-4 font-mono text-sm font-black ${
              item.tr_type === "debit"
                ? "text-rose-400"
                : "text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]"
            }`}
          >
            {item.tr_type === "debit"
              ? `-${formatCurrency(item?.amount)}`
              : `+${formatCurrency(item?.amount)}`}
          </td>
          <td className="px-6 py-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider bg-purple-500/15 text-[#00f2fe] border border-purple-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-pulse" />
              ROI Stream
            </span>
          </td>
          <td className="px-6 py-4 text-xs font-mono font-bold text-zinc-300">
            {formatCurrency(item?.onamount)}
          </td>
          <td className="px-6 py-4 font-mono text-sm font-black text-[#eaff00]">
            {item?.percent}%
          </td>
          <td className="px-6 py-4 text-xs font-mono text-zinc-400">
            {item.transaction_by}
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
