import { useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useDispatch } from "react-redux";
import { TriangleAlert, X } from "lucide-react";
import toast from "react-hot-toast";
import { claimReject, claimStatus } from "../../redux/withdrawalSlice";

export default function Manual({
  open,
  setOpen,
  manual,
  setManual,
  withdrawsId,
  setWithdrawalId,
  type,
  fetchData,
}) {
  const [reason, setReason] = useState("");
  const [txnHash, setTxnHash] = useState("");

  const dispatch = useDispatch();
  const handleClose = () => {
    setOpen(false);
  };

  const handleManual = async () => {
    try {
      const result = await dispatch(
        claimStatus({
          values: {
            type,
            ids: withdrawsId,
            status: manual,
            reason: reason,
            txn_hash: txnHash,
          },
        }),
      );
      toast.success(
        manual === "approved"
          ? "Approved successfull"
          : "Rejected Successfully",
        { position: "top-center" },
      );
      setWithdrawalId([]);
      setOpen(false);
      fetchData();
    } catch (error) {
      toast.error(error?.error || "Error occurred");
    }
  };

  return (
    <Dialog open={open} onClose={setOpen} className="relative z-10">
      <DialogBackdrop
        transition
        className="fixed inset-0  backdrop-blur-sm transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex items-end justify-center p-4 mt-48 text-center lg:min-h-full lg:mt-0 sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="relative transform overflow-hidden rounded-[2rem] bg-[var(--color-surface)] border border-[var(--color-primary)]/25 text-[var(--color-ink)] shadow-2xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-md data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[var(--color-primary)]/10">
              <div className="flex items-center gap-3">
                {/* <Trash className="w-5 h-5 text-[var(--color-error)]" /> */}
                <DialogTitle
                  as="h3"
                  className="text-lg font-black uppercase tracking-wider font-['Rajdhani',sans-serif] text-[var(--color-ink)]"
                >
                  Confirm Delete
                </DialogTitle>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-[var(--color-text-secondary)]/50 hover:bg-[var(--color-ink)] hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            {/* <div className="mt-4 mb-4">
              <p className="text-sm font-semibold text-[var(--color-text-secondary)]">
                Are you sure you want to Reject?
              </p>
            </div> */}

            <div className="mt-4 mb-4">
              <p className="text-sm font-semibold text-[var(--color-text-secondary)] mb-2 ">
                Enter the note
              </p>
              <input
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                type="text"
                placeholder="note.."
                className="pl-9 pr-4 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm w-full sm:w-64"
              />
            </div>

            <div className="mt-4 mb-4">
              <p className="text-sm font-semibold text-[var(--color-text-secondary)] mb-2 ">
                Enter the transaction hash
              </p>
              <input
                value={txnHash}
                onChange={(e) => setTxnHash(e.target.value)}
                type="text"
                placeholder="txn hash 0x..."
                className="pl-9 pr-4 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-xl text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm w-full sm:w-64"
              />
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 p-4 border-t border-[var(--color-primary)]/10 bg-[var(--color-bg)]/40">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] bg-[var(--color-bg)] border border-[var(--color-primary)]/15 rounded-xl hover:bg-[var(--color-surface)] transition cursor-pointer"
              >
                Go back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (reason.length === 0 || txnHash.length < 64)
                    return toast.error(
                      txnHash.length < 64
                        ? "Enter the real transaction hash"
                        : "Enter the reason of rejection",
                      {
                        position: "top-center",
                      },
                    );
                  handleManual();
                }}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[var(--color-error)] border border-[var(--color-error)] rounded-xl hover:bg-[var(--color-error)] transition cursor-pointer"
              >
                {manual === "approved" ? "Approve" : "Reject"}
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
