import React from 'react';
import { Link } from 'react-router-dom';
import { AiFillDelete } from 'react-icons/ai';
import { GrView } from 'react-icons/gr';
import { RiLoginCircleFill } from 'react-icons/ri';
import StatusIndicator from './StatusIndecator';
import WalletActions from './WalletActions';

const UserTableRow = ({ 
  user, 
  index, 
  currentPage, 
  itemsPerPage, 
  onHandleCash, 
  onHandleSession, 
  onHandleDelete,
  variant = 'table'
}) => {
  const serialNumber = (currentPage - 1) * itemsPerPage + index + 1;

  const handleCopyReferralCode = () => {
    navigator.clipboard.writeText(user?.refferal_code || '');
    alert('Copied to clipboard!');
  };

  // ─── Cyber Identity Card Layout ───
  if (variant === 'card') {
    return (
      <div className="group relative flex flex-col justify-between h-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e0524] via-[#070212] to-[#05010d] border border-purple-500/35 hover:border-[#00f2fe]/60 p-4 sm:p-5 transition-all duration-300 shadow-lg">
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe]/80 via-purple-500/80 to-[#eaff00]/60 opacity-70 group-hover:opacity-100 transition-opacity" />

        {/* Header: Avatar + Serial + Email + Referral + Actions */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="relative shrink-0">
              <div className="absolute -inset-0.5 rounded-xl border border-dashed border-[#00f2fe]/35 animate-[spin_16s_linear_infinite]" />
              <div className="relative w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/35 flex items-center justify-center text-[#00f2fe] font-bold text-sm uppercase">
                {user?.email?.charAt(0) || 'U'}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-xs text-slate-400 font-mono">#{serialNumber}</span>
                <button
                  onClick={handleCopyReferralCode}
                  className="text-[#00f2fe] bg-purple-500/15 hover:bg-purple-500/25 border border-[#00f2fe]/30 px-2.5 py-[2px] rounded-full text-[10px] font-semibold transition-all duration-200 shrink-0 cursor-pointer"
                >
                  {user?.refferal_code}
                </button>
              </div>
              <p className="text-sm font-semibold text-white truncate">{user?.email}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button 
              onClick={() => onHandleSession(user)}
              className="text-[#00f2fe] hover:text-white bg-purple-500/15 hover:bg-purple-500/30 border border-[#00f2fe]/30 transition-all p-2 rounded-xl cursor-pointer"
            >
              <RiLoginCircleFill className="w-4 h-4" />
            </button>
            <Link 
              to={`/admin/check/profile/${user?.id}`}
              className="text-[#eaff00] hover:text-white bg-amber-500/10 hover:bg-amber-500/25 border border-[#eaff00]/30 transition-all p-2 rounded-xl"
            >
              <GrView className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Info Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 rounded-xl bg-[#05010d]/90 border border-purple-500/25 p-3">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">Package</span>
            <p className="text-xs sm:text-sm font-semibold text-white truncate mt-0.5">{user?.active_plan}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">Direct Income</span>
            <p className="text-xs sm:text-sm font-bold text-[#00f2fe] mt-0.5">{user?.direct_income}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">ROI</span>
            <p className="text-xs sm:text-sm font-bold text-[#eaff00] mt-0.5">{user?.roi_income}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">Account Status</span>
            <StatusIndicator status={user?.status} activeText="Unblocked" inactiveText="Blocked" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">Package Status</span>
            <StatusIndicator status={user?.is_active} activeText="Activated" inactiveText="Not Activated" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">Created at</span>
            <p className="text-xs text-slate-300 mt-0.5">{new Date(user?.created_at).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    );
  }

  // ─── Desktop Table Row Layout ───
  return (
    <tr className="hover:bg-[var(--color-primary-light)]/40 transition-all duration-300 group">
      <td className="px-4 py-3 text-center whitespace-nowrap">
        <span className="text-sm text-[var(--color-muted)] font-mono">#{serialNumber}</span>
      </td>
      
      <td className="px-4 py-3 text-left">
        <div className="justify-center items-center gap-x-4">
          <div className="w-full text-sm font-medium text-[var(--color-ink)] leading-6 truncate">
            {user?.email}
            <button
              onClick={handleCopyReferralCode}
              className="focus:outline-none text-[var(--color-primary-dark)] bg-[var(--color-primary-light)] border border-[var(--color-primary)]/30 ml-2 px-3 py-[2px] rounded-full text-[10px] font-medium transition-all duration-300"
            >
              {user?.refferal_code}
            </button>
          </div>
        </div>
      </td>

      {/* <td className="px-4 py-3">
        <WalletActions
          balance={user?.business}
          onCredit={() => onHandleCash('credit', user)}
          onDebit={() => onHandleCash('debit', user)}
        />
      </td> */}

      <td className="px-4 py-3 text-center whitespace-nowrap">
        <span className="text-sm font-semibold text-[var(--color-ink)]">{user?.active_plan}</span>
      </td>

      <td className="px-4 py-3 text-center whitespace-nowrap">
        <div className="flex justify-center">
          <StatusIndicator
            status={user?.status}
            activeText="Unblocked"
            inactiveText="Blocked"
          />
        </div>
      </td>

      <td className="px-4 py-3 text-center whitespace-nowrap">
        <div className="flex justify-center">
          <StatusIndicator
            status={user?.is_active}
            activeText="Activated"
            inactiveText="Not Activated"
          />
        </div>
      </td>

      <td className="px-4 py-3 text-center whitespace-nowrap">
        <span className="text-sm font-semibold text-[var(--color-ink)]">{user?.direct_income}</span>
      </td>

      <td className="px-4 py-3 text-center whitespace-nowrap">
        <span className="text-sm font-semibold text-[var(--color-ink)]">{user?.roi_income}</span>
      </td>

      <td className="px-4 py-3 text-center whitespace-nowrap">
        <span className="text-xs text-[var(--color-muted)]">
          {new Date(user?.created_at).toLocaleDateString()}
        </span>
      </td>

      <td className="px-4 py-3 text-center whitespace-nowrap">
        <div className="flex items-center justify-center gap-3">
          <button 
            onClick={() => onHandleSession(user)}
            className="text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] transition-colors p-1 rounded-lg hover:bg-[var(--color-primary-light)]"
          >
            <RiLoginCircleFill className="w-4 h-4" />
          </button>
          <Link 
            to={`/admin/check/profile/${user?.id}`}
            className="text-[var(--color-primary-dark)] transition-colors p-1 rounded-lg hover:bg-[var(--color-primary-light)]"
          >
            <GrView className="w-4 h-4" />
          </Link>
        </div>
      </td>
    </tr>
  );
};

export default UserTableRow;

