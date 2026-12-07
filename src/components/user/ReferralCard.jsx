import { useState } from "react";
import {
  Check,
  Copy,
  Sparkles,
  Zap,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ReferralCard = ({ user }) => {
  const [isCopied, setIsCopied] = useState(false);
  const [isPasscodeCopied, setIsPasscodeCopied] = useState(false);

  const referralCode =
    user?.refferal_code ||
    user?.referral_code ||
    "";

  const registerUrl = `https://mwtoken.live/registration?refferral=${referralCode}`;

  const handleCopyLink = () => {
    navigator.clipboard
      .writeText(registerUrl)
      .then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2200);
      })
      .catch((err) => {
        console.error("Failed to copy link: ", err);
      });
  };

  const handleCopyPasscode = () => {
    navigator.clipboard
      .writeText(referralCode)
      .then(() => {
        setIsPasscodeCopied(true);
        setTimeout(() => setIsPasscodeCopied(false), 2200);
      })
      .catch((err) => {
        console.error("Failed to copy passcode: ", err);
      });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative w-full h-full flex flex-col justify-between rounded-2xl md:rounded-3xl bg-gradient-to-br from-[#130630]/95 via-[#0b041c]/95 to-[#06020e]/95 backdrop-blur-3xl p-5 sm:p-6 border border-[#00f2fe]/30 overflow-hidden group shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_35px_rgba(0,242,254,0.12)]"
    >
      {/* Laser Top Line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#7e22ce] via-[#00f2fe] to-[#eaff00] shadow-[0_0_15px_rgba(0,242,254,0.6)]" />

      {/* Cyber Corner Tech Reticles */}
      <span className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00f2fe]" />
      <span className="pointer-events-none absolute bottom-3 right-3 w-2.5 h-2.5 border-b-2 border-r-2 border-[#eaff00]" />

      {/* Ambient background bloom */}
      <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#00f2fe]/15 blur-3xl group-hover:bg-[#eaff00]/15 transition-all duration-700" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-44 w-44 rounded-full bg-purple-600/15 blur-3xl opacity-40" />

      <div className="relative z-10 flex flex-col justify-between h-full gap-4">
        {/* Top Header: Passcard Identity */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-2xl bg-[#06020e] border border-[#00f2fe]/40 flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(0,242,254,0.28)]">
              <Zap className="w-5 h-5 text-[#eaff00] fill-[#eaff00]" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#00f2fe] shadow-[0_0_8px_#00f2fe] animate-ping" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#00f2fe]">
                  SYNDICATE NETWORK
                </span>
              </div>
              <h2 className="font-heading text-lg sm:text-xl font-black text-white tracking-tight leading-tight m-0">
                Bring Your Friends Along
              </h2>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full text-[9px] font-mono font-bold bg-[#eaff00]/15 text-[#eaff00] border border-[#eaff00]/30 tracking-wider uppercase shrink-0">
            RADAR 100%
          </span>
        </div>

        <p className="text-xs text-zinc-300 leading-relaxed font-medium">
          Expand your validator syndicate. Distribute your personal uplink pass code to breach team reward milestones and unlock tier dividends.
        </p>

        {/* Cyber Ticket Stub: Pass Code + Uplink Status Side-by-Side */}
        <div className="relative rounded-2xl border border-dashed border-[#00f2fe]/35 bg-[#05020a]/90 p-4 overflow-hidden">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-zinc-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00f2fe]" />
              YOUR PERSONAL PASS CODE
            </span>
            <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
              BEP-20 COMPLIANT
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#090317] border border-purple-500/25">
            <div className="flex items-center gap-2 pl-1.5 min-w-0">
              <span className="text-[#00f2fe] font-mono text-sm">&bull;</span>
              <span className="text-xl sm:text-2xl font-black tracking-[0.24em] text-[#eaff00] font-mono drop-shadow-[0_0_16px_rgba(234,255,0,0.55)] select-all truncate">
                {referralCode}
              </span>
            </div>

            <button
              onClick={handleCopyPasscode}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 cursor-pointer shrink-0 ${
                isPasscodeCopied
                  ? "bg-[#eaff00] text-black shadow-[0_0_15px_rgba(234,255,0,0.6)] font-black"
                  : "bg-[#00f2fe]/15 text-[#00f2fe] hover:bg-[#00f2fe]/25 border border-[#00f2fe]/35"
              }`}
            >
              {isPasscodeCopied ? (
                <>
                  <Check size={12} className="stroke-[3]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Uplink Action Strip */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-zinc-400 flex items-center gap-1.5">
              <Radio className="w-3 h-3 text-[#eaff00] animate-pulse" />
              YOUR MAGIC SYNDICATE LINK
            </span>
            <AnimatePresence>
              {isCopied && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="inline-flex items-center gap-1 text-[10px] text-[#eaff00] font-mono font-bold"
                >
                  <Sparkles size={11} /> Uplink Ready!
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="rounded-xl bg-[#05020a] border border-purple-500/30 px-3 py-2.5 flex items-center justify-between gap-2 overflow-hidden">
            <p className="truncate text-xs font-mono text-zinc-300 select-all leading-none">
              {registerUrl}
            </p>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            whileHover={{ scale: 1.01 }}
            onClick={handleCopyLink}
            className={`flex h-11 w-full items-center justify-center gap-2 rounded-xl text-xs font-black tracking-wider uppercase transition-all duration-300 cursor-pointer ${
              isCopied
                ? "bg-[#eaff00] text-black shadow-[0_0_25px_rgba(234,255,0,0.7)]"
                : "bg-gradient-to-r from-[#00f2fe] via-[#a855f7] to-[#eaff00] text-black shadow-[0_0_22px_rgba(0,242,254,0.3)] hover:shadow-[0_0_32px_rgba(234,255,0,0.55)]"
            }`}
          >
            {isCopied ? (
              <>
                <Check size={16} className="stroke-[3] text-black" />
                <span>Uplink Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy size={15} className="text-black stroke-[2.5]" />
                <span>Copy Magic Link</span>
                <span className="text-sm font-bold">&rarr;</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ReferralCard;


// import { useState } from "react";
// import { Check, Copy, User, Share2 } from "lucide-react";

// const ReferralCard = ({ user }) => {
//   const [isCopied, setIsCopied] = useState(false);

//   const registerUrl = `https://mwtoken.live/registration?refferral=${user?.refferal_code}`;

//   const handleCopy = () => {
//     navigator.clipboard
//       .writeText(registerUrl)
//       .then(() => {
//         setIsCopied(true);
//         setTimeout(() => setIsCopied(false), 2000);
//       })
//       .catch((err) => {
//         console.error("Failed to copy referral link: ", err);
//       });
//   };

//   return (
//     <div className="relative w-full bg-transparent overflow-hiddenp-5 group">

//       {/* Glow Ambient Effect */}
//       <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all duration-500" />

//       {/* Background Grid Pattern */}
//       <div
//         className="pointer-events-none absolute inset-0 opacity-15"
//         style={{
//           backgroundImage: `
//             linear-gradient(rgba(46,92,255,0.06) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(46,92,255,0.06) 1px, transparent 1px)
//           `,
//           backgroundSize: "28px 28px",
//         }}
//       />

//       <div className="relative z-10 flex flex-col gap-3.5">

//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <div className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
//               <Share2 size={14} />
//             </div>
//             <div>
//               <p className="text-[12px] font-extrabold uppercase tracking-[0.25em] text-primary">
//                 Referral Program
//               </p>
//               <h2 className="mt-0.5 text-xl font-bold text-ink">
//                 Invite & Earn
//               </h2>
//             </div>
//           </div>
//         </div>


//         {/* Referral Code */}
//         <div className="rounded-xl border border-border-subtle bg-abyss px-3 py-3 text-center">
//           <p className="text-[12px] uppercase tracking-[0.22em] font-bold text-muted">
//             Your Referral Code
//           </p>

//           <div className="mt-1 break-all text-sm font-black tracking-[0.18em] text-ink font-mono">
//             {user?.refferal_code || "N/A"}
//           </div>
//         </div>

//         {/* Link Section */}
//         <div className="flex flex-col gap-1.5">
//           <div className="flex items-center justify-between">
//             <p className="text-[12px] uppercase tracking-[0.22em] font-bold text-muted">
//               Referral Link
//             </p>

//             {isCopied && (
//               <span className="text-[12px] text-accent font-bold tracking-wider">
//                 Copied to Clipboard!
//               </span>
//             )}
//           </div>

//           <div className="rounded-xl border border-border-subtle bg-abyss p-2">
//             <p className="truncate text-[12px ] text-muted font-mono px-1">
//               {registerUrl}
//             </p>

//             <button
//               onClick={handleCopy}
//               className={`mt-2 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 shadow-sm
//                 ${isCopied
//                   ? "bg-accent text-abyss"
//                   : "bg-primary hover:bg-primary-light shadow-primary/20"
//                 }`}
//             >
//               {isCopied ? <Check size={18} className="stroke-[3]" /> : <Copy size={16} />}
//               {isCopied ? "Copied!" : "Copy Link"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReferralCard;



// import { useState } from "react";
// import { Check, Copy, User, Share2 } from "lucide-react";

// const ReferralCard = ({ user }) => {
//   const [isCopied, setIsCopied] = useState(false);

//   const registerUrl = `https://mwtoken.live/registration?refferral=${user?.refferal_code}`;

//   const handleCopy = () => {
//     navigator.clipboard
//       .writeText(registerUrl)
//       .then(() => {
//         setIsCopied(true);
//         setTimeout(() => setIsCopied(false), 2000);
//       })
//       .catch((err) => {
//         console.error("Failed to copy referral link: ", err);
//       });
//   };

//   return (
//     <div className="relative w-full overflow-hidden rounded-2xl border border-border-subtle bg-navy p-5 shadow-md backdrop-blur-md group">

//       {/* Glow Ambient Effect */}
//       <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all duration-500" />

//       {/* Background Grid Pattern */}
//       <div
//         className="pointer-events-none absolute inset-0 opacity-15"
//         style={{
//           backgroundImage: `
//             linear-gradient(rgba(46,92,255,0.06) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(46,92,255,0.06) 1px, transparent 1px)
//           `,
//           backgroundSize: "28px 28px",
//         }}
//       />

//       <div className="relative z-10 flex flex-col gap-3.5">

//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <div className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
//               <Share2 size={14} />
//             </div>
//             <div>
//               <p className="text-[12px] font-extrabold uppercase tracking-[0.25em] text-primary">
//                 Referral Program
//               </p>
//               <h2 className="mt-0.5 text-xl font-bold text-ink">
//                 Invite & Earn
//               </h2>
//             </div>
//           </div>
//         </div>

//         {/* Referred By */}
//         <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-abyss px-3.5 py-2.5">
//           <div>
//             <p className="text-[12px] uppercase tracking-[0.2em] font-bold text-muted">
//               Referred By
//             </p>

//             <p className="mt-0.5 text-xs font-semibold text-ink font-mono">
//               {user?.reffer_by || "N/A"}
//             </p>
//           </div>

//           <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary">
//             <User size={13} />
//           </div>
//         </div>

//         {/* Referral Code */}
//         <div className="rounded-xl border border-border-subtle bg-abyss px-3 py-3 text-center">
//           <p className="text-[12px] uppercase tracking-[0.22em] font-bold text-muted">
//             Your Referral Code
//           </p>

//           <div className="mt-1 break-all text-sm font-black tracking-[0.18em] text-ink font-mono">
//             {user?.refferal_code || "N/A"}
//           </div>
//         </div>

//         {/* Link Section */}
//         <div className="flex flex-col gap-1.5">
//           <div className="flex items-center justify-between">
//             <p className="text-[12px] uppercase tracking-[0.22em] font-bold text-muted">
//               Referral Link
//             </p>

//             {isCopied && (
//               <span className="text-[12px] text-accent font-bold tracking-wider">
//                 Copied to Clipboard!
//               </span>
//             )}
//           </div>

//           <div className="rounded-xl border border-border-subtle bg-abyss p-2">
//             <p className="truncate text-[12px ] text-muted font-mono px-1">
//               {registerUrl}
//             </p>

//             <button
//               onClick={handleCopy}
//               className={`mt-2 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 shadow-sm
//                 ${isCopied
//                   ? "bg-accent text-abyss"
//                   : "bg-primary hover:bg-primary-light shadow-primary/20"
//                 }`}
//             >
//               {isCopied ? <Check size={18} className="stroke-[3]" /> : <Copy size={16} />}
//               {isCopied ? "Copied!" : "Copy Link"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReferralCard;
