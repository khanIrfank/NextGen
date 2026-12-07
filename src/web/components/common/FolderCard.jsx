import { useMemo } from "react";
import { motion } from "framer-motion";
import { useTheme } from "./ThemeContext";

export default function FolderCard({ 
  children, 
  bgImage, 
  className = "", 
  innerClassName = "",
  glowColor = "rgba(46,92,255,0.15)",
  hoverEffect = true,
  lightTheme, // optional override
  ...props 
}) {
  const { theme } = useTheme();
  const isLight = lightTheme !== undefined ? lightTheme : theme === "light";

  // Deterministic random border segment highlight
  const borderStyle = useMemo(() => {
    const styles = ["top-bottom", "left-right", "top-left", "top-right", "bottom-left", "bottom-right"];
    return styles[Math.floor(Math.random() * styles.length)];
  }, []);

  return (
    <div 
      className={`clip-folder-card p-[1.5px] transition-all duration-300 group ${
        isLight 
          ? "bg-gradient-to-tr from-[#1a202c]/20 to-[#1a202c]/5 hover:shadow-[0_0_35px_rgba(4a,55,78,0.12)]" 
          : "bg-gradient-to-tr from-white/15 to-white/5 hover:shadow-[0_0_35px_rgba(46,92,255,0.22)]"
      } ${
        hoverEffect ? "hover:-translate-y-2" : ""
      } ${className}`}
      {...props}
    >
      <div 
        className={`clip-folder-card-inner relative w-full h-full flex flex-col overflow-hidden ${
          isLight 
            ? "bg-[#f8fafc]/95 text-[#1e293b]" 
            : "bg-[#0b0e1a]/85 backdrop-blur-xl text-ink"
        } ${innerClassName || "p-8 md:p-10"}`}
      >
        {/* Glowing border highlights based on randomized styles */}
        {(() => {
          const borders = [];
          const borderClass = "absolute bg-gradient-to-r from-primary via-accent to-transparent opacity-40 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-20";
          const borderClassVertical = "absolute bg-gradient-to-b from-primary via-accent to-transparent opacity-40 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-20";

          if (borderStyle.includes("top")) {
            borders.push(
              <div key="top" className={`top-0 inset-x-0 h-[2px] ${borderClass}`} />
            );
          }
          if (borderStyle.includes("bottom")) {
            borders.push(
              <div key="bottom" className={`bottom-0 left-0 w-[calc(100%-24px)] h-[2px] ${borderClass}`} />
            );
          }
          if (borderStyle.includes("left")) {
            borders.push(
              <div key="left" className={`left-0 inset-y-0 w-[2px] ${borderClassVertical}`} />
            );
          }
          if (borderStyle.includes("right")) {
            borders.push(
              <div key="right" className={`right-0 top-0 bottom-[24px] w-[2.5px] ${borderClassVertical}`} />
            );
          }
          return borders;
        })()}

        {/* Background Image overlay */}
        {bgImage && (
          <div 
            className={`absolute inset-0 bg-cover bg-center pointer-events-none transition-all duration-700 ${
              isLight 
                ? "opacity-[0.04] mix-blend-overlay group-hover:scale-105 group-hover:opacity-[0.08]" 
                : "opacity-[0.07] mix-blend-overlay group-hover:scale-105 group-hover:opacity-[0.14]"
            }`}
            style={{ backgroundImage: `url(${bgImage})` }}
          />
        )}

        {/* Outer glowing particle overlay */}
        {!isLight && (
          <div 
            className="absolute -right-14 -top-14 w-48 h-48 rounded-full pointer-events-none blur-3xl transition-opacity duration-500 opacity-60 group-hover:opacity-100" 
            style={{ background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)` }}
          />
        )}

        <div className="relative z-10 flex flex-col h-full">
          {children}
        </div>
      </div>
    </div>
  );
}

// Inner helper component for the folder tab headers (black graphic boxes)
export function FolderTabHeader({ children, className = "", ...props }) {
  return (
    <div 
      className={`clip-folder-tab p-[1.2px] bg-gradient-to-tr from-white/15 to-white/5 rounded-t-2xl ${className}`}
      {...props}
    >
      <div className="clip-folder-tab bg-[#05070f] w-full h-full relative overflow-hidden flex items-center justify-center">
        {/* Subtle grid in tab background */}
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        
        {/* Tech decorative line */}
        <div className="absolute top-4 right-4 flex gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-primary/45" />
          <div className="w-1.5 h-1.5 rounded-full bg-accent/45" />
        </div>

        <div className="relative z-10 w-full h-full">
          {children}
        </div>
      </div>
    </div>
  );
}
