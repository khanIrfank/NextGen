// import { useParams } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect, useState } from "react";
// import {
//   User,
//   Mail,
//   Calendar,
//   Key,
//   Copy,
//   CheckCircle,
//   XCircle,
//   Shield,
//   Briefcase,
//   DollarSign,
//   Wallet,
//   Link as LinkIcon,
//   Network,
//   Save,
//   Lock,
// } from "lucide-react";
// import Loader from "@/components/common/Loader";
// import SuccessAlert from "@/components/common/SuccessAlert";
// import  ErrorAlert  from "../../components/common/ErrorAlert";
// import {
//   getUser,
//   updateUsers,
//   clearErrors,
//   clearMessage,
// } from "@/redux/userSlice";
// import { getAllRanks } from "@/redux/rankSlice";
// import api from "../../api/axiosInstance";

// export default function UserDetails() {
//   const { id } = useParams();
//   const dispatch = useDispatch();
//   const { singleuser, loading, error, message } = useSelector(
//     (state) => state.users,
//   );
//   const { admin } = useSelector((state) => state.auth);

//   // ✅ NAYA — ranks list (dropdown ke liye)
//   const { allRanks, allRanksLoading } = useSelector((state) => state.rank);

//   const [editUser, setEditUser] = useState([]);

//   // ✅ NAYA — rank change UI toggle
//   const [changingRank, setChangingRank] = useState(false);

//   // OTP States
//   const [showOtpSection, setShowOtpSection] = useState(false);
//   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//   const [otpLoading, setOtpLoading] = useState(false);
//   const [otpError, setOtpError] = useState("");
//   const [otpSuccess, setOtpSuccess] = useState("");
//   const [resendTimer, setResendTimer] = useState(0);
//   const [pendingUpdateData, setPendingUpdateData] = useState(null);

//   //  FIX 1: Sirf id change hone pe getUser call karo
//   useEffect(() => {
//     dispatch(getUser(id));
//   }, [id]);

//   // ✅ NAYA — ranks list ek baar fetch kar lo (dropdown ke liye)
//   useEffect(() => {
//     dispatch(getAllRanks());
//   }, [dispatch]);

//   // ✅ FIX 2: Error alag useEffect mein clear karo
//   useEffect(() => {
//     if (error) {
//       const errorInterval = setInterval(() => {
//         dispatch(clearErrors());
//       }, 3000);
//       return () => clearInterval(errorInterval);
//     }
//   }, [error]);

//   // ✅ FIX 3: Message alag useEffect mein clear karo
//   useEffect(() => {
//     if (message) {
//       const messageInterval = setInterval(() => {
//         dispatch(clearMessage());
//       }, 3000);
//       return () => clearInterval(messageInterval);
//     }
//   }, [message]);

//   useEffect(() => {
//     if (resendTimer > 0) {
//       const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
//       return () => clearTimeout(timer);
//     }
//   }, [resendTimer]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setEditUser((prevState) => ({
//       ...prevState,
//       [name]: value,
//     }));
//   };

//   // ✅ NAYA — dropdown se rank select hote hi current_rank + rank_id dono ek saath set
//   const handleRankSelect = (e) => {
//     const selectedId = e.target.value;
//     if (!selectedId) return;

//     const selectedRank = allRanks.find(
//       (r) => String(r.id ?? r.rank_id) === String(selectedId),
//     );

//     if (selectedRank) {
//       setEditUser((prev) => ({
//         ...prev,
//         current_rank: selectedRank.rank_name ?? selectedRank.name,
//         rank_id: selectedRank.id ?? selectedRank.rank_id,
//       }));
//     }
//   };

//   // ✅ NAYA — rank change cancel karo, pending rank edits hata do
//   const handleCancelRankChange = () => {
//     setChangingRank(false);
//     setEditUser((prev) => {
//       const { current_rank, rank_id, ...rest } = prev;
//       return rest;
//     });
//   };

//   const sendOTP = async () => {
//     try {
//       setOtpLoading(true);
//       setOtpError("");
//       const res = await api.post("/auth/verification");
//       const data = res.data;

//       if (data?.success !== false) {
//         setShowOtpSection(true);
//         setOtpSuccess(data?.message || "OTP sent successfully to your email");
//         setResendTimer(60);
//         setTimeout(() => setOtpSuccess(""), 3000);
//         setTimeout(() => {
//           document.getElementById("otp-section")?.scrollIntoView({
//             behavior: "smooth",
//             block: "center",
//           });
//         }, 100);
//       } else {
//         setOtpError(data?.message || data?.error || "Failed to send OTP");
//         setTimeout(() => setOtpError(""), 3000);
//       }
//     } catch (err) {
//       const msg =
//         err?.response?.data?.message ||
//         err?.response?.data?.error ||
//         err?.message ||
//         "Network error. Please try again.";
//       setOtpError(msg);
//       setTimeout(() => setOtpError(""), 3000);
//     } finally {
//       setOtpLoading(false);
//     }
//   };

//   const handleVerifyOTP = async () => {
//     const otpCode = otp.join("");
//     if (otpCode.length !== 6) {
//       setOtpError("Please enter complete OTP");
//       setTimeout(() => setOtpError(""), 3000);
//       return;
//     }

//     try {
//       setOtpLoading(true);
//       setOtpError("");
//       const res = await api.post("/auth/otp-code", { otp: otpCode });
//       const data = res.data;

//       if (data?.success) {
//         setOtpSuccess(data?.message || "OTP verified successfully!");
//         setTimeout(() => {
//           dispatch(updateUsers({ id: id, updatedData: pendingUpdateData }));
//           setShowOtpSection(false);
//           setOtp(["", "", "", "", "", ""]);
//           setPendingUpdateData(null);
//           setOtpError("");
//           setOtpSuccess("");
//           setChangingRank(false); // ✅ NAYA — save ke baad rank dropdown band kar do
//         }, 1000);
//       } else {
//         const errorMessage = data?.error || data?.message || "Invalid OTP";
//         setOtpError(errorMessage);
//         setTimeout(() => setOtpError(""), 3000);
//       }
//     } catch (err) {
//       const msg =
//         err?.response?.data?.error ||
//         err?.response?.data?.message ||
//         err?.message ||
//         "Network error. Please try again.";
//       setOtpError(msg);
//       setTimeout(() => setOtpError(""), 3000);
//     } finally {
//       setOtpLoading(false);
//     }
//   };

//   const handleOtpChange = (index, value) => {
//     if (!/^\d*$/.test(value)) return;
//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);
//     if (value && index < 5) {
//       setTimeout(() => {
//         document.getElementById(`otp-${index + 1}`)?.focus();
//       }, 10);
//     }
//   };

