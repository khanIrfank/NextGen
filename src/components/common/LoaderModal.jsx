import React, { useState, useEffect } from "react";
import { motion } from "motion/react";

export default function NextGenLoader({ isLoading }) {
  const [dots, setDots] = useState("");

  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 380);
    return () => clearInterval(interval);
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-7 bg-[#06020e] overflow-hidden">
      {/* Ambient NextGen Glows */}
      <div className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-purple-600/20 blur-[140px]" />
      <div className="pointer-events-none absolute w-[280px] h-[280px] rounded-full bg-[#eaff00]/10 blur-[120px] translate-x-24 translate-y-16" />

      {/* Dual Orbital Ring + NextGen Logo */}
      <div className="relative w-36 h-36 flex items-center justify-center">
        {/* Outer Rotating Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full p-[2px]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0%, #a855f7 35%, #d946ef 65%, #eaff00 90%, transparent 100%)",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        {/* Inner Counter-Rotating Dashed Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-3 rounded-full border border-dashed border-purple-400/40"
        />

        {/* Center Logo */}
        <motion.div
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-22 h-22 rounded-full bg-[#0d051f]/90 border border-white/10 flex items-center justify-center p-3 shadow-[0_0_30px_rgba(168,85,247,0.35)]"
        >
          <img
            src="/logo.png"
            alt="NextGen"
            className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(168,85,247,0.5)]"
          />
        </motion.div>
      </div>

      {/* Brand Text & Progress Strip */}
      <div className="relative z-10 flex flex-col items-center gap-2.5">
        <div className="text-2xl font-extrabold tracking-[0.22em] bg-gradient-to-r from-purple-300 via-fuchsia-300 to-[#eaff00] bg-clip-text text-transparent">
          NEXTGEN
        </div>
        <div className="w-44 h-1 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-[#eaff00]"
          />
        </div>
        <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-zinc-400 m-0">
          Loading{dots}
        </p>
      </div>
    </div>
  );
}
