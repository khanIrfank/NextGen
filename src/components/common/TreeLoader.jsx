import React, { useMemo } from 'react';

/**
 * CyanTreeLoader - A React 19 high-performance loader
 * Visualizes a referral network growing, pulsing on completion, and resetting.
 */
export default function TreeLoader({ isLoading }) {
  const treeData = useMemo(() => ({
    // Center is 100, 100
    root: { x: 100, y: 100 },
    branches: [
      // Level 1: 3 Main nodes
      { id: 'l1-1', x1: 100, y1: 100, x2: 100, y2: 60, delay: 0 },
      { id: 'l1-2', x1: 100, y1: 100, x2: 140, y2: 125, delay: 0.4 },
      { id: 'l1-3', x1: 100, y1: 100, x2: 60, y2: 125, delay: 0.8 },

      // Level 2: Sub-nodes growing from Level 1
      { id: 'l2-1', x1: 100, y1: 60, x2: 80, y2: 35, delay: 1.2 },
      { id: 'l2-2', x1: 100, y1: 60, x2: 120, y2: 35, delay: 1.4 },
      { id: 'l2-3', x1: 140, y1: 125, x2: 165, y2: 115, delay: 1.6 },
      { id: 'l2-4', x1: 140, y1: 125, x2: 155, y2: 150, delay: 1.8 },
      { id: 'l2-5', x1: 60, y1: 125, x2: 35, y2: 115, delay: 2.0 },
      { id: 'l2-6', x1: 60, y1: 125, x2: 45, y2: 150, delay: 2.2 },
    ]
  }), []);

  if (!isLoading) return null;
  return (
    <div className="relative flex h-screen w-full items-center justify-center bg-[#06020e] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(126,34,206,0.22)_0%,rgba(0,242,254,0.08)_40%,transparent_75%)]" />
      {/* Inline styles for loader animations */}
      <style>
        {`
          @keyframes branchGrow {
            0% { stroke-dashoffset: 100; opacity: 0; }
            10% { opacity: 1; }
            100% { stroke-dashoffset: 0; opacity: 1; }
          }

          @keyframes nodePop {
            0% { transform: scale(0); opacity: 0; }
            80% { transform: scale(1.3); opacity: 1; }
            100% { transform: scale(1); opacity: 1; }
          }

          @keyframes globalSequence {
            0%, 5% { opacity: 0; transform: scale(0.9); }
            10%, 75% { opacity: 1; transform: scale(1); }
            80% { transform: scale(1.1); filter: drop-shadow(0 0 14px #00f2fe); }
            85% { transform: scale(1); filter: drop-shadow(0 0 4px #00f2fe); }
            95%, 100% { opacity: 0; transform: scale(1.05); }
          }

          @keyframes rotateSlow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }

          .animate-branch {
            stroke-dasharray: 100;
            stroke-dashoffset: 100;
            animation: branchGrow 4.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          }

          .animate-node {
            transform-origin: center;
            animation: nodePop 4.5s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
          }

          .tree-container {
            animation: globalSequence 4.5s infinite;
            transform-origin: center;
          }

          .rotation-wrapper {
            animation: rotateSlow 20s linear infinite;
          }
        `}
      </style>

      {/* Referral Tree Loader Graphic */}
      <div className="relative h-52 w-52 flex items-center justify-center">
        {/* Background Glow & HUD Ring */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#7e22ce]/25 via-[#00f2fe]/20 to-[#eaff00]/20 blur-[50px] rounded-full animate-pulse" />
        <div className="absolute inset-2 rounded-full border border-dashed border-[#00f2fe]/25 animate-spin" style={{ animationDuration: '14s' }} />

        <svg
          viewBox="0 0 200 200"
          className="relative z-10 w-full h-full rotation-wrapper"
        >
          <g className="tree-container">
            {/* Draw Branches First */}
            {treeData.branches.map((b) => (
              <line
                key={`branch-${b.id}`}
                x1={b.x1}
                y1={b.y1}
                x2={b.x2}
                y2={b.y2}
                stroke="#00f2fe"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="animate-branch"
                style={{ animationDelay: `${b.delay}s` }}
              />
            ))}

            {/* Draw Root Node */}
            <circle
              cx={treeData.root.x}
              cy={treeData.root.y}
              r="6.5"
              fill="#eaff00"
              className="animate-node"
              style={{
                animationDelay: '0s',
                filter: 'drop-shadow(0 0 10px #eaff00)'
              }}
            />

            {/* Draw Sub-Nodes */}
            {treeData.branches.map((b) => (
              <circle
                key={`node-${b.id}`}
                cx={b.x2}
                cy={b.y2}
                r="4"
                fill="#eaff00"
                className="animate-node"
                style={{
                  animationDelay: `${b.delay + 0.3}s`,
                  filter: 'drop-shadow(0 0 6px #eaff00)'
                }}
              />
            ))}
          </g>
        </svg>

        {/* Ambient Floating Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="absolute h-1.5 w-1.5 bg-[#00f2fe] rounded-full animate-ping opacity-35"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: '3s'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// import React, { useMemo } from 'react';

// /**
//  * CyanTreeLoader - A React 19 high-performance loader
//  * Visualizes a referral network growing, pulsing on completion, and resetting.
//  */
// export default function TreeLoader({ isLoading }) {
//   const treeData = useMemo(() => ({
//     // Center is 100, 100
//     root: { x: 100, y: 100 },
//     branches: [
//       // Level 1: 3 Main nodes
//       { id: 'l1-1', x1: 100, y1: 100, x2: 100, y2: 60, delay: 0 },
//       { id: 'l1-2', x1: 100, y1: 100, x2: 140, y2: 125, delay: 0.4 },
//       { id: 'l1-3', x1: 100, y1: 100, x2: 60, y2: 125, delay: 0.8 },

//       // Level 2: Sub-nodes growing from Level 1
//       { id: 'l2-1', x1: 100, y1: 60, x2: 80, y2: 35, delay: 1.2 },
//       { id: 'l2-2', x1: 100, y1: 60, x2: 120, y2: 35, delay: 1.4 },
//       { id: 'l2-3', x1: 140, y1: 125, x2: 165, y2: 115, delay: 1.6 },
//       { id: 'l2-4', x1: 140, y1: 125, x2: 155, y2: 150, delay: 1.8 },
//       { id: 'l2-5', x1: 60, y1: 125, x2: 35, y2: 115, delay: 2.0 },
//       { id: 'l2-6', x1: 60, y1: 125, x2: 45, y2: 150, delay: 2.2 },
//     ]
//   }), []);

//   if (!isLoading) return null;
//   return (
//     <div className="flex h-screen w-full items-center justify-center bg-[#0A0E1A] overflow-hidden">
//       {/* Inline styles for loader animations */}
//       <style>
//         {`
//           @keyframes branchGrow {
//             0% { stroke-dashoffset: 100; opacity: 0; }
//             10% { opacity: 1; }
//             100% { stroke-dashoffset: 0; opacity: 1; }
//           }

//           @keyframes nodePop {
//             0% { transform: scale(0); opacity: 0; }
//             80% { transform: scale(1.3); opacity: 1; }
//             100% { transform: scale(1); opacity: 1; }
//           }

//           @keyframes globalSequence {
//             0%, 5% { opacity: 0; transform: scale(0.9); }
//             10%, 75% { opacity: 1; transform: scale(1); }
//             80% { transform: scale(1.1); filter: drop-shadow(0 0 12px #2A6DD9); }
//             85% { transform: scale(1); filter: drop-shadow(0 0 2px #2A6DD9); }
//             95%, 100% { opacity: 0; transform: scale(1.05); }
//           }

//           @keyframes rotateSlow {
//             from { transform: rotate(0deg); }
//             to { transform: rotate(360deg); }
//           }

//           .animate-branch {
//             stroke-dasharray: 100;
//             stroke-dashoffset: 100;
//             animation: branchGrow 4.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
//           }

//           .animate-node {
//             transform-origin: center;
//             animation: nodePop 4.5s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
//           }

//           .tree-container {
//             animation: globalSequence 4.5s infinite;
//             transform-origin: center;
//           }

//           .rotation-wrapper {
//             animation: rotateSlow 20s linear infinite;
//           }
//         `}
//       </style>

//       {/* Referral Tree Loader Graphic */}
//       <div className="relative h-48 w-48 flex items-center justify-center">
//         {/* Background Glow */}
//         <div className="absolute inset-0 bg-[#2A6DD9]/10 blur-[50px] rounded-full animate-pulse" />

//         <svg
//           viewBox="0 0 200 200"
//           className="relative z-10 w-full h-full rotation-wrapper"
//         >
//           <g className="tree-container">
//             {/* Draw Branches First */}
//             {treeData.branches.map((b) => (
//               <line
//                 key={`branch-${b.id}`}
//                 x1={b.x1}
//                 y1={b.y1}
//                 x2={b.x2}
//                 y2={b.y2}
//                 stroke="#2A6DD9"
//                 strokeWidth="2.5"
//                 strokeLinecap="round"
//                 className="animate-branch"
//                 style={{ animationDelay: `${b.delay}s` }}
//               />
//             ))}

//             {/* Draw Root Node */}
//             <circle
//               cx={treeData.root.x}
//               cy={treeData.root.y}
//               r="6"
//               fill="#C4A684"
//               className="animate-node"
//               style={{
//                 animationDelay: '0s',
//                 filter: 'drop-shadow(0 0 8px rgba(196, 166, 132, 0.8))'
//               }}
//             />

//             {/* Draw Sub-Nodes */}
//             {treeData.branches.map((b) => (
//               <circle
//                 key={`node-${b.id}`}
//                 cx={b.x2}
//                 cy={b.y2}
//                 r="4"
//                 fill="#C4A684"
//                 className="animate-node"
//                 style={{
//                   animationDelay: `${b.delay + 0.3}s`,
//                   filter: 'drop-shadow(0 0 5px rgba(196, 166, 132, 0.6))'
//                 }}
//               />
//             ))}
//           </g>
//         </svg>

//         {/* Ambient Floating Particles */}
//         <div className="absolute inset-0 pointer-events-none">
//           {[...Array(4)].map((_, i) => (
//             <div
//               key={i}
//               className="absolute h-1 w-1 bg-[#C4A684] rounded-full animate-ping opacity-25"
//               style={{
//                 top: `${Math.random() * 100}%`,
//                 left: `${Math.random() * 100}%`,
//                 animationDelay: `${i * 0.5}s`,
//                 animationDuration: '3s'
//               }}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