//   const handleOtpPaste = (e) => {
//     e.preventDefault();
//     const pastedData = e.clipboardData.getData("text").slice(0, 6);
//     if (!/^\d+$/.test(pastedData)) return;
//     const newOtp = pastedData.split("").concat(Array(6).fill("")).slice(0, 6);
//     setOtp(newOtp);
//     const nextEmptyIndex = newOtp.findIndex((digit) => !digit);
//     const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
//     setTimeout(() => {
//       document.getElementById(`otp-${focusIndex}`)?.focus();
//     }, 10);
//   };

//   const handleOtpKeyDown = (index, e) => {
//     if (e.key === "Backspace") {
//       if (!otp[index] && index > 0) {
//         const newOtp = [...otp];
//         newOtp[index - 1] = "";
//         setOtp(newOtp);
//         setTimeout(() => {
//           document.getElementById(`otp-${index - 1}`)?.focus();
//         }, 10);
//       } else if (otp[index]) {
//         const newOtp = [...otp];
//         newOtp[index] = "";
//         setOtp(newOtp);
//       }
//     }
//   };

//   const handleSaveChanges = async () => {
//     if (Object.keys(editUser).length === 0) {
//       alert("Please make some changes before saving");
//       return;
//     }

//     // ✅ current_rank aur rank_id dono saath jaane chahiye
//     // (handleRankSelect dono ek saath set karta hai, ye sirf ek safety-net hai)
//     const hasRank = "current_rank" in editUser;
//     const hasRankId = "rank_id" in editUser;
//     if (hasRank !== hasRankId) {
//       alert("Please set both Current Rank and Rank ID together");
//       return;
//     }

//     const confirmed = window.confirm(
//       `Are you sure you want to update ${singleuser?.username}'s details?`,
//     );
//     if (!confirmed) return;
//     setPendingUpdateData({ ...editUser, updated_at: new Date().toISOString() });
//     await sendOTP();
//   };

//   const handleCancelOtp = () => {
//     setShowOtpSection(false);
//     setOtp(["", "", "", "", "", ""]);
//     setOtpError("");
//     setOtpSuccess("");
//     setPendingUpdateData(null);
//     setResendTimer(0);
//   };

//   return (
//     <>
//       <div
//         className={`${loading ? "h-[560px] items-center justify-center flex" : "min-h-screen"} bg-[var(--color-abyss)] text-[var(--color-ink)] p-4 sm:p-6 lg:p-8 space-y-6 font-sans`}
//       >
//         {loading ? (
//           <div className="flex flex-col justify-center items-center py-12 space-y-4">
//             <div className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-[var(--color-primary-dark)] rounded-full animate-spin"></div>
//             <span className="text-[var(--color-muted)] text-sm font-medium tracking-wide">
//               Loading user details...
//             </span>
//           </div>
//         ) : (
//           <div className="max-w-6xl mx-auto space-y-4">
//             {/* Header Actions & Alerts */}
//             <div className="flex flex-col gap-3">
//               {message && <SuccessAlert message={message} />}
//               {error && <ErrorAlert error={error} />}
//             </div>

//             {/* Profile Hero Header */}
//             <div className="relative rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm overflow-hidden">
//               {/* Gradient Banner */}
//               <div className="h-20 sm:h-28 w-full bg-gradient-to-r from-blue-600/40 via-purple-600/40 to-cyan-600/40 opacity-80" />

//               <div className="px-5 pb-5 sm:px-8 sm:pb-8 relative">
//                 <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-10 sm:-mt-14">
//                   {/* Avatar */}
//                   <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-[var(--color-navy)] p-1.5 shadow-2xl border border-[var(--color-ink)] flex-shrink-0 relative">
//                     <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-[var(--color-ink)] overflow-hidden">
//                       <User className="w-10 h-10 sm:w-12 sm:h-12 text-[var(--color-muted)]" />
//                     </div>
//                     {/* Status Badge */}
//                     <div
//                       className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-[var(--color-success)] border-[3px] border-[var(--color-navy)] shadow-lg shadow-emerald-500/50"
//                       title="Active"
//                     ></div>
//                   </div>

