import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import {
  Mail,
  Key,
  User,
  Check,
  Edit3,
  Clock,
  Users,
  Shield,
  Hash,
} from "lucide-react";
import {
  verifyEmailCode,
  sendUserVerificationEmail,
} from "../../redux/authSlice";
import { getMyProfile, updateMyProfile } from "../../redux/userSlice";

// Helper for professional Date/Time formatting
const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const Loader = () => (
  <div className="flex min-h-screen items-center justify-center bg-[#06020e]">
    <div className="relative">
      <div className="h-12 w-12 border-2 border-purple-500/20 rounded-full"></div>
      <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-[#00f2fe] absolute top-0 left-0"></div>
    </div>
  </div>
);

export default function Profile() {
  const dispatch = useDispatch();

  const { myprofile: singleuser, loading: userLoading } = useSelector((state) => state.users);
  const { loading: authLoading } = useSelector((state) => state.auth);

  const [editUser, setEditUser] = useState({});
  const [verificationStep, setVerificationStep] = useState("initial");
  const [otpCode, setOtpCode] = useState("");
  const [pendingUpdates, setPendingUpdates] = useState({});
  const [verificationError, setVerificationError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const { auth } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getMyProfile());
  }, [dispatch]);

  useEffect(() => {
    if (singleuser) {
      setEditUser({
        fullname: singleuser.fullname || "",
        email: singleuser.email || "",
        phone: singleuser.phone || "",
        bep20: singleuser.bep20 || "",
      });
    }
  }, [singleuser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = async () => {
    const hasChanges =
      editUser.fullname !== (singleuser?.fullname || "") ||
      editUser.email !== singleuser?.email ||
      editUser.phone !== singleuser?.phone ||
      editUser.bep20 !== singleuser?.bep20;

    if (!hasChanges) {
      alert("No changes detected");
      return;
    }

    const updatedData = {
      fullname: editUser.fullname,
      email: editUser.email,
      phone: editUser.phone,
      bep20: editUser.bep20,
      updated_at: new Date().toISOString(),
    };
    setPendingUpdates(updatedData);
    await sendVerificationCode();
    setVerificationStep("otp");
  };

  const sendVerificationCode = async () => {
    try {
      const result = await dispatch(
        sendUserVerificationEmail({ email: singleuser?.email })
      );
      if (result.type.includes("fulfilled")) {
        setVerificationError("");
      } else {
        setVerificationError("Failed to send verification email");
      }
    } catch (error) {
      setVerificationError("Failed to send verification email");
    }
  };

  const handleOtpVerification = async () => {
    try {
      const result = await dispatch(
        verifyEmailCode({ email: singleuser?.email, otp: otpCode, userId: auth?.id })
      );
      if (result.type.includes("fulfilled")) {
        setVerificationStep("updating");
        await performUpdate();
      } else {
        setVerificationError("Invalid verification code");
      }
    } catch (error) {
      setVerificationError("Verification failed");
    }
  };

  const performUpdate = async () => {
    try {
      const result = await dispatch(updateMyProfile(pendingUpdates));
      if (result.type.includes("fulfilled")) {
        setUpdateSuccess(true);
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        throw new Error(result.error?.message || "Update failed");
      }
    } catch (error) {
      setVerificationError(error.message || "Update failed. Please try again.");
      setVerificationStep("otp");
    }
  };

  const resetVerification = () => {
    setVerificationStep("initial");
    setOtpCode("");
    setPendingUpdates({});
    setVerificationError("");
    setUpdateSuccess(false);
  };

  const toggleEditMode = () => {
    setIsEditing(!isEditing);
    setEditUser({
      fullname: singleuser?.fullname || "",
      email: singleuser?.email || "",
      phone: singleuser?.phone || "",
      bep20: singleuser?.bep20 || "",
    });
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setEditUser({
      fullname: singleuser?.fullname || "",
      email: singleuser?.email || "",
      phone: singleuser?.phone || "",
      bep20: singleuser?.bep20 || "",
    });
  };

  const renderVerificationModal = () => {
    if (verificationStep === "initial") return null;

    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100] p-4 font-sans">
        <div className="relative bg-gradient-to-b from-[#160838] to-[#070312] border border-purple-500/40 rounded-3xl w-full max-w-[380px] shadow-[0_25px_60px_rgba(0,0,0,0.95)] flex flex-col max-h-[85vh] overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] via-[#eaff00] to-transparent" />

          <div className="p-5 sm:p-6 overflow-y-auto">
            <div className="text-center mb-5 shrink-0">
              <div className="w-12 h-12 bg-purple-500/20 border border-[#00f2fe]/40 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-[0_0_20px_rgba(0,242,254,0.25)]">
                {verificationStep === "otp" && <Key className="w-5 h-5 text-[#00f2fe]" />}
                {verificationStep === "updating" && !updateSuccess && (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#00f2fe]"></div>
                )}
                {verificationStep === "updating" && updateSuccess && (
                  <Check className="w-6 h-6 text-emerald-400" />
                )}
              </div>
              
              <h3 className="text-lg font-bold font-heading text-white mb-1">
                {verificationStep === "otp" && "Verify Email"}
                {verificationStep === "updating" && !updateSuccess && "Updating..."}
                {verificationStep === "updating" && updateSuccess && "Success!"}
              </h3>
              <p className="text-zinc-400 text-[11px] font-mono leading-relaxed">
                {verificationStep === "otp" && `Code sent to ${singleuser?.email}`}
                {verificationStep === "updating" && !updateSuccess && "Syncing records..."}
                {verificationStep === "updating" && updateSuccess && "Profile updated."}
              </p>
            </div>

            {verificationStep === "otp" && (
              <div className="space-y-4">
                {verificationError && (
                  <div className="bg-red-900/20 border border-red-700/30 rounded-xl p-2 text-center">
                    <p className="text-red-400 text-[10px] font-mono">{verificationError}</p>
                  </div>
                )}

                <div>
                  <label className="block text-[9px] font-mono font-bold text-zinc-400 mb-1.5 uppercase tracking-widest text-center">
                    6-Digit OTP
                  </label>
                  <input
                    type="text"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                    className="w-full px-3 py-2.5 text-white bg-[#05010d] border border-purple-500/35 rounded-xl focus:border-[#00f2fe] outline-none text-center text-xl tracking-[0.3em] font-mono transition-all"
                    placeholder="000000"
                    maxLength={6}
                  />
                </div>

                <div className="bg-white/[0.03] border border-purple-500/25 rounded-xl p-3">
                  <h4 className="font-bold text-[#00f2fe] text-[9px] mb-2 uppercase tracking-tight font-mono">Review Changes</h4>
                  <div className="space-y-2 text-[10px] text-zinc-400 font-medium font-mono">
                    {pendingUpdates.fullname !== (singleuser?.fullname || "") && (
                      <div className="border-b border-purple-500/15 pb-1 last:border-0">
                        <p className="text-zinc-500 text-[9px] italic">Full Name</p>
                        <p className="flex justify-between gap-1">
                          <span className="truncate opacity-50">{singleuser?.fullname || "None"}</span>
                          <span className="text-[#00f2fe]">→</span>
                          <span className="text-white truncate">{pendingUpdates.fullname}</span>
                        </p>
                      </div>
                    )}
                    {pendingUpdates.email !== singleuser?.email && (
                      <div className="border-b border-purple-500/15 pb-1 last:border-0">
                        <p className="text-zinc-500 text-[9px] italic">Email</p>
                        <p className="flex justify-between gap-1">
                          <span className="truncate opacity-50">{singleuser?.email}</span>
                          <span className="text-[#00f2fe]">→</span>
                          <span className="text-white truncate">{pendingUpdates.email}</span>
                        </p>
                      </div>
                    )}
                    {pendingUpdates.phone !== singleuser?.phone && (
                      <div className="border-b border-purple-500/15 pb-1 last:border-0">
                        <p className="text-zinc-500 text-[9px] italic">Phone</p>
                        <p className="flex justify-between gap-1">
                          <span className="opacity-50">{singleuser?.phone || "None"}</span>
                          <span className="text-[#00f2fe]">→</span>
                          <span className="text-white">{pendingUpdates.phone}</span>
                        </p>
                      </div>
                    )}
                    {pendingUpdates.bep20 !== singleuser?.bep20 && (
                      <div>
                        <p className="text-zinc-500 text-[9px] italic">BEP-20 Wallet</p>
                        <p className="flex justify-between gap-1">
                          <span className="opacity-50">{singleuser?.bep20 ? "..."+singleuser?.bep20.slice(-4) : "None"}</span>
                          <span className="text-[#00f2fe]">→</span>
                          <span className="text-white">...{pendingUpdates.bep20?.slice(-4)}</span>
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <button
                    onClick={handleOtpVerification}
                    disabled={otpCode.length !== 6 || authLoading}
                    className="w-full py-2.5 bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 rounded-xl disabled:opacity-50 transition-all font-mono font-black text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(0,242,254,0.35)] hover:brightness-110 cursor-pointer"
                  >
                    {authLoading ? "Verifying..." : "Confirm Update"}
                  </button>
                  <button
                    onClick={resetVerification}
                    className="w-full py-2 text-zinc-400 hover:text-white transition-all text-[10px] font-mono font-semibold uppercase tracking-widest cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {verificationStep === "updating" && (
              <div className="text-center py-6">
                {!updateSuccess ? (
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#00f2fe] mx-auto"></div>
                ) : (
                  <p className="text-emerald-400 font-mono font-bold tracking-widest uppercase text-xs animate-pulse">Sync Complete</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (userLoading) return <Loader />;

  return (
    <div className="min-h-screen bg-[#06020e] p-3 sm:p-6 lg:p-8 text-zinc-200 font-body relative overflow-x-hidden">
      {/* ── Ambient Holographic Lighting ── */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(#1f0d45_1px,transparent_1px)] [background-size:24px_24px] opacity-30 -z-20" />
      <div className="pointer-events-none fixed -top-40 -left-40 w-96 h-96 sm:w-[600px] sm:h-[600px] rounded-full bg-purple-600/15 blur-[180px] -z-10" />
      <div className="pointer-events-none fixed top-1/2 -right-20 w-80 h-80 sm:w-[500px] sm:h-[500px] rounded-full bg-cyan-500/12 blur-[170px] -z-10" />
      <div className="pointer-events-none fixed bottom-10 left-10 w-80 h-80 sm:w-[500px] sm:h-[500px] rounded-full bg-[#eaff00]/8 blur-[160px] -z-10" />

      <div className="mx-auto max-w-7xl space-y-6 relative z-10">

        {/* ── 1. FULL-WIDTH ATMOSPHERIC COVER IDENTITY STRIP (NO LEFT SIDEBAR CARD) ── */}
        <section className="relative rounded-3xl bg-gradient-to-r from-[#19093d]/95 via-[#0c041e]/95 to-[#06020e]/95 border border-purple-500/40 shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden">
          <div className="h-20 sm:h-24 bg-gradient-to-r from-purple-700/30 via-[#00f2fe]/15 to-[#eaff00]/15 border-b border-purple-500/25 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(rgba(0,242,254,0.2)_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
            <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#7e22ce] via-[#00f2fe] to-[#eaff00]" />
          </div>

          <div className="px-6 pb-6 -mt-10 sm:-mt-12 flex flex-col md:flex-row md:items-end justify-between gap-5 relative z-10">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 text-center sm:text-left">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center shrink-0 rounded-3xl bg-[#070213] border-2 border-[#00f2fe]/50 shadow-[0_0_30px_rgba(0,242,254,0.35)]">
                <div className="absolute inset-1.5 rounded-2xl border border-dashed border-purple-400/45 animate-[spin_16s_linear_infinite]" />
                <User className="h-9 w-9 text-[#00f2fe]" />
              </div>

              <div className="pb-1 space-y-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-black font-heading bg-gradient-to-r from-white via-[#00f2fe] to-[#eaff00] bg-clip-text text-transparent tracking-tight m-0">
                    {singleuser?.fullname || singleuser?.username}
                  </h1>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[10px] font-mono font-bold uppercase tracking-[0.15em] ${
                      singleuser?.active_plan
                        ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.28)]"
                        : "border-rose-400/40 bg-rose-500/15 text-rose-400"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${singleuser?.active_plan ? "bg-emerald-400 animate-ping" : "bg-rose-400"}`} />
                    {singleuser?.active_plan ? "Active" : "Inactive"}
                  </span>
                </div>
                <p className="text-xs font-mono text-[#00f2fe] tracking-widest uppercase m-0">
                  {singleuser?.username}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
              {isEditing && (
                <button
                  onClick={cancelEdit}
                  className="h-11 px-5 rounded-2xl border border-purple-500/35 bg-[#05010d]/90 text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 hover:text-white hover:border-purple-400/60 transition-all cursor-pointer"
                >
                  Cancel
                </button>
              )}
              <button
                onClick={isEditing ? handleSaveChanges : toggleEditMode}
                disabled={authLoading}
                className="h-11 px-7 rounded-2xl text-xs font-mono font-black uppercase tracking-widest bg-gradient-to-r from-purple-600 via-[#00f2fe] to-[#eaff00] text-slate-950 hover:brightness-110 shadow-[0_0_25px_rgba(0,242,254,0.4)] hover:shadow-[0_0_35px_rgba(234,255,0,0.6)] flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                {authLoading && verificationStep === "initial" ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-black/20 border-t-black"></div>
                ) : (
                  <Edit3 className="w-4 h-4" />
                )}
                {isEditing
                  ? authLoading && verificationStep === "initial"
                    ? "Sending Code..."
                    : "Verify & Update"
                  : "Edit Profile"}
              </button>
            </div>
          </div>
        </section>

        {/* ── 2. INVERTED COCKPIT: VERTICAL TIMELINE RAIL (4) + NETWORK CHIPS & 2x2 BENTO WORKSPACE (8) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* LEFT (4 Cols): Account Timeline Vertical Pulse Rail */}
          <section className="lg:col-span-4 relative rounded-3xl bg-gradient-to-b from-[#13072e]/95 via-[#0b041c]/95 to-[#06020e]/95 border border-purple-500/35 p-6 shadow-[0_25px_65px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] to-[#eaff00] opacity-80" />

            <div className="space-y-6">
              <div className="flex items-center gap-2.5 pb-4 border-b border-purple-500/20">
                <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/30 text-[#00f2fe] flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <h2 className="text-lg font-black font-heading text-white m-0">Account Timeline</h2>
              </div>

              <div className="relative pl-6 border-l-2 border-purple-500/30 space-y-6">
                {[
                  { label: "Last Login", val: formatDate(singleuser?.last_login), dot: "bg-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.8)]" },
                  { label: "Created", val: formatDate(singleuser?.created_at), dot: "bg-purple-400 shadow-[0_0_10px_rgba(192,132,252,0.8)]" },
                  { label: "Activation", val: formatDate(singleuser?.activation_date), dot: "bg-[#eaff00] shadow-[0_0_10px_rgba(234,255,0,0.8)]" },
                  { label: "Modified", val: formatDate(singleuser?.updated_at), dot: "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" },
                ].map((item, i) => (
                  <div key={i} className="relative rounded-xl bg-[#05010d]/70 border border-purple-500/20 p-3.5">
                    <span className={`absolute -left-[31px] top-4 w-3 h-3 rounded-full ring-4 ring-[#090318] ${item.dot}`} />
                    <p className="text-[10px] font-mono uppercase text-zinc-400 tracking-widest font-bold mb-1 m-0">
                      {item.label}
                    </p>
                    <p className="text-xs font-mono text-white font-semibold m-0">
                      {item.val}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* RIGHT (8 Cols): 3-Col Network Pills + 2x2 Bento Field Modules */}
          <div className="lg:col-span-8 flex flex-col gap-5">

            {/* 3-Column Network Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-[#0b041c]/90 border border-purple-500/30 p-4 flex items-center gap-3.5 hover:border-[#00f2fe]/50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/30 text-[#00f2fe] flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-zinc-400 font-bold m-0">
                    Total Team
                  </p>
                  <p className="mt-0.5 text-xl font-black font-mono text-white m-0">
                    {singleuser?.total_team || 0}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#0b041c]/90 border border-purple-500/30 p-4 flex items-center gap-3.5 hover:border-[#eaff00]/50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#eaff00]/15 border border-[#eaff00]/30 text-[#eaff00] flex items-center justify-center shrink-0">
                  <Hash className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-zinc-400 font-bold m-0">
                    Referral Code
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-black font-mono text-[#eaff00] truncate m-0">
                    {singleuser?.active_plan == 0 ? "Inactive" : singleuser?.refferal_code}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#0b041c]/90 border border-purple-500/30 p-4 flex items-center gap-3.5 hover:border-emerald-400/50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-zinc-400 font-bold m-0">
                    Referred By
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-bold font-mono text-white truncate m-0">
                    {singleuser?.reffer_by || "Direct"}
                  </p>
                </div>
              </div>
            </div>

            {/* Profile Workspace as 2x2 Bento Field Modules */}
            <section className="flex-1 relative rounded-3xl bg-gradient-to-b from-[#11062b]/95 via-[#090318]/95 to-[#05010d]/95 border border-purple-500/35 p-6 shadow-[0_25px_65px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between pb-3 border-b border-purple-500/20">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#00f2fe] shadow-[0_0_10px_rgba(0,242,254,0.9)] animate-pulse" />
                  <h2 className="text-lg font-black font-heading text-white m-0">Profile Workspace</h2>
                </div>
                {isEditing && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#00f2fe] bg-cyan-500/10 border border-[#00f2fe]/30 px-3 py-1 rounded-full">
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    Security verification is required for updates.
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {/* Module 1: Full Name */}
                <div className="rounded-2xl bg-[#05010d]/85 border border-purple-500/25 p-4 space-y-2.5 flex flex-col justify-between hover:border-purple-400/50 transition-colors">
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-[#00f2fe]" />
                    <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 font-bold">
                      Full Name
                    </label>
                  </div>
                  <input
                    name="fullname"
                    type="text"
                    value={editUser.fullname || ""}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="Enter your full name"
                    className={`h-11 w-full rounded-xl border border-purple-500/25 bg-[#0b041c]/90 px-3.5 text-sm font-mono text-white outline-none focus:border-[#00f2fe] focus:shadow-[0_0_15px_rgba(0,242,254,0.2)] transition-all placeholder-zinc-500 ${
                      !isEditing && "opacity-75 cursor-not-allowed"
                    }`}
                  />
                </div>

                {/* Module 2: Email Address */}
                <div className="rounded-2xl bg-[#05010d]/85 border border-purple-500/25 p-4 space-y-2.5 flex flex-col justify-between hover:border-purple-400/50 transition-colors">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#00f2fe]" />
                    <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 font-bold">
                      Email Address
                    </label>
                  </div>
                  <input
                    name="email"
                    type="email"
                    value={editUser.email || ""}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={`h-11 w-full rounded-xl border border-purple-500/25 bg-[#0b041c]/90 px-3.5 text-sm font-mono text-white outline-none focus:border-[#00f2fe] focus:shadow-[0_0_15px_rgba(0,242,254,0.2)] transition-all ${
                      !isEditing && "opacity-75 cursor-not-allowed"
                    }`}
                  />
                </div>

                {/* Module 3: Phone Number */}
                <div className="rounded-2xl bg-[#05010d]/85 border border-purple-500/25 p-4 space-y-2.5 flex flex-col justify-between hover:border-purple-400/50 transition-colors">
                  <div className="flex items-center gap-2">
                    <Hash className="w-3.5 h-3.5 text-purple-300" />
                    <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 font-bold">
                      Phone Number
                    </label>
                  </div>
                  <input
                    name="phone"
                    type="tel"
                    value={editUser.phone || ""}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={`h-11 w-full rounded-xl border border-purple-500/25 bg-[#0b041c]/90 px-3.5 text-sm font-mono text-white outline-none focus:border-[#00f2fe] focus:shadow-[0_0_15px_rgba(0,242,254,0.2)] transition-all ${
                      !isEditing && "opacity-75 cursor-not-allowed"
                    }`}
                  />
                </div>

                {/* Module 4: BEP-20 Wallet Address */}
                <div className="rounded-2xl bg-[#05010d]/85 border border-purple-500/25 p-4 space-y-2.5 flex flex-col justify-between hover:border-[#eaff00]/45 transition-colors">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Key className="w-3.5 h-3.5 text-[#eaff00]" />
                      <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 font-bold">
                        BEP-20 Wallet Address
                      </label>
                    </div>
                    {singleuser?.bep20 && (
                      <span className="text-[9px] font-mono text-rose-400/85 italic">
                        Linked wallet is permanent.
                      </span>
                    )}
                  </div>
                  <input
                    name="bep20"
                    value={editUser.bep20 || ""}
                    onChange={handleChange}
                    disabled={!isEditing || !!singleuser?.bep20}
                    className={`h-11 w-full rounded-xl border border-purple-500/25 bg-[#0b041c]/90 px-3.5 text-sm font-mono text-[#eaff00] outline-none focus:border-[#00f2fe] focus:shadow-[0_0_15px_rgba(0,242,254,0.2)] transition-all ${
                      (!isEditing || !!singleuser?.bep20) && "opacity-75 cursor-not-allowed"
                    }`}
                  />
                </div>
              </div>
            </section>
          </div>

        </div>
      </div>
      {renderVerificationModal()}
    </div>
  );
}
