// CandleChart.jsx
import React, { useEffect, useRef, memo } from "react";
import { Activity, TrendingUp, BarChart3, Maximize2, ShieldCheck } from "lucide-react";

function CandleChart({ height }) {
  const container = useRef();

  useEffect(() => {
    if (!container.current) return;

    container.current.innerHTML = "";

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `
      {
        "allow_symbol_change": true,
        "calendar": false,
        "details": false,
        "hide_side_toolbar": false,
        "hide_top_toolbar": false,
        "hide_legend": false,
        "hide_volume": false,
        "hotlist": false,
        "interval": "D",
        "locale": "en",
        "save_image": true,
        "style": "1",
        "symbol": "BITSTAMP:BTCUSD",
        "theme": "light",
        "timezone": "Etc/UTC",
        "backgroundColor": "#FFFFFF",
        "gridColor": "rgba(0, 0, 0, 0.05)",
        "watchlist": [],
        "withdateranges": true,
        "studies": ["RSI@tv-basicstudies"],
        "autosize": true
      }`;

    container.current.appendChild(script);
  }, []);

  return (
    <div className="w-full h-full flex flex-col">
      <div className="relative rounded-2xl md:rounded-[2.5rem] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-xl overflow-hidden transition-all duration-500 hover:border-[var(--color-border)] group flex-1 flex flex-col">
        
        {/* 1. Animated Glow Background */}
        <div className="absolute top-0 right-0 w-[200px] h-[200px] md:w-[300px] md:h-[300px] bg-blue-600/10 blur-[100px] md:blur-[120px] rounded-full pointer-events-none group-hover:bg-blue-600/15 transition-all duration-700"></div>


        {/* 3. The Chart Container */}
        <div className="p-2 md:p-4 flex-1 flex flex-col min-h-[350px] md:min-h-[400px] lg:min-h-[500px]">
          <div className="relative rounded-2xl md:rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden shadow-inner flex-1 flex flex-col">
            <div
              className="tradingview-widget-container w-full flex-1"
              ref={container}
            >
              <div className="tradingview-widget-container__widget h-full"></div>
            </div>
            
            {/* Custom Overlay Bottom Right */}
            <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4 hidden sm:flex items-center gap-2 bg-[var(--color-surface)]/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[var(--color-border)] z-10">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[9px] font-black text-[var(--color-text-primary)] uppercase tracking-tighter">Engine: TV-Advanced</span>
            </div>
          </div>
        </div>

        {/* 4. Footer Info Bar */}
        <div className="px-4 md:px-8 pb-4 md:pb-6 pt-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
             <div className="flex flex-col">
                <span className="text-[8px] font-black text-[var(--color-text-secondary)] uppercase tracking-widest">Timeframe</span>
                <span className="text-[10px] font-bold text-blue-400">24H / Daily</span>
             </div>
             <div className="w-[1px] h-6 bg-white/10"></div>
             <div className="flex flex-col">
                <span className="text-[8px] font-black text-[var(--color-text-secondary)] uppercase tracking-widest">Indicators</span>
                <span className="text-[10px] font-bold text-blue-400">RSI / Volume</span>
             </div>
          </div>
          
          <div className="flex items-center gap-2">
            <BarChart3 size={14} className="text-[var(--color-text-secondary)]" />
            <span className="text-[10px] font-black text-[var(--color-text-secondary)] uppercase tracking-[0.2em]">Live Analytics Stream</span>
          </div>
        </div>

        {/* Futuristic Corner Corner Guards */}
        <div className="absolute top-0 left-0 w-8 h-8 md:w-12 md:h-12 border-l-2 md:border-l-4 border-t-2 md:border-t-4 border-blue-600/30 rounded-tl-2xl md:rounded-tl-[2.5rem] pointer-events-none group-hover:border-blue-600 transition-all"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 md:w-12 md:h-12 border-r-2 md:border-r-4 border-b-2 md:border-b-4 border-blue-600/30 rounded-br-2xl md:rounded-br-[2.5rem] pointer-events-none group-hover:border-blue-600 transition-all"></div>
      </div>
    </div>
  );
}

export default memo(CandleChart);

// // CandleChart.jsx
// import React, { useEffect, useRef, memo } from "react";
// import { Activity, TrendingUp, BarChart3, Maximize2, ShieldCheck } from "lucide-react";

// function CandleChart({ height }) {
//   const container = useRef();

//   useEffect(() => {
//     if (!container.current) return;

//     container.current.innerHTML = "";

//     const script = document.createElement("script");
//     script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
//     script.type = "text/javascript";
//     script.async = true;
//     script.innerHTML = `
//       {
//         "allow_symbol_change": true,
//         "calendar": false,
//         "details": false,
//         "hide_side_toolbar": false,
//         "hide_top_toolbar": false,
//         "hide_legend": false,
//         "hide_volume": false,
//         "hotlist": false,
//         "interval": "D",
//         "locale": "en",
//         "save_image": true,
//         "style": "1",
//         "symbol": "BITSTAMP:BTCUSD",
//         "theme": "light",
//         "timezone": "Etc/UTC",
//         "backgroundColor": "#FFFFFF",
//         "gridColor": "rgba(0, 0, 0, 0.05)",
//         "watchlist": [],
//         "withdateranges": true,
//         "studies": ["RSI@tv-basicstudies"],
//         "autosize": true,
//         "height": "${height}"
//       }`;