//                   {/* Identity */}
//                   <div className="flex-1 pb-1">
//                     <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
//                       <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-ink)] tracking-tight capitalize drop-shadow-md">
//                         {singleuser?.username || "Unknown User"}
//                       </h1>
//                       <span className="px-2.5 py-0.5 bg-[var(--color-primary)] text-[var(--color-primary)] border border-[var(--color-primary)] rounded-full text-[10px] font-bold uppercase tracking-widest w-fit">
//                         {singleuser?.role || "User"}
//                       </span>
//                     </div>
//                     <p className="text-[var(--color-muted)] text-xs sm:text-sm font-medium flex items-center gap-1.5">
//                       <Mail className="w-3.5 h-3.5" />{" "}
//                       {singleuser?.email || "No email provided"}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Quick Stats Bar */}
//                 <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[var(--color-ink)]">
//                   <div className="flex flex-col gap-0.5">
//                     <span className="text-[10px] text-[var(--color-muted)] uppercase tracking-wider font-semibold">
//                       Total Team
//                     </span>
//                     <span className="text-lg sm:text-xl font-bold text-[var(--color-warning)] flex items-center gap-1.5">
//                       <Network className="w-4 h-4 text-[var(--color-warning)]" />
//                       {singleuser?.total_team || "0"}
//                     </span>
//                   </div>
//                   <div className="flex flex-col gap-0.5">
//                     <span className="text-[10px] text-[var(--color-muted)] uppercase tracking-wider font-semibold">
//                       ROI / Day
//                     </span>
//                     <span className="text-lg sm:text-xl font-bold text-[var(--color-accent)] flex items-center gap-1.5">
//                       <DollarSign className="w-4 h-4 text-[var(--color-accent)]" />
//                       {singleuser?.roi_day || "0.00"}
//                     </span>
//                   </div>
//                   <div className="flex flex-col gap-0.5">
//                     <span className="text-[10px] text-[var(--color-muted)] uppercase tracking-wider font-semibold">
//                       Paid Member
//                     </span>
//                     <span className="text-lg sm:text-xl font-bold text-[var(--color-ink)] flex items-center gap-1.5">
//                       <Shield
//                         className={`w-4 h-4 ${singleuser?.paid_member === "yes" ? "text-[var(--color-success)]" : "text-[var(--color-muted)]"}`}
//                       />
//                       {singleuser?.paid_member || "No"}
//                     </span>
//                   </div>
//                   <div className="flex flex-col gap-0.5">
//                     <span className="text-[10px] text-[var(--color-muted)] uppercase tracking-wider font-semibold">
//                       Referral Code
//                     </span>
//                     <div className="flex items-center gap-1.5">
//                       <span className="text-base sm:text-lg font-bold text-[var(--color-primary)] font-mono tracking-wider">
//                         {singleuser?.refferal_code || "N/A"}
//                       </span>
//                       <button
//                         className="p-1 hover:bg-white/10 rounded-md transition-colors text-[var(--color-muted)] hover:text-[var(--color-ink)]"
//                         onClick={() => {
//                           navigator.clipboard.writeText(
//                             singleuser?.refferal_code || "",
//                           );
//                           alert("Copied!");
//                         }}
//                       >
//                         <Copy className="w-3.5 h-3.5" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Read-Only Info Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
//               {/* Card 1: Dates & Activity */}
//               <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm p-4 sm:p-5 transition-colors duration-300">
//                 <div className="flex items-center gap-2.5 mb-4 border-b border-[var(--color-navy-light)] pb-3">
//                   <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30">
//                     <Calendar className="w-4 h-4" />
//                   </div>
//                   <h3 className="text-base font-semibold text-[var(--color-ink)] tracking-wide">
//                     Activity Log
//                   </h3>
//                 </div>
//                 <div className="space-y-3">
//                   <div className="flex justify-between items-center group">
//                     <span className="text-xs font-medium text-[var(--color-muted)]">
//                       Last Login
//                     </span>
//                     <span className="text-xs font-semibold text-[var(--color-ink)] group-hover:text-[#00f2fe] transition-colors">
//                       {singleuser?.last_login || " - "}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center group">
//                     <span className="text-xs font-medium text-[var(--color-muted)]">
//                       Created At
//                     </span>
//                     <span className="text-xs font-semibold text-[var(--color-ink)] group-hover:text-[#00f2fe] transition-colors">
//                       {singleuser?.created_at || " - "}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center group">
//                     <span className="text-xs font-medium text-[var(--color-muted)]">
//                       Verified At
//                     </span>
//                     <span className="text-xs font-semibold text-[var(--color-ink)] group-hover:text-[#00f2fe] transition-colors">
//                       {singleuser?.verify_at || " - "}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center group">
//                     <span className="text-xs font-medium text-[var(--color-muted)]">
//                       Updated At
//                     </span>
//                     <span className="text-xs font-semibold text-[var(--color-ink)] group-hover:text-[#00f2fe] transition-colors">
//                       {singleuser?.updated_at || " - "}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center group">
//                     <span className="text-xs font-medium text-[var(--color-muted)]">
//                       Activation Date
//                     </span>
//                     <span className="text-xs font-semibold text-[var(--color-ink)] group-hover:text-[#00f2fe] transition-colors">
//                       {singleuser?.activation_date || " - "}
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {/* Card 2: Network & Affiliation */}
//               <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm p-4 sm:p-5 transition-colors duration-300">
//                 <div className="flex items-center gap-2.5 mb-4 border-b border-[var(--color-navy-light)] pb-3">
//                   <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30">
//                     <LinkIcon className="w-4 h-4" />
//                   </div>
//                   <h3 className="text-base font-semibold text-[var(--color-ink)] tracking-wide">
//                     Network & Affiliation
//                   </h3>
//                 </div>
//                 <div className="space-y-3">
//                   <div className="flex justify-between items-center group">
//                     <span className="text-xs font-medium text-[var(--color-muted)]">
//                       Referred By
//                     </span>
//                     <span className="text-xs font-semibold text-[var(--color-ink)] group-hover:text-[#00f2fe] transition-colors">
//                       {singleuser?.reffer_by || " - "}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center group">
//                     <span className="text-xs font-medium text-[var(--color-muted)]">
//                       Level / Month
//                     </span>
//                     <span className="text-xs font-semibold text-[var(--color-ink)] group-hover:text-[#00f2fe] transition-colors">
//                       {singleuser?.level_month || " - "}
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {/* Card 3: Financial Details */}
//               <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm p-4 sm:p-5 transition-colors duration-300 xl:col-span-1 md:col-span-2">
//                 <div className="flex items-center gap-2.5 mb-4 border-b border-[var(--color-navy-light)] pb-3">
//                   <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[var(--color-success-bg)] text-[var(--color-success-text)] border border-[var(--color-success)]/30">
//                     <Wallet className="w-4 h-4" />
//                   </div>
//                   <h3 className="text-base font-semibold text-[var(--color-ink)] tracking-wide">
//                     Crypto Wallets
//                   </h3>
//                 </div>
//                 <div className="space-y-3">
//                   <div className="space-y-1.5">
//                     <span className="text-[10px] font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                       BEP20 Address
//                     </span>
//                     <div className="p-2.5 bg-[var(--color-abyss)] rounded-xl border border-[var(--color-navy-light)] text-xs text-[var(--color-muted)] font-mono break-all hover:border-[var(--color-success)] transition-colors group relative">
//                       {singleuser?.bep20 || "No address linked"}
//                       {singleuser?.bep20 && (
//                         <button
//                           className="absolute right-1.5 top-1.5 p-1 bg-[var(--color-navy)] rounded text-[var(--color-muted)] hover:text-[var(--color-ink)]"
//                           onClick={() => {
//                             navigator.clipboard.writeText(singleuser?.bep20);
//                             alert("Copied!");
//                           }}
//                         >
//                           <Copy className="w-3.5 h-3.5" />
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Editable Section / Settings Panel */}
//             {!showOtpSection && (
//               <div className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-navy-light)] shadow-sm overflow-hidden mt-4">
//                 <div className="border-b border-[var(--color-navy-light)] bg-[var(--color-navy-light)]/20 px-4 sm:px-5 py-3 sm:py-4 flex items-center gap-3">
//                   <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[#00f2fe] border border-[var(--color-primary)]/30">
//                     <Briefcase className="w-4 h-4" />
//                   </div>
//                   <div>
//                     <h2 className="text-lg font-bold text-[var(--color-ink)] tracking-wide">
//                       Account Settings
//                     </h2>
//                     <p className="text-xs text-[var(--color-muted)] mt-0.5">
//                       Manage user profile, statuses, and balances
//                     </p>
//                   </div>
//                 </div>

//                 <div className="p-4 sm:p-5">
//                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
//                     {/* Form Group: Identity */}
//                     <div className="col-span-full mb-1">
//                       <h3 className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-widest border-b border-[var(--color-navy-light)] pb-1.5">
//                         Identity & Access
//                       </h3>
//                     </div>

//                     <div className="space-y-1">
//                       <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                         Username
//                       </label>
//                       <input
//                         type="text"
//                         name="username"
//                         defaultValue={singleuser?.username}
//                         onChange={handleChange}
//                         disabled
//                         className="w-full px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-lg text-sm text-[var(--color-ink)] placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//                       />
//                     </div>
//                     <div className="space-y-1">
//                       <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                         Email
//                       </label>
//                       <input
//                         type="email"
//                         name="email"
//                         defaultValue={singleuser?.email}
//                         onChange={handleChange}
//                         className="w-full px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-lg text-sm text-[var(--color-ink)] placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-all"
//                       />
//                     </div>
//                     <div className="space-y-1">
//                       <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                         Password
//                       </label>
//                       <input
//                         type="text"
//                         name="password"
//                         defaultValue={singleuser?.password}
//                         onChange={handleChange}
//                         className="w-full px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-lg text-sm text-[var(--color-ink)] placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-all"
//                       />
//                     </div>
//                     <div className="space-y-1">
//                       <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                         Role
//                       </label>
//                       <select
//                         name="role"
//                         disabled
//                         defaultValue={singleuser?.role}
//                         onChange={handleChange}
//                         className="w-full px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-lg text-sm text-[var(--color-muted)] focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed appearance-none"
//                       >
//                         <option
//                           value="user"
//                           className="bg-[var(--color-abyss)] text-[var(--color-ink)]"
//                         >
//                           User
//                         </option>
//                         <option
//                           value="admin"
//                           className="bg-[var(--color-abyss)] text-[var(--color-ink)]"
//                         >
//                           Admin
//                         </option>
//                       </select>
//                     </div>

