import { FaArrowAltCircleUp, FaArrowCircleDown } from 'react-icons/fa';
import ActionButton from './ActionButton';

const WalletActions = ({ balance, onCredit, onDebit }) => {
  return (
    <div className="flex justify-between items-center gap-2">
      <ActionButton
        onClick={onCredit}
        icon={FaArrowAltCircleUp}
        className="bg-[var(--color-success-bg)] text-[var(--color-success-text)] hover:bg-[var(--color-success-bg)]/80 border border-[var(--color-success)]/30"
      />
      <div className="text-[var(--color-ink)] font-semibold text-sm">${balance}</div>
      <ActionButton
        onClick={onDebit}
        icon={FaArrowCircleDown}
        className="bg-[var(--color-error-bg)] text-[var(--color-error-text)] hover:bg-[var(--color-error-bg)]/80 border border-[var(--color-error)]/30"
      />
    </div>
  );
};

export default WalletActions;
