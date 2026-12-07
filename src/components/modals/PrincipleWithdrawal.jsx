import {
  getAllWithdrawalByid,
  roiConfirm,
  roiRaw,
  WithdrawalPrinciple,
} from "../../redux/withdrawalSlice";
import {
  sendOTP,
  verifyOTP,
  clearOtpErrors,
  clearOtpMessage,
} from "../../redux/otpSlice";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Spinner from "../common/Spinner";
import { getMyProfile } from "../../redux/userSlice";
import api from "../../api/axiosInstance";
import { selectUser } from "../../redux/authSlice";
import { ethers } from "ethers";
import { useAppKitProvider } from "@reown/appkit/react";
import toast from "react-hot-toast";
import MiracleWorldLoader from "../common/LoaderModal";

export default function PrincipleWithdrawal({ openModel, modelClose }) {
  const dispatch = useDispatch();

  const auth = useSelector(selectUser);
  const { myprofile: singleuser } = useSelector((state) => state.users);
  const { singleWithdrawal } = useSelector((state) => state.allwithdrawal);

  const { walletProvider } = useAppKitProvider("eip155");
  const [principleLoader, setprincipleLoader] = useState(false);

  const [isOTPRequested, setIsOTPRequested] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [bep20Address, setBep20Address] = useState("");
  const [agreeToBep20, setAgreeToBep20] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [hasPendingPrincipleWithdrawal, setHasPendingPrincipleWithdrawal] =
    useState(false);

  const [principleAmount, setPrincipleAmount] = useState(0);
  const [daysRemaining, setDaysRemaining] = useState(null);
  const [canWithdraw, setCanWithdraw] = useState(false);
  const [displayAmount, setDispalyAmount] = useState("");
  const [withdrawalInfo, setWithdrawalInfo] = useState(null);
  const [lockDuration, setLockDuration] = useState(null);
  const [alreadyWithdrawnThixsonth, setAlreadyWithdrawnThixsonth] =
    useState(false);
  const [nextAvailableDate, setNextAvailableDate] = useState(null);

  const fetchPrincipleAmount = async () => {
    try {
      const res = await api.get(`/withdrawalrequest/principle/info`);
      const data = res.data;

      if (data?.success) {
        setPrincipleAmount(Number(data.principleAmount || 0));
        setCanWithdraw(true);
        setDaysRemaining(null);
        setWithdrawalInfo(data);
        setAlreadyWithdrawnThixsonth(Boolean(data.alreadyWithdrawnThixsonth));
        setNextAvailableDate(data.nextAvailableDate || null);
      }
    } catch (err) {
      const errData = err?.response?.data;
      if (errData?.daysRemaining) {
        setDaysRemaining(errData.daysRemaining);
        setCanWithdraw(true);
      }
      if (errData?.duration) {
        setLockDuration(errData.duration);
      }
      console.log("Principle info error:", errData?.message || err.message);
    }
  };

  useEffect(() => {
    if (singleuser) {
      const walletAddress =
        singleuser?.wallet_address || singleuser?.bep20 || "";
      if (walletAddress) setBep20Address(walletAddress);
    }
  }, [singleuser]);

  useEffect(() => {
    if (Array.isArray(singleWithdrawal)) {
      const pendingExists = singleWithdrawal.some(
        (w) => w.status === "pending" && w.type === "principle",
      );
      setHasPendingPrincipleWithdrawal(pendingExists);
    }
  }, [singleWithdrawal]);

  useEffect(() => {
    dispatch(getMyProfile());
    dispatch(getAllWithdrawalByid());

    if (auth?.id) {
      fetchPrincipleAmount();
    }
  }, [dispatch, auth?.id]);

  // Keep the displayed/submitted amount in sync with the backend-computed
  // principleAmount — this field is read-only (disabled below) so the
  // only source of truth for it is the API response, never user input.
  useEffect(() => {
    setDispalyAmount(principleAmount ? String(principleAmount) : "");
  }, [principleAmount]);

  useEffect(() => {
    if (error) {
      const t = setTimeout(() => setError(""), 4000);
      return () => clearTimeout(t);
    }
  }, [error]);

  const handleOTPChange = (e) => setOtp(e.target.value);
  const handleBep20Change = (e) => setBep20Address(e.target.value);
  const handleCheckboxChange = (e) => setAgreeToBep20(e.target.checked);

  const requestOTP = async () => {
    if (hasPendingPrincipleWithdrawal) {
      alert("⚠️ You have a pending principle withdrawal request.");
      return;
    }

    if (alreadyWithdrawnThixsonth) {
      alert("⚠️ You have already withdrawn principle this month.");
      return;
    }

    if (!canWithdraw) {
      setError(`You cannot withdraw yet. ${daysRemaining} days remaining.`);
      return;
    }

    if (!bep20Address) {
      setError("Please enter your BEP20 address");
      return;
    }

    if (!agreeToBep20) {
      setError("Please confirm your BEP20 address");
      return;
    }

    if (!acknowledged) {
      setError("Please acknowledge the withdrawal conditions");
      return;
    }

    const emailToUse = singleuser?.email || auth?.email;
    if (!emailToUse) {
      setError("Email not found. Please refresh and try again.");
      return;
    }

    if (!auth?.id) {
      setError("User ID not found. Please login again.");
      return;
    }

    dispatch(sendOTP({ userId: auth.id, email: emailToUse }));
    setIsOTPRequested(true);
    setError("");
  };

  const verifyAndSubmit = async (e) => {
    e.preventDefault();

    if (!auth?.id) {
      setError("User session expired. Please login again.");
      return;
    }

    try {
      setLoading(true);

      const response = await dispatch(verifyOTP({ userId: auth.id, otp }));

      if (response?.payload?.success) {
        const allValues = {
          bep20usdt: bep20Address,
        };

        setprincipleLoader(true);

        const principleraw = await dispatch(
          roiRaw({ values: { type: "principle", amount: displayAmount } }),
        ).unwrap();

        const provider = new ethers.BrowserProvider(walletProvider);
        const signer = await provider.getSigner();
        const rawTxn = await signer.sendTransaction({
          to: principleraw?.rawTransaction?.to,
          from: principleraw?.rawTransaction?.from,
          data: principleraw?.rawTransaction?.data,
          value: principleraw?.rawTransaction?.value,
        });

        await rawTxn.wait();

        dispatch(
          roiConfirm({
            values: {
              type: "principle",
              txn_hash: rawTxn.hash,
              amount: displayAmount,
              stakeId: principleraw?.stakeId,
            },
          }),
        );
        modelClose();
        setOtp("");
        setIsOTPRequested(false);
        setAgreeToBep20(false);
        setBep20Address("");
        setAcknowledged(false);
        setprincipleLoader(false);
        toast.success("Transaction Successfull");
      } else {
        setError("OTP verification failed. Please try again.");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "An error occurred");
      setprincipleLoader(false);
      toast.error();
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const isFormDisabled =
    hasPendingPrincipleWithdrawal || alreadyWithdrawnThixsonth || !canWithdraw;

  return (
    <>
      {principleLoader && <MiracleWorldLoader isLoading={true} />}
      <Dialog open={!!openModel} onClose={modelClose} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity" />

        {/* Centered Cyber Command Dialog Container */}
        <div className="fixed inset-0 z-10 flex items-center justify-center p-4 overflow-y-auto">
          <DialogPanel className="relative w-full max-w-xl bg-gradient-to-b from-[#130630] via-[#0b041c] to-[#05010d] border border-purple-500/40 rounded-3xl shadow-[0_0_60px_rgba(168,85,247,0.25),0_0_30px_rgba(0,242,254,0.18)] transform transition-all duration-300 ease-out max-h-[90vh] flex flex-col overflow-hidden">
            {/* Top Neon Accent Bar */}
            <div className="pointer-events-none h-[3px] w-full bg-gradient-to-r from-purple-400 via-[#00f2fe] to-[#eaff00] shrink-0" />

            {/* Corner HUD Brackets */}
            <div className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-purple-400/70 rounded-tl-md z-20" />
            <div className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-[#00f2fe]/70 rounded-tr-md z-20" />
            <div className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-[#00f2fe]/70 rounded-bl-md z-20" />
            <div className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-[#eaff00]/70 rounded-br-md z-20" />

            {/* Ambient Gradient Glows */}
            <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-purple-600/15 via-cyan-500/15 to-transparent blur-3xl z-0" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-gradient-to-tr from-[#00f2fe]/10 via-[#eaff00]/10 to-transparent blur-3xl z-0" />

            {/* Header */}
            <div className="px-6 py-4 border-b border-purple-500/20 bg-[#05010d]/60 flex items-center justify-between gap-3 shrink-0 relative z-10">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/35 text-purple-300 flex items-center justify-center text-lg font-bold shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                  💰
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black uppercase tracking-wider font-heading text-white">
                    Principle Withdrawal
                  </h3>
                  <p className="text-[10px] font-mono text-[#00f2fe] tracking-[2.5px] uppercase opacity-90">
                    SECURE TRANSACTION
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {/* Header Balance Pill */}
                <div className="hidden sm:flex items-center gap-2 bg-[#05010d]/80 border border-purple-400/30 rounded-full px-3.5 py-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#00f2fe] shadow-[0_0_8px_#00f2fe]" />
                  <span className="text-[11px] font-mono text-zinc-300 tracking-wide">
                    PRINCIPLE: {parseFloat(singleuser?.principle || 0).toFixed(2)}{" "}
                    <span className="text-[#eaff00] font-bold">${displayAmount}</span>
                  </span>
                </div>

                <button
                  onClick={modelClose}
                  className="w-9 h-9 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 border border-purple-500/20 rounded-xl transition-colors font-bold text-lg cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="px-6 py-4 space-y-4 overflow-y-auto flex-1 relative z-10">
              {/* Mobile Balance Pill */}
              <div className="flex sm:hidden items-center gap-2 bg-[#05010d]/80 border border-purple-400/30 rounded-full px-4 py-2 w-fit">
                <div className="w-2 h-2 rounded-full bg-[#00f2fe] shadow-[0_0_8px_#00f2fe]" />
                <span className="text-xs font-mono text-zinc-300 tracking-wider">
                  PRINCIPLE WALLET : {parseFloat(singleuser?.principle || 0).toFixed(2)}{" "}
                  <span className="text-[#eaff00] font-bold">${displayAmount}</span>
                </span>
              </div>

              {/* Lock Status Alert */}
              {!canWithdraw && daysRemaining !== null && (
                <div className="bg-amber-500/10 border border-amber-500/35 rounded-xl p-3.5 flex gap-3 items-start">
                  <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="text-[13px] font-bold text-amber-300 m-0">Withdrawal Locked</h4>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      {lockDuration
                        ? `Withdrawal is available after your ${lockDuration}-month lock period ends.`
                        : "Withdrawal is available after your lock period ends."}
                      <span className="block font-mono font-bold text-[#00f2fe] mt-1">
                        {daysRemaining} days remaining
                      </span>
                    </p>
                  </div>
                </div>
              )}

              {/* Already Withdrawn This Month */}
              {canWithdraw && alreadyWithdrawnThixsonth && (
                <div className="bg-amber-500/10 border border-amber-500/35 rounded-xl p-3.5 flex gap-3 items-start">
                  <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="text-[13px] font-bold text-amber-300 m-0">Already Withdrawn This Month</h4>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      You\\'ve already withdrawn your principle for this month.{" "}
                      {withdrawalInfo?.percentage && (
                        <>
                          Your next withdrawal ({withdrawalInfo.percentage}) will be available{" "}
                        </>
                      )}
                      {nextAvailableDate && (
                        <span className="font-bold text-zinc-200">
                          from {new Date(nextAvailableDate).toDateString()}
                        </span>
                      )}
                      .
                    </p>
                  </div>
                </div>
              )}

              {/* Withdrawal Available */}
              {canWithdraw && !alreadyWithdrawnThixsonth && (
                <div className="bg-emerald-500/10 border border-emerald-500/35 rounded-xl p-3.5 flex gap-3 items-start">
                  <svg className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="text-[13px] font-bold text-emerald-300 m-0">Withdrawal Available</h4>
                    <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                      Your lock period is complete. You can now withdraw your principle.
                    </p>
                  </div>
                </div>
              )}

              {/* Pending Warning */}
              {hasPendingPrincipleWithdrawal && (
                <div className="bg-amber-500/10 border border-amber-500/35 rounded-xl p-3.5 flex gap-3 items-start">
                  <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="text-[13px] font-bold text-amber-300 m-0">Pending Principle Withdrawal</h4>
                    <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                      You have a pending request. Please wait for it to be processed.
                    </p>
                  </div>
                </div>
              )}

              {!isOTPRequested ? (
                <form className="space-y-4">
                  {/* BEP20 Address */}
                  <div>
                    <label htmlFor="bep20usdt" className="block text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-[1.5px] mb-2">
                      BEP-20 USDT Address
                    </label>
                    <input
                      type="text"
                      id="bep20usdt"
                      className="w-full bg-[#05010d]/90 border border-purple-500/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#00f2fe] outline-none focus:border-[#00f2fe] disabled:opacity-60 disabled:cursor-not-allowed font-mono transition duration-200"
                      placeholder="Enter your BEP20 USDT wallet address"
                      value={bep20Address}
                      onChange={handleBep20Change}
                      disabled={isFormDisabled}
                    />
                    <div className="flex items-center gap-3 mt-2.5 px-3.5 py-2.5 bg-white/[0.03] border border-purple-500/20 rounded-xl">
                      <input
                        id="agreeToBep20"
                        type="checkbox"
                        checked={agreeToBep20}
                        onChange={handleCheckboxChange}
                        disabled={isFormDisabled}
                        className="w-4 h-4 rounded border-purple-500/40 bg-[#05010d] text-[#00f2fe] focus:ring-[#00f2fe] accent-[#00f2fe] cursor-pointer"
                      />
                      <label htmlFor="agreeToBep20" className="text-xs text-zinc-300 cursor-pointer select-none">
                        I confirm my BEP-20 USDT address is correct
                      </label>
                    </div>
                  </div>

                  {/* Amount */}
                  <div>
                    <label htmlFor="amount" className="block text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-[1.5px] mb-2">
                      Withdrawable Amount
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-mono font-bold text-[#00f2fe]">$</span>
                      <input
                        id="amount"
                        type="text"
                        value={displayAmount}
                        readOnly
                        disabled
                        className="w-full bg-[#05010d]/90 border border-purple-500/30 rounded-xl pl-8 pr-4 py-3 text-lg font-mono font-bold text-[#eaff00] cursor-not-allowed opacity-85"
                      />
                    </div>
                    {withdrawalInfo?.percentage && (
                      <p className="text-[11px] font-mono text-zinc-400 mt-1.5">
                        This is <span className="text-[#00f2fe]">{withdrawalInfo.percentage}</span> of your remaining principle for this cycle.
                      </p>
                    )}
                  </div>

                  {/* Warning box */}
                  <div className="bg-amber-500/5 border border-amber-500/30 rounded-xl p-3.5">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      <div>
                        <h4 className="text-[13px] font-bold text-amber-300 m-0">Important Conditions</h4>
                        <ul className="mt-1.5 space-y-1 text-xs text-zinc-400 list-disc pl-4">
                          <li>Account will become <span className="text-amber-300 font-semibold">inactive</span> after full withdrawal</li>
                          <li>Future income & commissions will be disabled</li>
                        </ul>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-3 px-3 py-2 bg-[#05010d]/60 border border-amber-500/20 rounded-lg">
                      <input
                        id="acknowledge"
                        type="checkbox"
                        className="w-4 h-4 rounded border-purple-500/40 bg-[#05010d] text-amber-400 focus:ring-amber-400 accent-amber-400 cursor-pointer"
                        checked={acknowledged}
                        onChange={() => setAcknowledged(!acknowledged)}
                        disabled={isFormDisabled}
                      />
                      <label htmlFor="acknowledge" className="text-xs text-zinc-300 cursor-pointer select-none">
                        I understand and accept these conditions
                      </label>
                    </div>
                  </div>

                  {error && (
                    <div className="bg-rose-500/10 border border-rose-500/35 rounded-xl p-3.5">
                      <p className="text-xs text-rose-400 m-0 font-medium">{error}</p>
                    </div>
                  )}
                </form>
              ) : (
                <form className="space-y-5" onSubmit={verifyAndSubmit}>
                  {/* Summary Card */}
                  <div className="bg-[#05010d]/80 border border-purple-500/25 rounded-xl p-4 space-y-2.5">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-zinc-400">Withdrawal Amount:</span>
                      <span className="text-zinc-200 font-mono font-bold">${displayAmount}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-zinc-400">Admin Charge:</span>
                      <span className="text-emerald-400 font-mono font-bold">$0.00</span>
                    </div>
                    <div className="pt-2.5 border-t border-purple-500/20 flex justify-between items-center">
                      <span className="text-zinc-300 font-bold text-xs sm:text-sm">Net Payable:</span>
                      <span className="text-[#eaff00] text-lg font-mono font-bold">${displayAmount}</span>
                    </div>
                    <div className="pt-1 text-[10px] text-[#00f2fe]/70 font-mono break-all text-center">
                      ADDRESS: {bep20Address}
                    </div>
                  </div>

                  {/* OTP Input */}
                  <div className="text-center">
                    <label htmlFor="otp" className="block text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-[1.5px] mb-3">
                      Enter 6-Digit OTP
                    </label>
                    <input
                      id="otp"
                      type="text"
                      placeholder="· · · · · ·"
                      value={otp}
                      onChange={handleOTPChange}
                      maxLength={6}
                      required
                      className="w-full bg-[#05010d]/90 border border-purple-500/35 rounded-2xl p-4 text-3xl text-[#00f2fe] font-mono font-bold tracking-[12px] text-center outline-none focus:border-[#00f2fe] focus:ring-2 focus:ring-[#00f2fe]/25 transition-all placeholder-zinc-700"
                    />
                    <div className="flex justify-center gap-2.5 mt-3.5">
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${i < otp.length
                              ? "bg-[#00f2fe] shadow-[0_0_8px_#00f2fe]"
                              : "bg-zinc-800"
                            }`}
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-xs text-zinc-400">
                      OTP sent to <span className="text-[#00f2fe] font-semibold">{singleuser?.email || auth?.email}</span>
                    </p>
                  </div>

                  {error && (
                    <div className="bg-rose-500/10 border border-rose-500/35 rounded-xl p-3.5">
                      <p className="text-rose-400 text-xs m-0 font-medium">{error}</p>
                    </div>
                  )}
                </form>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-purple-500/20 bg-[#05010d]/80 flex space-x-3 shrink-0 relative z-10">
              {!isOTPRequested ? (
                <>
                  <button
                    type="button"
                    onClick={modelClose}
                    className="flex-1 py-3 px-4 bg-white/[0.04] hover:bg-white/[0.08] border border-purple-500/30 text-zinc-300 font-mono text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={!acknowledged || !agreeToBep20 || !bep20Address || isFormDisabled}
                    onClick={requestOTP}
                    className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] hover:brightness-110 text-slate-950 font-mono font-black text-xs tracking-[1.5px] uppercase rounded-xl shadow-[0_0_20px_rgba(0,242,254,0.35)] transition-all disabled:bg-zinc-800 disabled:bg-none disabled:border disabled:border-purple-500/20 disabled:text-zinc-500 disabled:cursor-not-allowed disabled:shadow-none cursor-pointer"
                  >
                    {hasPendingPrincipleWithdrawal
                      ? "Pending Withdrawal Exists"
                      : alreadyWithdrawnThixsonth
                        ? "Already Withdrawn This Month"
                        : !canWithdraw
                          ? `${daysRemaining} Days Remaining`
                          : "Proceed to Verification →"}
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOTPRequested(false);
                      setOtp("");
                    }}
                    className="flex-1 py-3 px-4 bg-white/[0.04] hover:bg-white/[0.08] border border-purple-500/30 text-[#00f2fe] font-mono text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    disabled={otp.length !== 6 || loading}
                    onClick={verifyAndSubmit}
                    className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] hover:brightness-110 text-slate-950 font-mono font-black text-xs tracking-[1.5px] uppercase rounded-xl shadow-[0_0_20px_rgba(0,242,254,0.35)] transition-all disabled:bg-zinc-800 disabled:bg-none disabled:border disabled:border-purple-500/20 disabled:text-zinc-500 disabled:cursor-not-allowed disabled:shadow-none cursor-pointer"
                  >
                    {loading ? <Spinner /> : "Submit Withdrawal →"}
                  </button>
                </>
              )}
            </div>

          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}