//                     {/* Form Group: Statuses */}
//                     <div className="col-span-full mt-3 mb-1">
//                       <h3 className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-widest border-b border-[var(--color-navy-light)] pb-1.5">
//                         Account Statuses
//                       </h3>
//                     </div>

//                     <div className="space-y-1">
//                       <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                         Account Status
//                       </label>
//                       <select
//                         name="status"
//                         defaultValue={singleuser?.status}
//                         onChange={handleChange}
//                         className="w-full px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-lg text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-primary)] transition-all appearance-none cursor-pointer"
//                       >
//                         <option
//                           value="unblock"
//                           className="bg-[var(--color-abyss)] text-[var(--color-ink)]"
//                         >
//                           Unblocked
//                         </option>
//                         <option
//                           value="block"
//                           className="bg-[var(--color-abyss)] text-[var(--color-error-text)]"
//                         >
//                           Blocked
//                         </option>
//                       </select>
//                     </div>
//                     <div className="space-y-1">
//                       <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                         Is Active
//                       </label>
//                       <select
//                         name="is_active"
//                         defaultValue={singleuser?.is_active}
//                         onChange={handleChange}
//                         className="w-full px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-lg text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-primary)] transition-all appearance-none cursor-pointer"
//                       >
//                         <option
//                           value="active"
//                           className="bg-[var(--color-abyss)] text-[var(--color-ink)]"
//                         >
//                           Active
//                         </option>
//                         <option
//                           value="inactive"
//                           className="bg-[var(--color-abyss)] text-[var(--color-warning-text)]"
//                         >
//                           Inactive
//                         </option>
//                       </select>
//                     </div>
//                     <div className="space-y-1">
//                       <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                         ROI Status
//                       </label>
//                       <select
//                         name="roi_status"
//                         defaultValue={singleuser?.roi_status}
//                         onChange={handleChange}
//                         className="w-full px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-lg text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-primary)] transition-all appearance-none cursor-pointer"
//                       >
//                         <option
//                           value="open"
//                           className="bg-[var(--color-abyss)] text-[var(--color-ink)]"
//                         >
//                           Open
//                         </option>
//                         <option
//                           value="close"
//                           className="bg-[var(--color-abyss)] text-[var(--color-error-text)]"
//                         >
//                           Close
//                         </option>
//                       </select>
//                     </div>

//                     {/* Form Group: Rank — ✅ UPDATED (read-only display + Change Rank dropdown) */}
//                     <div className="col-span-full mt-3 mb-1">
//                       <h3 className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-widest border-b border-[var(--color-navy-light)] pb-1.5">
//                         Rank
//                       </h3>
//                     </div>

//                     <div className="col-span-full space-y-1">
//                       <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                         Current Rank
//                       </label>

//                       {!changingRank ? (
//                         <div className="flex items-center gap-3">
//                           <div className="flex-1 px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-lg text-sm text-[var(--color-ink)]">
//                             {singleuser?.current_rank || "N/A"}{" "}
//                             <span className="text-[var(--color-muted)]">
//                               (ID: {singleuser?.rank_id ?? "-"})
//                             </span>
//                           </div>
//                           <button
//                             type="button"
//                             onClick={() => setChangingRank(true)}
//                             className="px-3 py-2 text-xs font-semibold text-[var(--color-primary)] border border-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary)]/10 transition-all whitespace-nowrap"
//                           >
//                             Change Rank
//                           </button>
//                         </div>
//                       ) : (
//                         <div className="flex items-center gap-3">
//                           <select
//                             onChange={handleRankSelect}
//                             defaultValue=""
//                             disabled={allRanksLoading}
//                             className="flex-1 px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-lg text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-primary)] transition-all appearance-none cursor-pointer"
//                           >
//                             <option value="" disabled>
//                               {allRanksLoading
//                                 ? "Loading ranks..."
//                                 : "Select new rank"}
//                             </option>
//                             {allRanks.map((r) => (
//                               <option
//                                 key={r.id ?? r.rank_id}
//                                 value={r.id ?? r.rank_id}
//                                 className="bg-[var(--color-abyss)] text-[var(--color-ink)]"
//                               >
//                                 {r.rank_name ?? r.name} (ID: {r.id ?? r.rank_id}
//                                 )
//                               </option>
//                             ))}
//                           </select>
//                           <button
//                             type="button"
//                             onClick={handleCancelRankChange}
//                             className="px-3 py-2 text-xs font-semibold text-[var(--color-muted)] border border-[var(--color-navy-light)] rounded-lg hover:bg-[var(--color-navy-light)] transition-all whitespace-nowrap"
//                           >
//                             Cancel
//                           </button>
//                         </div>
//                       )}

//                       {editUser.current_rank && (
//                         <p className="text-[10px] text-[var(--color-warning)] mt-1">
//                           New rank selected: {editUser.current_rank} (ID:{" "}
//                           {editUser.rank_id}) — "Save Changes" dabate hi ye
//                           apply hoga.
//                         </p>
//                       )}
//                     </div>

//                     {/* Form Group: Personal & Financial */}
//                     <div className="col-span-full mt-3 mb-1">
//                       <h3 className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-widest border-b border-[var(--color-navy-light)] pb-1.5">
//                         Personal & Financials
//                       </h3>
//                     </div>

//                     <div className="space-y-1">
//                       <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                         Wallet Address (BEP20)
//                       </label>
//                       <input
//                         type="text"
//                         name="bep20"
//                         defaultValue={singleuser?.bep20 || ""}
//                         onChange={handleChange}
//                         className="w-full px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-lg text-sm text-[var(--color-ink)] placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-all"
//                       />
//                     </div>
//                     <div className="space-y-1">
//                       <label className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
//                         Referred By
//                       </label>
//                       <input
//                         type="text"
//                         name="reffer_by"
//                         defaultValue={singleuser?.reffer_by}
//                         onChange={handleChange}
//                         className="w-full px-3 py-2 bg-[var(--color-abyss)] border border-[var(--color-navy-light)] rounded-lg text-sm text-[var(--color-muted)] focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed"
//                       />
//                     </div>
//                   </div>

