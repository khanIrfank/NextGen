import React, { useState, useEffect } from "react";
import { motion } from "motion/react";

export default function MiracleWorldLoader({ isLoading }) {
  const [dots, setDots] = useState("");

  // Handles the typing "..." animation for the loading text
  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 375);
    return () => clearInterval(interval);
  }, [isLoading]);

  if (!isLoading) return null;

  // Cyber-Neon Brand Colors
  const mwBlueLight = "#00f2fe";
  const mwBluePrimary = "#c026d3";
  const mwLimeAccent = "#eaff00";

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-8 bg-[#06020e] overflow-hidden font-['Montserrat',sans-serif]">
      {/* Cyber HUD Ambient Glow & Subtle Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(126,34,206,0.22)_0%,rgba(0,242,254,0.08)_35%,transparent_70%)]" />
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe] to-transparent opacity-60" />

      {/* Main Logo Container */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[180px] h-[180px]"
      >
        <svg
          className="w-full h-full overflow-visible drop-shadow-[0_0_20px_rgba(0,242,254,0.25)]"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Base Globe Circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={mwBlueLight}
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
          />

          {/* Globe Grid Lines (Latitudes and Longitudes) */}
          <motion.path
            d="M 10 50 Q 50 10 90 50"
            fill="none"
            stroke={mwBlueLight}
            strokeOpacity="0.65"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.4 }}
          />
          <motion.path
            d="M 10 50 Q 50 90 90 50"
            fill="none"
            stroke={mwBlueLight}
            strokeOpacity="0.65"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.6 }}
          />
          <motion.path
            d="M 50 10 Q 10 50 50 90"
            fill="none"
            stroke={mwBlueLight}
            strokeOpacity="0.65"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.8 }}
          />
          <motion.path
            d="M 50 10 Q 90 50 50 90"
            fill="none"
            stroke={mwBlueLight}
            strokeOpacity="0.65"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeOut", delay: 1.0 }}
          />

          {/* Dynamic Orbit Rings */}
          
          {/* Tilted Ring 1 - Inner */}
          <g transform="rotate(30 50 50)">
            <motion.ellipse
              cx="50"
              cy="50"
              rx="45"
              ry="15"
              fill="none"
              stroke={mwBlueLight}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="40 60"
              initial={{ strokeDashoffset: 100 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
          </g>

          {/* Tilted Ring 2 - Outer */}
          <g transform="rotate(-20 50 50)">
            <motion.ellipse
              cx="50"
              cy="50"
              rx="48"
              ry="20"
              fill="none"
              stroke={mwBluePrimary}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="45 55"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: 100 }} // Reversed direction
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />
          </g>

          {/* Tilted Ring 3 - Thick Swoosh */}
          <g transform="rotate(15 50 50)">
            <motion.ellipse
              cx="50"
              cy="50"
              rx="42"
              ry="12"
              fill="none"
              stroke={mwLimeAccent}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="25 75"
              initial={{ strokeDashoffset: 100 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </g>

          {/* Centered 'NG' Letters */}
          <g transform="translate(27.5, 32.5)">
            <motion.g
              style={{ transformOrigin: "22.5px 17.5px" }}
              initial={{ opacity: 0, scale: 0.5, fill: mwBlueLight }}
              animate={{
                opacity: 1,
                scale: [1.1, 1.15, 1.1],
                fill: [mwBlueLight, mwLimeAccent, mwBlueLight],
                filter: [
                  "drop-shadow(0px 0px 4px rgba(0, 242, 254, 0.45))",
                  "drop-shadow(0px 0px 12px rgba(234, 255, 0, 0.7))",
                  "drop-shadow(0px 0px 4px rgba(0, 242, 254, 0.45))",
                ],
              }}
              transition={{
                opacity: { duration: 0.8, delay: 1.5, ease: [0.175, 0.885, 0.32, 1.275] },
                scale: { duration: 4, delay: 2.3, repeat: Infinity, ease: "easeInOut" },
                fill: { duration: 4, delay: 2.3, repeat: Infinity, ease: "easeInOut" },
                filter: { duration: 4, delay: 2.3, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <text
                x="22.5"
                y="23"
                textAnchor="middle"
                fontSize="18"
                fontWeight="800"
                fontFamily="Sora, sans-serif"
                letterSpacing="1"
              >
                NG
              </text>
            </motion.g>
          </g>
        </svg>
      </motion.div>

      {/* Brand & Loading Text Container */}
      <div className="relative z-10 flex flex-col items-center gap-2.5">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 1.8 }}
          className="text-2xl font-extrabold tracking-[3px] text-white drop-shadow-[0_0_12px_rgba(0,242,254,0.35)]"
        >
          NEXTGEN
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 2.2 }}
          className="text-[13px] font-semibold tracking-[4px] uppercase relative text-[#00f2fe]"
        >
          Loading<span className="absolute left-full w-8 tracking-[2px] text-[#eaff00]">{dots}</span>
        </motion.div>
      </div>
    </div>
  );
}


// import React from "react";
// import { motion } from 'motion/react';

// export default function Loader({ isLoading }) {
//   if (!isLoading) return null;

//   return (
//     <>
//       <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[var(--color-abyss)] overflow-hidden">
//         {/* Background Ambient Glow */}
//         <div
//           className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full pointer-events-none opacity-10 blur-[100px] bg-[var(--color-primary)]"
//         />

//         {/* Main Loader Container with Perspective */}
//         <div className="relative w-40 h-40 flex items-center justify-center [perspective:800px]">

//           {/* Central mw Text */}
//           <motion.div
//             animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.8, 1, 0.8] }}
//             transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
//             className="absolute z-10 flex items-center justify-center"
//           >
//             <span className="text-2xl font-black tracking-widest text-gradient">
//               mw
//             </span>
//           </motion.div>

//           {/* Inner Ring (Primary) */}
//           <div className="absolute w-20 h-20" style={{ transform: 'rotateX(70deg) rotateY(30deg)' }}>
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
//               className="w-full h-full rounded-full border-2 border-t-[var(--color-primary)] border-b-[var(--color-primary)] border-l-[var(--color-primary)]/30 border-r-[var(--color-primary)]/30"
//             />
//           </div>

//           {/* Outer Ring (Accent) */}
//           <div className="absolute w-28 h-28" style={{ transform: 'rotateX(60deg) rotateY(-40deg)' }}>
//             <motion.div
//               animate={{ rotate: -360 }}
//               transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
//               className="w-full h-full rounded-full border-2 border-l-[var(--color-accent)] border-r-[var(--color-accent)] border-t-[var(--color-accent)]/20 border-b-[var(--color-accent)]/20"
//             />
//           </div>

//           {/* Grand Orbiting Track (Flat) */}
//           <motion.div
//             animate={{ rotate: 360 }}
//             transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
//             className="absolute w-36 h-36 rounded-full border border-dashed border-[var(--color-navy-light)]"
//           >
//             {/* Orbiting Tech Nodes */}
//             <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--color-primary)]" />
//             <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--color-accent)]" />
//           </motion.div>

//         </div>
//       </div>
//     </>
//   );
// }