//     container.current.appendChild(script);
//   }, [height]);

//   return (
//     <div className="w-full px-2 py-4">
//       <div className="relative rounded-[2.5rem] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-xl overflow-hidden transition-all duration-500 hover:border-[var(--color-border)] group">
        
//         {/* 1. Animated Glow Background */}
//         <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none group-hover:bg-blue-600/15 transition-all duration-700"></div>

//         {/* 2. Cyberpunk Header Section */}
//         <div className="relative px-6 py-5 border-b border-[var(--color-border)] bg-gradient-to-b from-blue-500/5 to-transparent">
//           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//             <div className="flex items-center gap-4">
//               <div className="relative">
//                 <div className="w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center border border-[var(--color-border)] shadow-[0_0_15px_rgba(59,130,246,0.2)]">
//                   <TrendingUp className="w-6 h-6 text-blue-400" />
//                 </div>
//                 <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[var(--color-surface)] rounded-full flex items-center justify-center">
//                   <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse shadow-[0_0_8px_#3b82f6]"></div>
//                 </div>
//               </div>
//               <div>
//                 <h3 className="text-lg font-black text-[var(--color-text-primary)] uppercase tracking-tighter flex items-center gap-2">
//                   Market <span className="text-blue-500">Intelligence</span>
//                 </h3>
//                 <div className="flex items-center gap-2 mt-1">
//                   <span className="px-2 py-0.5 rounded bg-blue-500/10 text-[10px] font-black text-blue-400 border border-[var(--color-border)] tracking-widest">GOLD / USD</span>
//                   <span className="text-[10px] font-bold text-[var(--color-text-secondary)] uppercase tracking-widest">D1 Analysis</span>
//                 </div>
//               </div>
//             </div>

//             {/* Right Side Stats/Badges */}
//             <div className="flex items-center gap-3">
//               <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-black/5 rounded-2xl border border-[var(--color-border)]">
//                 <ShieldCheck size={14} className="text-blue-500" />
//                 <span className="text-[10px] font-black text-[var(--color-text-secondary)] uppercase tracking-widest">Verified Feed</span>
//               </div>
//               {/* <div className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-2xl shadow-[0_0_20px_rgba(59,130,246,0.3)] cursor-pointer hover:scale-105 transition-transform">
//                 <Maximize2 size={14} className="text-[var(--color-text-primary)]" />
//                 <span className="text-[10px] font-black text-[var(--color-text-primary)] uppercase">Fullscreen</span>
//               </div> */}
//             </div>
//           </div>
//         </div>

//         {/* 3. The Chart Container */}
//         <div className="p-4">
//           <div className="relative rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden shadow-inner">
//             <div
//               className="tradingview-widget-container w-full"
//               ref={container}
//             >
//               <div className="tradingview-widget-container__widget"></div>
//             </div>
            
//             {/* Custom Overlay Bottom Right */}
//             <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-[var(--color-surface)]/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[var(--color-border)] z-10">
//               <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
//               <span className="text-[9px] font-black text-[var(--color-text-primary)] uppercase tracking-tighter">Engine: TV-Advanced</span>
//             </div>
//           </div>
//         </div>

//         {/* 4. Footer Info Bar */}
//         <div className="px-8 pb-6 pt-2 flex items-center justify-between">
//           <div className="flex items-center gap-6">
//              <div className="flex flex-col">
//                 <span className="text-[8px] font-black text-[var(--color-text-secondary)] uppercase tracking-widest">Timeframe</span>
//                 <span className="text-[10px] font-bold text-blue-400">24H / Daily</span>
//              </div>
//              <div className="w-[1px] h-6 bg-white/10"></div>
//              <div className="flex flex-col">
//                 <span className="text-[8px] font-black text-[var(--color-text-secondary)] uppercase tracking-widest">Indicators</span>
//                 <span className="text-[10px] font-bold text-blue-400">RSI / Volume</span>
//              </div>
//           </div>
          
//           <div className="flex items-center gap-2">
//             <BarChart3 size={14} className="text-[var(--color-text-secondary)]" />
//             <span className="text-[10px] font-black text-[var(--color-text-secondary)] uppercase tracking-[0.2em]">Live Analytics Stream</span>
//           </div>
//         </div>

//         {/* Futuristic Corner Corner Guards */}
//         <div className="absolute top-0 left-0 w-12 h-12 border-l-4 border-t-4 border-blue-600/30 rounded-tl-[2.5rem] pointer-events-none group-hover:border-blue-600 transition-all"></div>
//         <div className="absolute bottom-0 right-0 w-12 h-12 border-r-4 border-b-4 border-blue-600/30 rounded-br-[2.5rem] pointer-events-none group-hover:border-blue-600 transition-all"></div>
//       </div>
//     </div>
//   );
// }

// export default memo(CandleChart);