//                   {/* Actions */}
//                   <div className="flex justify-end mt-6 pt-4 border-t border-[var(--color-navy-light)]">
//                     <button
//                       className="px-6 py-2.5 bg-[var(--color-primary-dark)] text-white rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2 min-w-[160px] justify-center text-sm font-bold shadow-sm group"
//                       onClick={handleSaveChanges}
//                       disabled={otpLoading || loading}
//                     >
//                       {otpLoading ? (
//                         <>
//                           <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                           <span>Processing...</span>
//                         </>
//                       ) : (
//                         <>
//                           <Save className="w-4 h-4 group-hover:scale-110 transition-transform" />
//                           <span>Save Changes</span>
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Secure OTP Verification Section */}
//             {showOtpSection && (
//               <div
//                 id="otp-section"
//                 className="rounded-2xl bg-[var(--color-navy)] border border-[var(--color-primary)] shadow-[0_0_40px_-12px_rgba(59,130,246,0.25)] overflow-hidden mt-6 max-w-xl mx-auto relative"
//               >
//                 {/* Decorative background glow */}
//                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-24 bg-[var(--color-primary)] blur-2xl pointer-events-none rounded-full"></div>

//                 <div className="p-6 sm:p-8 relative z-10">
//                   <div className="flex justify-center mb-5">
//                     <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] flex items-center justify-center border border-[var(--color-primary)] shadow-inner">
//                       <Lock className="w-6 h-6 text-white" />
//                     </div>
//                   </div>

//                   <div className="text-center mb-6">
//                     <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--color-ink)] mb-2">
//                       Security Verification
//                     </h2>
//                     <p className="text-xs sm:text-sm leading-relaxed text-[var(--color-muted)] max-w-sm mx-auto">
//                       To protect this account, please enter the 6-digit
//                       authorization code sent to
//                       <br />
//                       <span className="font-semibold text-white inline-block mt-1 px-2.5 py-0.5 bg-[var(--color-primary)] rounded border border-[var(--color-primary)]">
//                         {admin?.email}
//                       </span>
//                     </p>
//                   </div>

//                   {otpError && (
//                     <div className="mb-5 p-3 bg-[var(--color-error)] border border-[var(--color-error)] rounded-lg flex items-center gap-2">
//                       <XCircle className="w-4 h-4 text-[var(--color-error)] flex-shrink-0" />
//                       <p className="text-[var(--color-error-bg)] text-xs font-medium">
//                         {otpError}
//                       </p>
//                     </div>
//                   )}
//                   {otpSuccess && (
//                     <div className="mb-5 p-3 bg-[var(--color-success)] border border-[var(--color-success)] rounded-lg flex items-center gap-2">
//                       <CheckCircle className="w-4 h-4 text-[var(--color-success)] flex-shrink-0" />
//                       <p className="text-[var(--color-success-bg)] text-xs font-medium">
//                         {otpSuccess}
//                       </p>
//                     </div>
//                   )}

//                   <div className="flex justify-center gap-2 mb-6">
//                     {otp.map((digit, index) => (
//                       <input
//                         key={index}
//                         id={`otp-${index}`}
//                         type="text"
//                         inputMode="numeric"
//                         maxLength={1}
//                         value={digit}
//                         onChange={(e) => handleOtpChange(index, e.target.value)}
//                         onKeyDown={(e) => handleOtpKeyDown(index, e)}
//                         onPaste={index === 0 ? handleOtpPaste : undefined}
//                         disabled={otpLoading}
//                         className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl sm:text-2xl font-bold bg-[var(--color-abyss)] border-2 border-[var(--color-ink)] text-[var(--color-ink)] rounded-lg focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-inner"
//                       />
//                     ))}
//                   </div>

//                   <div className="text-center text-xs mb-8">
//                     {resendTimer > 0 ? (
//                       <p className="text-[var(--color-muted)] flex items-center justify-center gap-1.5">
//                         <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-warning)] animate-pulse"></span>
//                         Resend code available in{" "}
//                         <span className="font-bold text-[var(--color-warning)] font-mono text-sm">
//                           {resendTimer}s
//                         </span>
//                       </p>
//                     ) : (
//                       <button
//                         onClick={sendOTP}
//                         disabled={otpLoading}
//                         className="text-[var(--color-primary)] hover:text-[var(--color-primary-light)] font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1.5 px-3 py-1.5 rounded hover:bg-[var(--color-primary)]"
//                       >
//                         {otpLoading && (
//                           <div className="w-3.5 h-3.5 border-2 border-[var(--color-primary)] border-t-blue-400 rounded-full animate-spin"></div>
//                         )}
//                         Resend Authorization Code
//                       </button>
//                     )}
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                     <button
//                       type="button"
//                       onClick={handleCancelOtp}
//                       disabled={otpLoading}
//                       className="w-full justify-center rounded-lg bg-[var(--color-navy)] border border-[var(--color-ink)] px-4 py-2.5 text-sm font-semibold text-[var(--color-muted)] shadow-sm hover:bg-[var(--color-navy-light)] hover:text-[var(--color-ink)] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
//                     >
//                       Cancel Update
//                     </button>
//                     <button
//                       onClick={handleVerifyOTP}
//                       disabled={otpLoading || otp.some((d) => !d)}
//                       className="w-full justify-center rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-[var(--color-ink)] shadow-md shadow-blue-500/25 hover:from-blue-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group"
//                     >
//                       {otpLoading ? (
//                         <>
//                           <div className="w-4 h-4 border-2 border-[var(--color-ink)] border-t-white rounded-full animate-spin"></div>
//                           <span>Verifying...</span>
//                         </>
//                       ) : (
//                         <>
//                           <Shield className="w-4 h-4 group-hover:scale-110 transition-transform" />
//                           <span>Verify & Apply</span>
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </>
//   );
// }




import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Calendar,
  Key,
  Copy,
  CheckCircle,
  XCircle,
  Shield,
  Briefcase,
  DollarSign,
  Wallet,
  Link as LinkIcon,
  Network,
  Save,
  Lock,
} from "lucide-react";
import Loader from "@/components/common/Loader";
import SuccessAlert from "@/components/common/SuccessAlert";
import  ErrorAlert  from "../../components/common/ErrorAlert";
import {
  getUser,
  updateUsers,
  clearErrors,
  clearMessage,
} from "@/redux/userSlice";
import { getAllRanks } from "@/redux/rankSlice";
import api from "../../api/axiosInstance";

