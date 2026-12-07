import { useState, useEffect } from "react";
import { ArrowRight, X, Clock, TrendingUp } from "lucide-react";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

export default function TradeSuccessModal({
  isOpen,
  onClose,
  message,
  coinSymbol,
  tradeAmount,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setShowConfetti(true);

      const timer = setTimeout(() => {
        setShowConfetti(false);
      }, 3000);

      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  if (!isVisible) return null;

  const defaultMessage = "Your Mining Reward was executed successfully!";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md max-h-screen overflow-hidden">
      {showConfetti && <Confetti />}
      <div className="relative w-full max-w-xs sm:max-w-md max-h-[90vh] bg-[var(--color-surface)] border border-[var(--color-border-subtle)] rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col text-[var(--color-ink)]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[var(--color-border-subtle)]/40 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-[var(--color-success-bg)] border border-[var(--color-success-text)]/20 text-[var(--color-success-text)]">
              <TrendingUp className="h-4 h-4 sm:h-5 sm:w-5 text-[var(--color-success-text)]" strokeWidth={2} />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[var(--color-ink)]">Mining Reward!</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-border-subtle)]/40 transition cursor-pointer"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 text-center flex flex-col items-center overflow-y-auto">
          <div className="w-28 h-28 sm:w-36 sm:h-36 shrink-0 flex items-center justify-center">
            <DotLottieReact
              src="https://lottie.host/4e10135e-414d-4861-90c3-09ab818ba484/vim8PySSSG.lottie"
              loop
              autoplay
            />
          </div>
          <p className="text-[var(--color-ink)] text-xs sm:text-base font-semibold my-2">
            {message || defaultMessage}
          </p>

          <div className="flex items-center text-[11px] sm:text-xs text-[var(--color-muted)]">
            <Clock className="h-3.5 w-3.5 mr-1.5 shrink-0 text-[var(--color-primary)]" />
            <span>
              Reward Completed At {new Date().toLocaleTimeString()}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 border-t border-[var(--color-border-subtle)]/40 flex justify-end shrink-0 bg-[var(--color-abyss)]/30">
          <button
            onClick={onClose}
            className="inline-flex items-center px-4 py-2 bg-[var(--color-primary)] text-[var(--color-ink)] font-bold text-xs sm:text-sm rounded-xl hover:opacity-90 active:scale-95 transition cursor-pointer shadow-sm"
          >
            <span>View Portfolio</span>
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Confetti component
const Confetti = () => {
  const colors = [
    "bg-[var(--color-primary)]",
    "bg-[var(--color-success)]",
    "bg-[var(--color-warning)]",
    "bg-[var(--color-accent)]",
  ];

  const pieces = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.floor(Math.random() * 6) + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    delay: Math.random() * 1.5,
    duration: 1 + Math.random() * 2,
    animation: Math.random() > 0.5 ? "fall" : "float",
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className={`absolute rounded-sm ${piece.color}`}
          style={{
            left: piece.left,
            top: `-${piece.size}px`,
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            opacity: 0.8,
          }}
        />
      ))}
    </div>
  );
};




// import { useState, useEffect } from "react";
// import { ArrowRight, X, Clock, TrendingUp } from "lucide-react";
// import { DotLottieReact } from '@lottiefiles/dotlottie-react';
// export default function TradeSuccessModal({
//   isOpen,
//   onClose,
//   message,
//   coinSymbol,
//   tradeAmount,
// }) {
//   const [isVisible, setIsVisible] = useState(false);
//   const [showConfetti, setShowConfetti] = useState(false);

//   useEffect(() => {
//     if (isOpen) {
//       setIsVisible(true);
//       setShowConfetti(true);

//       const timer = setTimeout(() => {
//         setShowConfetti(false);
//       }, 3000);

//       return () => clearTimeout(timer);
//     } else {
//       setIsVisible(false);
//     }
//   }, [isOpen]);

//   if (!isVisible) return null;

//   const defaultMessage = "Your Mining Reward was executed successfully!";

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--color-abyss)] backdrop-blur-sm">
//       {showConfetti && <Confetti />}
//       <div className="relative w-full max-w-md bg-[var(--color-surface)] border border-[var(--color-primary)]/25 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col text-[var(--color-ink)]">
//         {/* Header */}
//         <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-primary)]/10">
//           <div className="flex items-center gap-3">
//             <div className="p-2 rounded-2xl bg-[var(--color-success)] border border-[var(--color-success)] shadow-md">
//               <TrendingUp className="h-5 w-5 text-[var(--color-success)]" strokeWidth={2} />
//             </div>
//             <h3 className="text-lg font-black uppercase tracking-wider font-['Rajdhani',sans-serif] text-[var(--color-ink)]">Mining Reward!</h3>
//           </div>
//           <button
//             onClick={onClose}
//             className="rounded-full p-2 text-[var(--color-text-secondary)]/50 hover:bg-[var(--color-ink)] hover:text-[var(--color-ink)] transition"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Body */}
//         <div className="px-6 py-6 text-center flex flex-col items-center">
//           <DotLottieReact
//             src="https://lottie.host/4e10135e-414d-4861-90c3-09ab818ba484/vim8PySSSG.lottie"
//             loop
//             autoplay
//           />
//           <p className="text-[var(--color-text-secondary)] text-lg font-semibold my-2">
//             {message || defaultMessage}
//           </p>


//           <div className="flex items-center text-sm text-[var(--color-text-secondary)]/60">
//             <Clock className="h-4 w-4 mr-2" />
//             <span>
//               Mining Reward Completed At {new Date().toLocaleTimeString()}
//             </span>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="px-6 py-4 border-t border-[var(--color-primary)]/10 flex justify-end">
//           <button
//             onClick={onClose}
//             className="inline-flex items-center px-5 py-2.5 bg-user-champagne-gold text-user-deep-sapphire font-bold rounded-xl hover:bg-user-champagne-gold/85 shadow-lg shadow-user-champagne-gold/25 transition cursor-pointer"
//           >
//             View Portfolio
//             <ArrowRight className="ml-2 h-4 w-4" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Confetti component (same as before)
// const Confetti = () => {
//   const colors = [
//     "bg-[var(--color-primary)]",
//     "bg-[var(--color-success)]",
//     "bg-[var(--color-primary)]",
//     "bg-[var(--color-warning)]",
//     "bg-[var(--color-accent)]",
//   ];

//   const pieces = Array.from({ length: 80 }, (_, i) => ({
//     id: i,
//     left: `${Math.random() * 100}%`,
//     top: `${Math.random() * 100}%`,
//     size: Math.floor(Math.random() * 8) + 4,
//     color: colors[Math.floor(Math.random() * colors.length)],
//     delay: Math.random() * 1.5,
//     duration: 1 + Math.random() * 2,
//     animation: Math.random() > 0.5 ? "fall" : "float",
//   }));

//   return (
//     <div className="absolute inset-0 pointer-events-none overflow-hidden">
//       {pieces.map((piece) => (
//         <div
//           key={piece.id}
//           className={`absolute rounded-sm ${piece.color} ${piece.animation === "fall"
//             ? "animate-fall-confetti"
//             : "animate-float-confetti"
//             }`}
//           style={{
//             left: piece.left,
//             top: `-${piece.size}px`,
//             width: `${piece.size}px`,
//             height: `${piece.size}px`,
//             animationDelay: `${piece.delay}s`,
//             animationDuration: `${piece.duration}s`,
//             opacity: 0.8,
//           }}
//         />
//       ))}
//     </div>
//   );
// };

