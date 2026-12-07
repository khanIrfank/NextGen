import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { makeTrade } from "../redux/tradeSlice";
import { ArrowRight, X, Clock, TrendingUp, Zap, Coins, Wallet } from "lucide-react";
import axios from "axios";
import { FaHome } from "react-icons/fa";
export function TradeSuccessModal({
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

  const defaultMessage = "Congratulations! Your share of the hotel income has been credited!";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-abyss/80 backdrop-blur-md">
      {showConfetti && <Confetti />}

      <div className="relative w-full max-w-md bg-navy rounded-xl shadow-[0_0_50px_rgba(42,109,217,0.25)] border border-primary/25 overflow-hidden">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-200 transition-colors cursor-pointer"
        >
          <X size={24} />
        </button>

        <div className="px-6 pt-8 pb-6 text-center">
          {/* Success icon with animated gradient */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary)] rounded-full blur-md opacity-75 animate-pulse"></div>
              <div className="relative rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary)] p-3 shadow-lg">
                <FaHome className="h-10 w-10 text-ink" strokeWidth={2} />
              </div>
            </div>
          </div>

          {/* Heading */}
          <h3 className="font-['Orbitron',sans-serif] text-2xl font-black text-ink mb-2 uppercase tracking-wide">
            Roi Collected Successfully!
          </h3>

          {/* Message */}
          <p className="text-muted/80 mb-6">
            {message || defaultMessage}
          </p>

          {/* Trade details card */}
 

          {/* Additional info */}
          {/* <div className="flex items-center justify-center text-sm text-gray-400 mb-6">
            <Clock className="h-4 w-4 mr-2" />
            <span>Trade completed at {new Date().toLocaleTimeString()}</span>
          </div> */}

          {/* Action button */}
          <button
            onClick={onClose}
            className="w-full py-3 px-4 bg-primary hover:bg-primary-light text-[var(--color-text-primary)] font-bold rounded-xl hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-primary/20 flex items-center justify-center cursor-pointer"
          >
            View Portfolio
            <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Confetti component for celebration effect
const Confetti = () => {
  const colors = [
    "bg-primary",
    "bg-primary",
    "bg-navy-light",
    "bg-emerald-400",
    "bg-amber-400",
  ];

  // Generate random confetti pieces
  const pieces = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.floor(Math.random() * 8) + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    delay: Math.random() * 1.5,
    duration: 1 + Math.random() * 2,
    animation: Math.random() > 0.5 ? 'fall' : 'float',
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className={`absolute rounded-sm ${piece.color} ${
            piece.animation === 'fall' 
              ? 'animate-fall-confetti' 
              : 'animate-float-confetti'
          }`}
          style={{
            left: piece.left,
            top: `-${piece.size}px`,
            width: `${piece.size}px`,
            height: `${piece.size}px`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            opacity: 0.8,
          }}
        />
      ))}
    </div>
  );
};