export default function UserDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { singleuser, loading, error, message } = useSelector(
    (state) => state.users,
  );
  const { admin } = useSelector((state) => state.auth);

  const { allRanks, allRanksLoading } = useSelector((state) => state.rank);

  const [editUser, setEditUser] = useState([]);
  const [changingRank, setChangingRank] = useState(false);

  // OTP States
  const [showOtpSection, setShowOtpSection] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [otpSuccess, setOtpSuccess] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const [pendingUpdateData, setPendingUpdateData] = useState(null);

  useEffect(() => {
    dispatch(getUser(id));
  }, [id]);

  useEffect(() => {
    dispatch(getAllRanks());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }
  }, [error]);

  useEffect(() => {
    if (message) {
      const messageInterval = setInterval(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [message]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditUser((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleRankSelect = (e) => {
    const selectedId = e.target.value;
    if (!selectedId) return;

    const selectedRank = allRanks.find(
      (r) => String(r.id ?? r.rank_id) === String(selectedId),
    );

    if (selectedRank) {
      setEditUser((prev) => ({
        ...prev,
        current_rank: selectedRank.rank_name ?? selectedRank.name,
        rank_id: selectedRank.id ?? selectedRank.rank_id,
      }));
    }
  };

  const handleCancelRankChange = () => {
    setChangingRank(false);
    setEditUser((prev) => {
      const { current_rank, rank_id, ...rest } = prev;
      return rest;
    });
  };

  const sendOTP = async () => {
    try {
      setOtpLoading(true);
      setOtpError("");
      const res = await api.post("/auth/verification");
      const data = res.data;

      if (data?.success !== false) {
        setShowOtpSection(true);
        setOtpSuccess(data?.message || "OTP sent successfully to your email");
        setResendTimer(60);
        setTimeout(() => setOtpSuccess(""), 3000);
        setTimeout(() => {
          document.getElementById("otp-section")?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }, 100);
      } else {
        setOtpError(data?.message || data?.error || "Failed to send OTP");
        setTimeout(() => setOtpError(""), 3000);
      }
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Network error. Please try again.";
      setOtpError(msg);
      setTimeout(() => setOtpError(""), 3000);
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    const otpCode = otp.join("");
    if (otpCode.length !== 6) {
      setOtpError("Please enter complete OTP");
      setTimeout(() => setOtpError(""), 3000);
      return;
    }

    try {
      setOtpLoading(true);
      setOtpError("");
      const res = await api.post("/auth/otp-code", { otp: otpCode });
      const data = res.data;

      if (data?.success) {
        setOtpSuccess(data?.message || "OTP verified successfully!");
        setTimeout(() => {
          dispatch(updateUsers({ id: id, updatedData: pendingUpdateData }));
          setShowOtpSection(false);
          setOtp(["", "", "", "", "", ""]);
          setPendingUpdateData(null);
          setOtpError("");
          setOtpSuccess("");
          setChangingRank(false);
        }, 1000);
      } else {
        const errorMessage = data?.error || data?.message || "Invalid OTP";
        setOtpError(errorMessage);
        setTimeout(() => setOtpError(""), 3000);
      }
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        err?.message ||
        "Network error. Please try again.";
      setOtpError(msg);
      setTimeout(() => setOtpError(""), 3000);
    } finally {
      setOtpLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      setTimeout(() => {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }, 10);
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;
    const newOtp = pastedData.split("").concat(Array(6).fill("")).slice(0, 6);
    setOtp(newOtp);
    const nextEmptyIndex = newOtp.findIndex((digit) => !digit);
    const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
    setTimeout(() => {
      document.getElementById(`otp-${focusIndex}`)?.focus();
    }, 10);
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
        setTimeout(() => {
          document.getElementById(`otp-${index - 1}`)?.focus();
        }, 10);
      } else if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  const handleSaveChanges = async () => {
    if (Object.keys(editUser).length === 0) {
      alert("Please make some changes before saving");
      return;
    }

    const hasRank = "current_rank" in editUser;
    const hasRankId = "rank_id" in editUser;
    if (hasRank !== hasRankId) {
      alert("Please set both Current Rank and Rank ID together");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to update ${singleuser?.username}'s details?`,
    );
    if (!confirmed) return;
    setPendingUpdateData({ ...editUser, updated_at: new Date().toISOString() });
    await sendOTP();
  };

  const handleCancelOtp = () => {
    setShowOtpSection(false);
    setOtp(["", "", "", "", "", ""]);
    setOtpError("");
    setOtpSuccess("");
    setPendingUpdateData(null);
    setResendTimer(0);
  };

  return (
    <>
      <div
        className={`${loading ? "h-[560px] items-center justify-center flex" : "min-h-screen"} bg-[#06020e] text-white p-4 sm:p-6 lg:p-8 font-sans`}
      >
        {loading ? (
          <div className="flex flex-col justify-center items-center py-12 space-y-4">
            <div className="w-12 h-12 border-2 border-purple-500 border-t-[#00f2fe] rounded-full animate-spin"></div>
            <span className="text-slate-400 text-sm font-medium tracking-wide">
              Loading user details...
            </span>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto space-y-5">
            {/* Alerts */}
            {(message || error) && (
              <div className="flex flex-col gap-3">
                {message && <SuccessAlert message={message} />}
                {error && <ErrorAlert error={error} />}
              </div>
            )}

            {/* Profile Cyber Hero Console */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#130526] via-[#0b041c] to-[#05010d] border border-purple-500/40 p-5 sm:p-6 shadow-lg">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
              <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#00f2fe]/80 rounded-tl-sm" />
              <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#eaff00]/80 rounded-br-sm" />

              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="relative shrink-0 w-fit">
                    <div className="absolute -inset-1.5 rounded-full border border-dashed border-[#00f2fe]/45 animate-[spin_18s_linear_infinite]" />
                    <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-purple-600/30 to-[#00f2fe]/20 border border-purple-500/45 flex items-center justify-center">
                      <User className="w-9 h-9 text-[#00f2fe]" />
                    </div>
                    <div
                      className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#0b041c] shadow-[0_0_8px_#34d399]"
                      title="Active"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight capitalize bg-gradient-to-r from-white via-[#00f2fe] to-purple-400 bg-clip-text text-transparent">
                        {singleuser?.fullname || singleuser?.username || "Unknown User"}
                      </h1>
                      <span className="px-2.5 py-0.5 bg-purple-500/20 text-[#00f2fe] border border-[#00f2fe]/40 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        {singleuser?.role || "User"}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#00f2fe]" />
                        {singleuser?.username || "No username"}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-purple-400" />
                        {singleuser?.email || "No email provided"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Unified Segmented Quick Stats HUD */}
                <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-purple-500/25 rounded-xl bg-[#05010d]/90 border border-purple-500/30 overflow-hidden shrink-0">
                  <div className="px-4 py-3">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
                      Total Team
                    </span>
                    <span className="text-lg font-extrabold text-[#eaff00] flex items-center gap-1.5 mt-0.5">
                      <Network className="w-4 h-4 text-[#eaff00]" />
                      {singleuser?.total_team || "0"}
                    </span>
                  </div>
                  <div className="px-4 py-3">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
                      ROI / Day
                    </span>
                    <span className="text-lg font-extrabold text-[#00f2fe] flex items-center gap-1.5 mt-0.5">
                      <DollarSign className="w-4 h-4 text-[#00f2fe]" />
                      {singleuser?.roi_day || "0.00"}
                    </span>
                  </div>
                  <div className="px-4 py-3">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
                      Paid Member
                    </span>
                    <span className="text-lg font-extrabold text-white flex items-center gap-1.5 mt-0.5 capitalize">
                      <Shield
                        className={`w-4 h-4 ${singleuser?.paid_member === "yes" ? "text-emerald-400" : "text-slate-500"}`}
                      />
                      {singleuser?.paid_member || "No"}
                    </span>
                  </div>
                  <div className="px-4 py-3">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
                      Referral Code
                    </span>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-sm sm:text-base font-extrabold text-purple-300 font-mono tracking-wider">
                        {singleuser?.refferal_code || "N/A"}
                      </span>
                      <button
                        type="button"
                        className="p-1 hover:bg-purple-500/20 rounded-md transition-colors text-slate-400 hover:text-[#00f2fe] cursor-pointer"
                        onClick={() => {
                          navigator.clipboard.writeText(
                            singleuser?.refferal_code || "",
                          );
                          alert("Copied!");
                        }}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3-Column Equal-Height Telemetry Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
              {/* Card 1: Dates & Activity */}
              <div className="rounded-2xl bg-[#0b041c] border border-purple-500/35 p-5 flex flex-col justify-between gap-4 shadow-lg">
                <div>
                  <div className="flex items-center gap-2.5 mb-4 border-b border-purple-500/25 pb-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                      Activity Log
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { label: "Last Login", val: singleuser?.last_login },
                      { label: "Created At", val: singleuser?.created_at },
                      { label: "Verified At", val: singleuser?.verify_at },
                      { label: "Updated At", val: singleuser?.updated_at },
                      { label: "Activation Date", val: singleuser?.activation_date },
                    ].map((row) => (
                      <div key={row.label} className="flex justify-between items-center text-xs">
                        <span className="text-slate-400">{row.label}</span>
                        <span className="font-semibold text-white">{row.val || " - "}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card 2: Network & Affiliation */}
              <div className="rounded-2xl bg-[#0b041c] border border-purple-500/35 p-5 flex flex-col justify-between gap-4 shadow-lg">
                <div>
                  <div className="flex items-center gap-2.5 mb-4 border-b border-purple-500/25 pb-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30">
                      <LinkIcon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                      Network & Affiliation
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Referred By</span>
                      <span className="font-semibold text-[#00f2fe]">{singleuser?.reffer_by || " - "}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Level / Month</span>
                      <span className="font-semibold text-white">{singleuser?.level_month || " - "}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">Current Rank</span>
                      <span className="font-bold text-[#eaff00]">{singleuser?.current_rank || "N/A"}</span>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/20 px-3 py-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Account Status</span>
                  <span className="font-bold uppercase text-emerald-400">{singleuser?.status || "unblock"}</span>
                </div>
              </div>

              {/* Card 3: Crypto Wallets */}
              <div className="rounded-2xl bg-[#0b041c] border border-purple-500/35 p-5 flex flex-col justify-between gap-4 shadow-lg xl:col-span-1 md:col-span-2">
                <div>
                  <div className="flex items-center gap-2.5 mb-4 border-b border-purple-500/25 pb-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      <Wallet className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                      Crypto Wallets
                    </h3>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                      BEP20 Address
                    </span>
                    <div className="p-3 bg-[#05010d] rounded-xl border border-purple-500/25 text-xs text-slate-300 font-mono break-all relative pr-9">
                      {singleuser?.bep20 || "No address linked"}
                      {singleuser?.bep20 && (
                        <button
                          type="button"
                          className="absolute right-2 top-2 p-1 bg-[#0b041c] border border-purple-500/30 rounded text-slate-400 hover:text-[#00f2fe] cursor-pointer"
                          onClick={() => {
                            navigator.clipboard.writeText(singleuser?.bep20);
                            alert("Copied!");
                          }}
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-[#05010d]/90 border border-purple-500/20 px-3 py-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>ROI Status</span>
                  <span className="font-bold uppercase text-[#00f2fe]">{singleuser?.roi_status || "open"}</span>
                </div>
              </div>
            </div>

            {/* Editable Section / Account Settings Panel */}
            {!showOtpSection && (
              <div className="relative overflow-hidden rounded-2xl bg-[#0b041c] border border-purple-500/35 shadow-lg">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />
                <div className="border-b border-purple-500/25 bg-[#0e0524]/70 px-5 py-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-purple-500/15 text-[#00f2fe] border border-[#00f2fe]/30">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white tracking-wide">
                        Account Settings
                      </h2>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Manage user profile, statuses, and balances
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-4">
                    <div className="col-span-full">
                      <h3 className="text-[11px] font-bold text-[#00f2fe] uppercase tracking-widest border-b border-purple-500/20 pb-1.5">
                        Identity & Access
                      </h3>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="fullname"
                        key={`fullname-${singleuser?.id}`}
                        defaultValue={singleuser?.fullname ?? ""}
                        onChange={handleChange}
                        placeholder="Enter full name"
                        className="w-full px-3.5 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Username
                      </label>
                      <input
                        type="text"
                        name="username"
                        key={`username-${singleuser?.id}`}
                        defaultValue={singleuser?.username ?? ""}
                        onChange={handleChange}
                        disabled
                        className="w-full px-3.5 py-2 bg-[#05010d] border border-purple-500/20 rounded-xl text-sm text-slate-400 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        key={`email-${singleuser?.id}`}
                        defaultValue={singleuser?.email ?? ""}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Password
                      </label>
                      <input
                        type="text"
                        name="password"
                        key={`password-${singleuser?.id}`}
                        defaultValue={singleuser?.password ?? ""}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Role
                      </label>
                      <select
                        name="role"
                        disabled
                        key={`role-${singleuser?.id}`}
                        defaultValue={singleuser?.role ?? "user"}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 bg-[#05010d] border border-purple-500/20 rounded-xl text-sm text-slate-400 focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed appearance-none"
                      >
                        <option value="user" className="bg-[#0b041c] text-white">User</option>
                        <option value="admin" className="bg-[#0b041c] text-white">Admin</option>
                      </select>
                    </div>

                    <div className="col-span-full mt-2">
                      <h3 className="text-[11px] font-bold text-[#00f2fe] uppercase tracking-widest border-b border-purple-500/20 pb-1.5">
                        Account Statuses
                      </h3>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Account Status
                      </label>
                      <select
                        name="status"
                        defaultValue={singleuser?.status}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-sm text-white focus:outline-none focus:border-[#00f2fe] appearance-none cursor-pointer"
                      >
                        <option value="unblock" className="bg-[#0b041c] text-white">Unblocked</option>
                        <option value="block" className="bg-[#0b041c] text-rose-400">Blocked</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Is Active
                      </label>
                      <select
                        name="is_active"
                        defaultValue={singleuser?.is_active}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-sm text-white focus:outline-none focus:border-[#00f2fe] appearance-none cursor-pointer"
                      >
                        <option value="active" className="bg-[#0b041c] text-white">Active</option>
                        <option value="inactive" className="bg-[#0b041c] text-amber-300">Inactive</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        ROI Status
                      </label>
                      <select
                        name="roi_status"
                        defaultValue={singleuser?.roi_status}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-sm text-white focus:outline-none focus:border-[#00f2fe] appearance-none cursor-pointer"
                      >
                        <option value="open" className="bg-[#0b041c] text-white">Open</option>
                        <option value="close" className="bg-[#0b041c] text-rose-400">Close</option>
                      </select>
                    </div>

                    <div className="col-span-full mt-2">
                      <h3 className="text-[11px] font-bold text-[#00f2fe] uppercase tracking-widest border-b border-purple-500/20 pb-1.5">
                        Rank & Financials
                      </h3>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Current Rank
                      </label>
                      {!changingRank ? (
                        <div className="flex items-center gap-2">
                          <div className="flex-1 px-3.5 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-sm text-white truncate">
                            {singleuser?.current_rank || "N/A"}{" "}
                            <span className="text-slate-400">(ID: {singleuser?.rank_id ?? "-"})</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setChangingRank(true)}
                            className="px-3 py-2 text-xs font-bold text-[#00f2fe] border border-[#00f2fe]/40 bg-[#05010d] rounded-xl hover:bg-purple-500/20 transition-all whitespace-nowrap cursor-pointer"
                          >
                            Change Rank
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <select
                            onChange={handleRankSelect}
                            defaultValue=""
                            disabled={allRanksLoading}
                            className="flex-1 px-3.5 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-sm text-white focus:outline-none focus:border-[#00f2fe] appearance-none cursor-pointer"
                          >
                            <option value="" disabled>
                              {allRanksLoading ? "Loading ranks..." : "Select new rank"}
                            </option>
                            {allRanks.map((r) => (
                              <option
                                key={r.id ?? r.rank_id}
                                value={r.id ?? r.rank_id}
                                className="bg-[#0b041c] text-white"
                              >
                                {r.rank_name ?? r.name} (ID: {r.id ?? r.rank_id})
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={handleCancelRankChange}
                            className="px-3 py-2 text-xs font-semibold text-slate-300 border border-purple-500/30 bg-[#05010d] rounded-xl hover:text-white whitespace-nowrap cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                      {editUser.current_rank && (
                        <p className="text-[10px] text-[#eaff00] mt-1">
                          New rank selected: {editUser.current_rank} (ID: {editUser.rank_id}) — "Save Changes" dabate hi ye apply hoga.
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Wallet Address (BEP20)
                      </label>
                      <input
                        type="text"
                        name="bep20"
                        defaultValue={singleuser?.bep20 || ""}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00f2fe] transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Referred By
                      </label>
                      <input
                        type="text"
                        name="reffer_by"
                        defaultValue={singleuser?.reffer_by}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 bg-[#05010d] border border-purple-500/30 rounded-xl text-sm text-slate-300 focus:outline-none focus:border-[#00f2fe]"
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end mt-6 pt-4 border-t border-purple-500/25">
                    <button
                      className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 text-white rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2 min-w-[160px] justify-center text-xs font-bold cursor-pointer group"
                      onClick={handleSaveChanges}
                      disabled={otpLoading || loading}
                    >
                      {otpLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4 group-hover:scale-110 transition-transform" />
                          <span>Save Changes</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Secure OTP Verification Section */}
            {showOtpSection && (
              <div
                id="otp-section"
                className="rounded-2xl bg-[#0b041c] border border-[#00f2fe]/40 shadow-[0_0_40px_-12px_rgba(0,242,254,0.25)] overflow-hidden mt-6 max-w-xl mx-auto relative"
              >
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00f2fe] via-purple-500 to-[#eaff00]" />

                <div className="p-6 sm:p-8 relative z-10">
                  <div className="flex justify-center mb-5">
                    <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center border border-[#00f2fe]/40">
                      <Lock className="w-6 h-6 text-[#00f2fe]" />
                    </div>
                  </div>

                  <div className="text-center mb-6">
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
                      Security Verification
                    </h2>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-400 max-w-sm mx-auto">
                      To protect this account, please enter the 6-digit authorization code sent to
                      <br />
                      <span className="font-semibold text-[#00f2fe] inline-block mt-1 px-2.5 py-0.5 bg-purple-500/15 rounded border border-[#00f2fe]/30">
                        {admin?.email}
                      </span>
                    </p>
                  </div>

                  {otpError && (
                    <div className="mb-5 p-3 bg-rose-500/15 border border-rose-500/35 rounded-xl flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                      <p className="text-rose-300 text-xs font-medium">{otpError}</p>
                    </div>
                  )}
                  {otpSuccess && (
                    <div className="mb-5 p-3 bg-emerald-500/15 border border-emerald-500/35 rounded-xl flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <p className="text-emerald-300 text-xs font-medium">{otpSuccess}</p>
                    </div>
                  )}

                  <div className="flex justify-center gap-2 mb-6">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        onPaste={index === 0 ? handleOtpPaste : undefined}
                        disabled={otpLoading}
                        className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl sm:text-2xl font-bold bg-[#05010d] border border-purple-500/40 text-white rounded-xl focus:outline-none focus:border-[#00f2fe] transition-all disabled:opacity-50"
                      />
                    ))}
                  </div>

                  <div className="text-center text-xs mb-8">
                    {resendTimer > 0 ? (
                      <p className="text-slate-400 flex items-center justify-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#eaff00] animate-pulse"></span>
                        Resend code available in{" "}
                        <span className="font-bold text-[#eaff00] font-mono text-sm">{resendTimer}s</span>
                      </p>
                    ) : (
                      <button
                        onClick={sendOTP}
                        disabled={otpLoading}
                        className="text-[#00f2fe] hover:underline font-medium transition-colors disabled:opacity-50 inline-flex items-center gap-1.5 px-3 py-1.5 rounded cursor-pointer"
                      >
                        {otpLoading && (
                          <div className="w-3.5 h-3.5 border-2 border-[#00f2fe] border-t-transparent rounded-full animate-spin"></div>
                        )}
                        Resend Authorization Code
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={handleCancelOtp}
                      disabled={otpLoading}
                      className="w-full justify-center rounded-xl bg-[#05010d] border border-purple-500/30 px-4 py-2.5 text-sm font-semibold text-slate-300 hover:text-white disabled:opacity-50 transition-all cursor-pointer"
                    >
                      Cancel Update
                    </button>
                    <button
                      onClick={handleVerifyOTP}
                      disabled={otpLoading || otp.some((d) => !d)}
                      className="w-full justify-center rounded-xl bg-gradient-to-r from-purple-600 to-[#00f2fe]/80 px-4 py-2.5 text-sm font-bold text-white hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 group cursor-pointer"
                    >
                      {otpLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Verifying...</span>
                        </>
                      ) : (
                        <>
                          <Shield className="w-4 h-4 group-hover:scale-110 transition-transform" />
                          <span>Verify & Apply</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
