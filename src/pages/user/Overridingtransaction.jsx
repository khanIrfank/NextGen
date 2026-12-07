import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import {
  getOverridingTransactionsByUserId,
  clearErrors,
  clearMessage,
} from "../../redux/transactionSlice";
import CyberTransactionLedger from "../../components/user/common/CyberTransactionLedger";

export default function OverridingTransaction() {
  const dispatch = useDispatch();

  const { auth } = useSelector((state) => state.auth);
  const { myOverridingTransactions, loading, error, message } = useSelector(
    (state) => state.transaction
  );
  const transaction = myOverridingTransactions;

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const entriesPerPage = 20;

  useEffect(() => {
    if (auth?.id) {
      dispatch(getOverridingTransactionsByUserId({ limit: 1000 }));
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

  const transactionTypes = useMemo(() => {
    if (!transaction?.length) return [];
    const types = new Set();
    transaction.forEach((item) => {
      const type = item?.type;
      if (type) types.add(type.toLowerCase());
    });
    return Array.from(types);
  }, [transaction]);

  const processedTransactions = useMemo(() => {
    if (!transaction?.length) return [];

    let data = [...transaction].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    if (activeTab !== "all") {
      data = data.filter((item) => item?.type?.toLowerCase() === activeTab.toLowerCase());
    }

    if (searchTerm) {
      data = data.filter((item) =>
        Object.values(item).some(
          (v) => v && v.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    return data;
  }, [transaction, activeTab, searchTerm]);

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

  const TABLE_HEADERS = ["Ref", "Amount", "Percent", "On Amount", "From User", "Date"];

  return (
    <CyberTransactionLedger
      variant="overriding"
      title="Overriding Ledger"
      subtitle="Team Override Stream"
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
      searchPlaceholder="Search by ID, User, Amount…"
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
            {item?.percent ? `${item.percent}%` : "—"}
          </td>
          <td className="px-6 py-4 text-xs font-mono font-bold text-zinc-300">
            {formatCurrency(item?.onamount)}
          </td>
          <td className="px-6 py-4 text-xs font-mono text-zinc-300 font-semibold">
            {item?.email || item?.fullname || item?.username || "—"}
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
