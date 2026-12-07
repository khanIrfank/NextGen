import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import {
  getRewardTransactionsByUserId,
  clearErrors,
  clearMessage,
} from "../../redux/transactionSlice";
import CyberTransactionLedger from "../../components/user/common/CyberTransactionLedger";

export default function RewardTransaction() {
  const dispatch = useDispatch();

  const { auth } = useSelector((state) => state.auth);
  const { myRewardTransactions, loading, error, message } = useSelector(
    (state) => state.transaction
  );
  const transaction = myRewardTransactions;

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const entriesPerPage = 20;

  useEffect(() => {
    if (auth?.id) {
      dispatch(getRewardTransactionsByUserId({ limit: 1000 }));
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

  const TABLE_HEADERS = ["Ref", "Amount", "Date"];

  return (
    <CyberTransactionLedger
      variant="reward"
      defaultView="grid"
      title="Activity Reward"
      subtitle="Milestone & Activity Reward Stream"
      userInitials={userInitials}
      stats={[
        { label: "Total Data", value: transaction?.length || 0, accent: "blue" },
        { label: "Revenue", value: formatCurrency(totalRevenue), accent: "gold" },
        { label: "Recent Payout", value: recentPayout, accent: "teal" },
        { label: "Filtered", value: processedTransactions.length, accent: "slate" },
      ]}
      searchTerm={searchTerm}
      onSearchChange={(val) => { setSearchTerm(val); setCurrentPage(1); }}
      searchPlaceholder="Search by ID, Amount…"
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
          className="relative rounded-3xl bg-gradient-to-br from-emerald-950/35 via-[#0b041c]/95 to-[#06020e]/95 border border-emerald-500/35 p-5 text-center overflow-hidden hover:border-[#eaff00]/60 transition-all"
        >
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 block">
            Ref #{(currentPage - 1) * entriesPerPage + index + 1}
          </span>
          <p className="font-mono text-2xl sm:text-3xl font-black text-[#eaff00] my-3">
            +{formatCurrency(item?.amount)}
          </p>
          <div className="pt-2.5 border-t border-emerald-500/20 flex items-center justify-center gap-1.5 text-xs font-mono text-emerald-300">
            <Clock size={12} />
            <span>{formatDate(item?.created_at || item?.createdAt)}</span>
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
