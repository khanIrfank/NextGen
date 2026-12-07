import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import {
  getAllDifferenceReferralTransactions,
  clearDifferenceReferralErrors,
} from "../../redux/rankSlice";
import CyberTransactionLedger from "../../components/user/common/CyberTransactionLedger";

const PAGE_SIZE = 10;

export default function DifferenceReferralTransactionList() {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const {
    differenceReferralTransactions,
    differenceReferralTransactionsLoading,
    differenceReferralTransactionsError,
  } = useSelector((state) => state.rank);

  useEffect(() => {
    dispatch(getAllDifferenceReferralTransactions());
    return () => {
      dispatch(clearDifferenceReferralErrors());
    };
  }, [dispatch]);

  const filtered = useMemo(() => {
    if (!differenceReferralTransactions) return [];
    if (!search.trim()) return differenceReferralTransactions;
    const q = search.toLowerCase();
    return differenceReferralTransactions.filter(
      (t) =>
        String(t.id).includes(q) ||
        String(t.amount).includes(q) ||
        String(t.level).includes(q) ||
        (t.type && t.type.toLowerCase().includes(q)) ||
        (t.source_username && t.source_username.toLowerCase().includes(q)) ||
        (t.source_fullname && t.source_fullname.toLowerCase().includes(q))
    );
  }, [differenceReferralTransactions, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const formatCurrency = (val) => {
    const num = Number(val);
    if (isNaN(num)) return "0.00";
    return num.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const d = new Date(dateStr);
    return isNaN(d)
      ? "N/A"
      : d.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
  };

  const totalRevenue = useMemo(() => {
    if (!differenceReferralTransactions) return 0;
    return differenceReferralTransactions.reduce(
      (acc, t) => acc + (Number(t.amount) || 0),
      0
    );
  }, [differenceReferralTransactions]);

  const recentPayout = useMemo(() => {
    if (!differenceReferralTransactions || !differenceReferralTransactions.length)
      return 0;
    return Number(differenceReferralTransactions[0]?.amount) || 0;
  }, [differenceReferralTransactions]);

  const TABLE_HEADERS = ["Ref", "Amount", "Type", "Level", "Percent", "From User", "Date"];

  return (
    <CyberTransactionLedger
      variant="diff-referral"
      defaultView="grid"
      title="Difference Referral"
      subtitle="Level 2+ Upline Bonus Stream"
      userInitials="DR"
      stats={[
        { label: "Total Data", value: differenceReferralTransactions?.length || 0, accent: "blue" },
        { label: "Revenue", value: `${formatCurrency(totalRevenue)} $`, accent: "gold" },
        { label: "Recent Payout", value: `${formatCurrency(recentPayout)} $`, accent: "teal" },
        { label: "Filtered", value: filtered.length, accent: "slate" },
      ]}
      searchTerm={search}
      onSearchChange={(val) => { setSearch(val); setPage(1); }}
      searchPlaceholder="Search by ID, Amount, User..."
      headers={TABLE_HEADERS}
      loading={differenceReferralTransactionsLoading}
      data={pageData}
      pagination={{
        currentPage: page,
        totalPages,
        onPrev: () => setPage((p) => Math.max(1, p - 1)),
        onNext: () => setPage((p) => Math.min(totalPages, p + 1)),
        totalFiltered: filtered.length,
      }}
      renderCard={(t, idx) => (
        <motion.div
          key={t.id || idx}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.02 }}
          className="relative rounded-2xl bg-[#0b041c]/95 border border-[#00f2fe]/25 p-5 overflow-hidden hover:border-[#00f2fe]/60 transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#00f2fe]/15 text-[#00f2fe] border border-[#00f2fe]/30">
              L{t.level} &bull; {t.percent}%
            </span>
            <span className="font-mono text-lg font-black text-emerald-400">
              +{formatCurrency(t.amount)} $
            </span>
          </div>
          <p className="text-xs font-mono text-white font-bold truncate m-0">
            {t.source_fullname || t.source_username || "N/A"}
          </p>
          <p className="text-[10px] font-mono text-zinc-400 uppercase mt-1 m-0">
            {t.type || "difference_referral"}
          </p>
          <div className="mt-3 pt-2.5 border-t border-purple-500/15 flex items-center justify-between text-[11px] font-mono text-zinc-400">
            <span>#{(page - 1) * PAGE_SIZE + idx + 1}</span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} className="text-[#00f2fe]" />
              {formatDate(t.created_at)}
            </span>
          </div>
        </motion.div>
      )}
      renderRow={(t, idx) => (
        <motion.tr
          key={t.id || idx}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ delay: idx * 0.02 }}
          className="border-b border-purple-500/10 hover:bg-white/[0.04] transition-all group"
        >
          <td className="px-6 py-4 text-xs font-mono font-bold text-zinc-500 group-hover:text-zinc-300">
            {(page - 1) * PAGE_SIZE + idx + 1}
          </td>
          <td className="px-6 py-4 font-mono text-sm font-black text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]">
            +{formatCurrency(t.amount)} $
          </td>
          <td className="px-6 py-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider bg-purple-500/15 text-[#00f2fe] border border-purple-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-pulse" />
              {t.type || "difference_referral"}
            </span>
          </td>
          <td className="px-6 py-4 text-xs font-mono font-bold text-zinc-300">
            {t.level}
          </td>
          <td className="px-6 py-4 font-mono text-sm font-black text-[#eaff00]">
            {t.percent}%
          </td>
          <td className="px-6 py-4 text-xs font-mono text-zinc-300 font-semibold">
            {t.source_fullname || t.source_username || "N/A"}
          </td>
          <td className="px-6 py-4 text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Clock size={12} className="text-[#00f2fe]" />
              <span>{formatDate(t.created_at)}</span>
            </div>
          </td>
        </motion.tr>
      )}
    />
  );
}
