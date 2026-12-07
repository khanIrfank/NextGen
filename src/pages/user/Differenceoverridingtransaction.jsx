import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import Loader from "../../components/common/Loader";
import {
  getAllDifferenceOverridingTransactions,
  clearDifferenceOverridingErrors,
} from "../../redux/rankSlice";
import CyberTransactionLedger from "../../components/user/common/CyberTransactionLedger";

const PAGE_SIZE = 10;

export default function DifferenceOverridingTransactionList() {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const {
    differenceOverridingTransactions,
    differenceOverridingTransactionsLoading,
    differenceOverridingTransactionsError,
  } = useSelector((state) => state.rank);

  useEffect(() => {
    dispatch(getAllDifferenceOverridingTransactions());
    return () => {
      dispatch(clearDifferenceOverridingErrors());
    };
  }, [dispatch]);

  const items = differenceOverridingTransactions || [];

  const filtered = useMemo(() => {
    if (!search.trim()) return items;
    const q = search.toLowerCase();
    return items.filter(
      (t) =>
        String(t.id).includes(q) ||
        String(t.amount).includes(q) ||
        String(t.onamount).includes(q) ||
        String(t.percent).includes(q) ||
        (t.userby_username && t.userby_username.toLowerCase().includes(q)) ||
        (t.userby_fullname && t.userby_fullname.toLowerCase().includes(q))
    );
  }, [items, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageSafe = Math.min(page, totalPages);
  const pageItems = useMemo(() => {
    const start = (pageSafe - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, pageSafe]);

  const totalRevenue = useMemo(
    () => items.reduce((acc, t) => acc + (Number(t.amount) || 0), 0),
    [items]
  );
  const recentPayout = items[0]?.amount ? Number(items[0].amount) : 0;

  const formatCurrency = (val) => {
    const num = Number(val);
    if (isNaN(num)) return "0.00 $";
    return `${num.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} $`;
  };

  const formatDate = (ds) => {
    if (!ds) return "N/A";
    const d = new Date(ds);
    return isNaN(d)
      ? "N/A"
      : d.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
  };

  const TABLE_HEADERS = ["Ref", "Amount", "Type", "On Amount", "Percent", "From User", "Date"];

  return (
    <CyberTransactionLedger
      variant="diff-overriding"
      title="Difference Overriding"
      subtitle="Differential Override Stream"
      userInitials="DO"
      stats={[
        { label: "Total Data", value: items.length, accent: "blue" },
        { label: "Revenue", value: formatCurrency(totalRevenue), accent: "gold" },
        { label: "Recent Payout", value: formatCurrency(recentPayout), accent: "teal" },
        { label: "Filtered", value: filtered.length, accent: "slate" },
      ]}
      searchTerm={search}
      onSearchChange={(val) => { setSearch(val); setPage(1); }}
      searchPlaceholder="Search by ID, User, Amount…"
      headers={TABLE_HEADERS}
      loading={differenceOverridingTransactionsLoading}
      data={pageItems}
      pagination={{
        currentPage: pageSafe,
        totalPages,
        onPrev: () => setPage((p) => Math.max(1, p - 1)),
        onNext: () => setPage((p) => Math.min(totalPages, p + 1)),
        totalFiltered: filtered.length,
      }}
      renderRow={(t, i) => (
        <motion.tr
          key={t.id || i}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ delay: i * 0.02 }}
          className="border-b border-purple-500/10 hover:bg-white/[0.04] transition-all group"
        >
          <td className="px-6 py-4 text-xs font-mono font-bold text-zinc-500 group-hover:text-zinc-300">
            {(pageSafe - 1) * PAGE_SIZE + i + 1}
          </td>
          <td className="px-6 py-4 font-mono text-sm font-black text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]">
            +{formatCurrency(t.amount)}
          </td>
          <td className="px-6 py-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider bg-purple-500/15 text-[#00f2fe] border border-purple-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-pulse" />
              OVERRIDING_BONUS
            </span>
          </td>
          <td className="px-6 py-4 text-xs font-mono font-bold text-zinc-300">
            {formatCurrency(t.onamount)}
          </td>
          <td className="px-6 py-4 font-mono text-sm font-black text-[#eaff00]">
            {t.percent ? `${t.percent}%` : "—"}
          </td>
          <td className="px-6 py-4 text-xs font-mono text-zinc-300 font-semibold">
            {t.userby_fullname || t.userby_username || "N/A"}
          </td>
          <td className="px-6 py-4 text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Clock size={12} className="text-[#00f2fe]" />
              <span>{formatDate(t.createdAt)}</span>
            </div>
          </td>
        </motion.tr>
      )}
    />
  );
}
