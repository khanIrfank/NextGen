// Custom-designed vector illustrations for each roadmap phase.
// All original SVG artwork (no external/stock images) using the site's own
// primary/accent gradient system, so nothing here is borrowed from any source.

const Frame = ({ children }) => (
  <svg viewBox="0 0 300 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pv-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="var(--color-primary)" />
        <stop offset="100%" stopColor="var(--color-accent)" />
      </linearGradient>
      <radialGradient id="pv-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.35" />
        <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="150" cy="150" r="140" fill="url(#pv-glow)" />
    {children}
  </svg>
);

export function LaunchVisual() {
  return (
    <Frame>
      <g className="animate-float" style={{ transformOrigin: "150px 150px" }}>
        <path d="M150 60 C185 100 190 150 175 195 L125 195 C110 150 115 100 150 60Z" fill="url(#pv-grad)" />
        <circle cx="150" cy="120" r="14" fill="var(--color-abyss)" opacity="0.5" />
        <path d="M125 195 L105 225 L128 210Z" fill="var(--color-primary-light)" />
        <path d="M175 195 L195 225 L172 210Z" fill="var(--color-primary-light)" />
      </g>
      <path d="M150 205 L138 250 L150 240 L162 250Z" fill="var(--color-accent)" className="animate-pulse-glow" opacity="0.9" />
      <g stroke="var(--color-ink)" strokeOpacity="0.25" strokeDasharray="4 6" fill="none">
        <path d="M60 240 Q150 210 240 240" />
      </g>
      <circle cx="70" cy="80" r="2.5" fill="var(--color-accent)" />
      <circle cx="230" cy="70" r="2" fill="var(--color-ink)" opacity="0.5" />
      <circle cx="220" cy="130" r="2" fill="var(--color-accent)" />
      <circle cx="85" cy="150" r="1.8" fill="var(--color-ink)" opacity="0.4" />
    </Frame>
  );
}

export function GrowthVisual() {
  const bars = [50, 85, 65, 110, 95, 140];
  return (
    <Frame>
      <g>
        {bars.map((h, i) => (
          <rect
            key={i}
            x={70 + i * 26}
            y={215 - h}
            width="16"
            height={h}
            rx="4"
            fill="url(#pv-grad)"
            opacity={0.55 + i * 0.08}
            className="animate-float-slow"
            style={{ animationDelay: `${i * 0.3}s`, transformOrigin: `${78 + i * 26}px 215px` }}
          />
        ))}
      </g>
      <path
        d="M70 190 L96 165 L122 178 L148 130 L174 145 L200 95"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="200" cy="95" r="7" fill="var(--color-accent)" className="animate-pulse-glow" />
      <path d="M190 85 L200 95 L212 78" fill="none" stroke="var(--color-abyss)" strokeWidth="2.5" strokeLinecap="round" />
    </Frame>
  );
}

export function EnterpriseVisual() {
  return (
    <Frame>
      <rect x="95" y="70" width="110" height="150" rx="6" fill="url(#pv-grad)" opacity="0.85" />
      <rect x="60" y="120" width="45" height="100" rx="5" fill="var(--color-navy-light)" stroke="var(--color-primary-light)" strokeOpacity="0.4" />
      <rect x="195" y="100" width="45" height="120" rx="5" fill="var(--color-navy-light)" stroke="var(--color-accent)" strokeOpacity="0.4" />
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 3 }).map((_, c) => (
          <rect
            key={`${r}-${c}`}
            x={110 + c * 26}
            y={85 + r * 28}
            width="14"
            height="16"
            rx="2"
            fill="var(--color-accent)"
            opacity={(r + c) % 2 === 0 ? 0.9 : 0.35}
            className="animate-pulse-glow"
            style={{ animationDelay: `${(r + c) * 0.25}s` }}
          />
        ))
      )}
      <rect x="130" y="200" width="30" height="20" fill="var(--color-abyss)" opacity="0.6" />
    </Frame>
  );
}

export function ExchangeVisual() {
  return (
    <Frame>
      <g className="animate-spin-slower" style={{ transformOrigin: "150px 150px" }}>
        <circle cx="150" cy="150" r="70" fill="none" stroke="url(#pv-grad)" strokeWidth="3" strokeDasharray="10 14" />
      </g>
      <path d="M110 130 H180 M180 130 L165 115 M180 130 L165 145" fill="none" stroke="var(--color-accent)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M190 175 H120 M120 175 L135 160 M120 175 L135 190" fill="none" stroke="var(--color-primary-light)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="150" cy="150" r="26" fill="url(#pv-grad)" />
      <text x="150" y="157" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--color-abyss)" fontFamily="Sora, sans-serif">NG</text>
    </Frame>
  );
}

