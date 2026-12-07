import {
  Users,
  ShieldCheck,
  Zap,
  Globe,
  Fingerprint,
  Radio,
  Cpu,
} from "lucide-react";

const UserOverview = ({ data, user, tradellimit }) => {
  const activeUser = user || data?.user || {};
  const activeCount = Number(
    data?.totalDirectActiveMembers ??
    data?.totalActiveMembers ??
    activeUser?.active_members ??
    0
  ).toLocaleString();
  const inactiveCount = Number(
    data?.totalDirectInactiveMembers ??
    data?.totalInactiveMembers ??
    activeUser?.inactive_members ??
    0
  ).toLocaleString();
  const rawAddress =
    activeUser?.bep20_address ||
    activeUser?.bep20 ||
    activeUser?.wallet_address ||
    activeUser?.address ||
    "";
  const addressFormatted = rawAddress
    ? `${rawAddress.substring(0, 6)}...${rawAddress.substring(rawAddress.length - 4)}`
    : "N/A";

  const overviewItems = [
    {
      icon: ShieldCheck,
      value: activeCount,
      label: "Active Nodes",
      subLabel: "Verified online",
      color: "#eaff00",
      accentBg: "rgba(234, 255, 0, 0.12)",
      borderColor: "rgba(234, 255, 0, 0.35)",
      glow: "0 0 15px rgba(234, 255, 0, 0.25)",
      tag: "ONLINE",
    },
    {
      icon: Users,
      value: inactiveCount,
      label: "Inactive Nodes",
      subLabel: "Pending activation",
      color: "#94a3b8",
      accentBg: "rgba(148, 163, 184, 0.1)",
      borderColor: "rgba(148, 163, 184, 0.25)",
      glow: "none",
      tag: "IDLE",
    },
    {
      icon: Globe,
      value: addressFormatted,
      label: "Node Address",
      subLabel: "BEP-20 Identity",
      color: "#c084fc",
      accentBg: "rgba(192, 132, 252, 0.12)",
      borderColor: "rgba(192, 132, 252, 0.3)",
      glow: "0 0 15px rgba(192, 132, 252, 0.2)",
      tag: "BSC",
    },
  ];

  return (
    <div className="w-full h-full bg-transparent flex flex-col justify-between gap-4">
      {/* HUD Telemetry Bar */}
      <div className="flex items-center justify-between pb-2.5 border-b border-[#00f2fe]/20">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#00f2fe]/15 border border-[#00f2fe]/35 text-[#00f2fe] shadow-[0_0_12px_rgba(0,242,254,0.25)]">
            <Radio className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-white leading-none">
              Network Telemetry
            </h3>
            <p className="text-[9px] font-mono text-zinc-400 tracking-widest uppercase mt-1">
              Live Node Synchronizer
            </p>
          </div>
        </div>

        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-[#eaff00]/15 text-[#eaff00] border border-[#eaff00]/30 tracking-widest uppercase">
          RADAR 100%
        </span>
      </div>

      {/* 2+1 Asymmetric Cyber Telemetry Matrix */}
      <div className="grid grid-cols-2 gap-3 flex-1">
        {overviewItems.slice(0, 2).map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="group relative flex flex-col justify-between p-3.5 rounded-2xl bg-[#05020a]/90 border border-purple-500/25 hover:border-[#00f2fe]/60 transition-all duration-300 shadow-inner overflow-hidden hover:-translate-y-0.5"
            >
              <div
                className="pointer-events-none absolute top-0 inset-x-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                style={{ background: item.color }}
              />
              <div className="flex items-center justify-between gap-1.5 mb-2">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border transition-transform group-hover:scale-110"
                  style={{
                    color: item.color,
                    backgroundColor: item.accentBg,
                    borderColor: item.borderColor,
                  }}
                >
                  <Icon size={15} strokeWidth={2.2} />
                </div>
                <span
                  className="text-[8px] font-mono font-bold px-1.5 py-0.5 rounded border"
                  style={{
                    color: item.color,
                    borderColor: `color-mix(in srgb, ${item.color} 35%, transparent)`,
                    background: `color-mix(in srgb, ${item.color} 12%, transparent)`,
                  }}
                >
                  {item.tag}
                </span>
              </div>

              <div>
                <span
                  className="block text-xl sm:text-2xl font-black font-mono tracking-tight leading-none"
                  style={{ color: item.color }}
                >
                  {item.value}
                </span>
                <p className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider mt-1.5">
                  {item.label}
                </p>
                <p className="text-[9px] text-zinc-500 font-mono truncate">
                  {item.subLabel}
                </p>
              </div>
            </div>
          );
        })}

        {/* Full-Width BEP-20 Identity Pod */}
        {(() => {
          const item = overviewItems[2];
          const Icon = item.icon;
          return (
            <div className="col-span-2 group relative flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-[#090317]/95 via-[#06020e]/95 to-[#120729]/95 border border-purple-500/30 hover:border-[#eaff00]/60 transition-all duration-300 overflow-hidden">
              <div className="pointer-events-none absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-gradient-to-b from-[#00f2fe] via-[#c026d3] to-[#eaff00]" />
              <div className="flex items-center gap-3 min-w-0 pl-2">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border"
                  style={{
                    color: item.color,
                    backgroundColor: item.accentBg,
                    borderColor: item.borderColor,
                  }}
                >
                  <Icon size={17} strokeWidth={2.2} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider">
                      {item.label}
                    </span>
                    <span
                      className="text-[8px] font-mono font-bold px-1.5 py-0.2 rounded border"
                      style={{
                        color: item.color,
                        borderColor: `color-mix(in srgb, ${item.color} 35%, transparent)`,
                        background: `color-mix(in srgb, ${item.color} 12%, transparent)`,
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-[9px] text-zinc-400 font-mono truncate mt-0.5">
                    {item.subLabel}
                  </p>
                </div>
              </div>

              <span
                className="text-sm sm:text-base font-black font-mono tracking-tight shrink-0 pl-2"
                style={{ color: item.color }}
              >
                {item.value}
              </span>
            </div>
          );
        })()}
      </div>
    </div>
  );
};

export default UserOverview;
