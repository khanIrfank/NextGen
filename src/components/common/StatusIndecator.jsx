import React from 'react';

const StatusIndicator = ({ status, activeText, inactiveText }) => {
  const isActive = status === 'active' || status === 'unblock';
  
  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
      isActive 
        ? 'bg-[var(--color-success-bg)] text-[var(--color-success-text)] border border-[var(--color-success)]/20' 
        : 'bg-[var(--color-error-bg)] text-[var(--color-error-text)] border border-[var(--color-error)]/20'
    }`}>
      <div className={`h-1.5 w-1.5 rounded-full ${
        isActive ? 'bg-[var(--color-success)]' : 'bg-[var(--color-error)]'
      }`} />
      <span>
        {isActive ? activeText : inactiveText}
      </span>
    </div>
  );
};

export default StatusIndicator;