export function RegionalVisual() {
  return (
    <Frame>
      <circle cx="150" cy="150" r="65" fill="none" stroke="url(#pv-grad)" strokeWidth="2.5" opacity="0.9" />
      <ellipse cx="150" cy="150" rx="65" ry="24" fill="none" stroke="var(--color-ink)" strokeOpacity="0.2" />
      <ellipse cx="150" cy="150" rx="30" ry="65" fill="none" stroke="var(--color-ink)" strokeOpacity="0.2" />
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx="150"
          cy="150"
          r={65 + (i + 1) * 22}
          fill="none"
          stroke="var(--color-accent)"
          strokeOpacity={0.35 - i * 0.1}
          strokeWidth="1.5"
          className="animate-pulse-glow"
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      ))}
      {[
        [150, 85],
        [205, 175],
        [100, 190],
      ].map(([x, y], i) => (
        <g key={i} className="animate-float" style={{ animationDelay: `${i * 0.4}s`, transformOrigin: `${x}px ${y}px` }}>
          <path d={`M${x} ${y - 14} a8 8 0 1 1 0.1 0 Z`} fill="var(--color-accent)" />
          <circle cx={x} cy={y - 18} r="4" fill="var(--color-abyss)" />
        </g>
      ))}
    </Frame>
  );
}

export function BlockchainVisual() {
  const nodes = [
    [95, 100],
    [150, 80],
    [205, 105],
    [95, 200],
    [150, 220],
    [205, 195],
  ];
  return (
    <Frame>
      <g stroke="var(--color-accent)" strokeOpacity="0.4" strokeWidth="2">
        <line x1={nodes[0][0]} y1={nodes[0][1]} x2={nodes[1][0]} y2={nodes[1][1]} />
        <line x1={nodes[1][0]} y1={nodes[1][1]} x2={nodes[2][0]} y2={nodes[2][1]} />
        <line x1={nodes[0][0]} y1={nodes[0][1]} x2={nodes[3][0]} y2={nodes[3][1]} />
        <line x1={nodes[2][0]} y1={nodes[2][1]} x2={nodes[5][0]} y2={nodes[5][1]} />
        <line x1={nodes[3][0]} y1={nodes[3][1]} x2={nodes[4][0]} y2={nodes[4][1]} />
        <line x1={nodes[4][0]} y1={nodes[4][1]} x2={nodes[5][0]} y2={nodes[5][1]} />
        <line x1={nodes[1][0]} y1={nodes[1][1]} x2={nodes[4][0]} y2={nodes[4][1]} />
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i} className="animate-float-slow" style={{ animationDelay: `${i * 0.3}s`, transformOrigin: `${x}px ${y}px` }}>
          <rect x={x - 16} y={y - 16} width="32" height="32" rx="8" fill="url(#pv-grad)" opacity={0.85} transform={`rotate(15 ${x} ${y})`} />
        </g>
      ))}
    </Frame>
  );
}

export function NFTVisual() {
  return (
    <Frame>
      <g className="animate-float-slow" style={{ transformOrigin: "150px 150px" }}>
        <rect x="90" y="70" width="120" height="140" rx="10" fill="var(--color-navy-light)" stroke="url(#pv-grad)" strokeWidth="3" />
        <circle cx="150" cy="125" r="26" fill="url(#pv-grad)" opacity="0.9" />
        <path d="M105 190 L140 155 L165 178 L185 150 L200 190Z" fill="var(--color-primary)" opacity="0.55" />
      </g>
      <rect x="150" y="55" width="60" height="24" rx="12" fill="var(--color-accent)" className="animate-pulse-glow" />
      <text x="180" y="71" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--color-abyss)" fontFamily="Sora, sans-serif">NFT</text>
    </Frame>
  );
}

export function GlobalVisual() {
  return (
    <Frame>
      <circle cx="150" cy="150" r="75" fill="url(#pv-grad)" opacity="0.15" />
      <circle cx="150" cy="150" r="75" fill="none" stroke="url(#pv-grad)" strokeWidth="2.5" />
      <g stroke="var(--color-ink)" strokeOpacity="0.25" fill="none">
        <ellipse cx="150" cy="150" rx="75" ry="28" />
        <ellipse cx="150" cy="150" rx="75" ry="55" />
        <line x1="75" y1="150" x2="225" y2="150" />
      </g>
      <g className="animate-spin-slower" style={{ transformOrigin: "150px 150px" }}>
        <circle cx="150" cy="150" r="100" fill="none" stroke="var(--color-accent)" strokeOpacity="0.4" strokeDasharray="2 10" strokeWidth="2" />
      </g>
      {[
        [150, 75],
        [225, 150],
        [150, 225],
        [75, 150],
        [200, 100],
        [100, 200],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="var(--color-accent)" className="animate-pulse-glow" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
    </Frame>
  );
}
