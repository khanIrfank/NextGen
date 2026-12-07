// import React from "react";
// import CandleChart from "../../web/charts/CandleChart";
// const Tradings = () => {
//   return (
//     <div className="w-full bg-[#111111] rounded-xl p-4">
//       <h2 className="text-xl font-bold text-ink mb-1">Gold Price Chart</h2>
//       <p className="text-base text-gray-300 mb-4">
//         This chart shows the historical daily price movement of XAU/USD (Gold vs
//         USD). You can change intervals, view details, and analyze trends.
//       </p>
//       <div className="w-full">
//         <CandleChart height={500} />
//       </div>
//     </div>
//   );
// };
// export default Tradings;













import React, { useState, useEffect } from "react";
import CandleChart from "../../web/charts/CandleChart";
import { ChevronLeft, ChevronRight, Calendar, TrendingUp, TrendingDown, Maximize2, Minimize2 } from "lucide-react";

const Tradings = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [chartHeight, setChartHeight] = useState(400);
  const [isMobile, setIsMobile] = useState(false);
  const [activeInterval, setActiveInterval] = useState("1D");

  // Check screen size for responsive adjustments
  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      // Adjust chart height based on screen size
      if (mobile) {
        setChartHeight(300);
      } else if (window.innerWidth < 1024) {
        setChartHeight(380);
      } else {
        setChartHeight(450);
      }
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const intervals = ["1D", "1W", "1M", "3M", "1Y", "ALL"];
  
  const handleIntervalChange = (interval) => {
    setActiveInterval(interval);
    // You can pass this to your CandleChart component if it supports interval change
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  // Sample current price data (you can fetch from API)
  const currentPrice = 2350.75;
  const priceChange = 15.30;
  const priceChangePercent = 0.65;
  const isPositive = priceChange > 0;

  return (
    <div className={`w-full bg-navy border border-border-subtle rounded-2xl overflow-hidden transition-all duration-300 shadow-2xl backdrop-blur-md text-ink ${
      isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''
    }`}>
      
      {/* Header Section - Responsive */}
      <div className="p-4 sm:p-5 border-b border-border-subtle">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-black text-ink tracking-tight mb-1">
              Gold Price Chart
            </h2>
            <p className="text-xs sm:text-sm text-muted font-medium">
              XAU/USD - Live Market Feed
            </p>
          </div>
          
          {/* Price Stats - Responsive */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="text-right">
              <div className="text-xl sm:text-2xl md:text-3xl font-black text-ink font-mono">
                ${currentPrice.toFixed(2)}
              </div>
              <div className={`flex items-center gap-1 text-xs sm:text-sm font-semibold font-mono ${
                isPositive ? 'text-accent' : 'text-rose-400'
              }`}>
                {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                <span>{isPositive ? '+' : ''}{priceChange.toFixed(2)} ({priceChangePercent}%)</span>
              </div>
            </div>
            
            {/* Fullscreen Button - Mobile Optimized */}
            <button
              onClick={toggleFullscreen}
              className="p-2 bg-abyss border border-border-subtle hover:border-primary text-muted hover:text-ink rounded-xl transition-all active:scale-95 cursor-pointer"
              aria-label="Toggle fullscreen"
            >
              {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
            </button>
          </div>
        </div>
        
        {/* Price Description */}
        <p className="text-xs sm:text-sm text-muted mt-3 hidden sm:block">
          This chart shows the historical daily price movement of XAU/USD (Gold vs USD). 
          You can change intervals, view details, and analyze trends.
        </p>
      </div>
      
      {/* Interval Selection */}
      <div className="px-4 sm:px-5 pt-4">
        <div className="flex gap-2 overflow-x-auto pb-2 custom-scroll">
          {intervals.map((interval) => (
            <button
              key={interval}
              onClick={() => handleIntervalChange(interval)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                activeInterval === interval
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'bg-abyss border border-border-subtle text-muted hover:text-ink'
              }`}
            >
              {interval}
            </button>
          ))}
        </div>
      </div>
      
      {/* Chart Container */}
      <div className="p-4 sm:p-5">
        <div className="w-full bg-abyss border border-border-subtle rounded-2xl overflow-hidden shadow-inner">
          <CandleChart height={chartHeight} interval={activeInterval} />
        </div>
      </div>
      
      {/* Chart Stats */}
      <div className="px-4 sm:px-5 pb-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Open", value: "$2,345.20", change: "+0.2%" },
            { label: "High", value: "$2,365.80", change: "+0.8%" },
            { label: "Low", value: "$2,340.50", change: "-0.3%" },
            { label: "Volume", value: "24.5K", change: "+12%" }
          ].map((item, idx) => (
            <div key={idx} className="bg-abyss border border-border-subtle rounded-xl p-3">
              <p className="text-[10px] text-muted font-bold uppercase tracking-wider mb-1">
                {item.label}
              </p>
              <p className="text-sm sm:text-base font-bold font-mono text-ink">{item.value}</p>
              <p className={`text-[10px] font-bold font-mono ${
                item.change.startsWith('+') ? 'text-accent' : 'text-rose-400'
              }`}>
                {item.change}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Update Time */}
      <div className="px-4 sm:px-5 pb-4 border-t border-border-subtle/50 pt-3">
        <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-muted">
          <div className="flex items-center gap-2">
            <Calendar size={14} />
            <span>Last updated: {new Date().toLocaleString()}</span>
          </div>
          <div>
            Live Market Feed
          </div>
        </div>
      </div>

      <style>{`
        .custom-scroll::-webkit-scrollbar {
          height: 3px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.05);
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: var(--color-primary);
          border-radius: 10px;
        }
        
        @media (max-width: 640px) {
          .custom-scroll::-webkit-scrollbar {
            height: 2px;
          }
        }
      `}</style>
    </div>
  );
};

export default Tradings;
