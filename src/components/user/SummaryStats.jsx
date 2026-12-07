import { Users, DollarSign } from "lucide-react";

const SummaryStats = ({ totalTeamCount, totalEarning, user }) => {
  const statsItems = [
    {
      label: "Total Team",
      value: `${Number(totalTeamCount || 0).toLocaleString()}`,
      icon: Users,
      color: "var(--color-primary)",
      iconBg: "bg-primary/10 text-primary border border-primary/20",
    },
    {
      label: "Total Income",
      value: `$ ${totalEarning || 0}`,
      icon: DollarSign,
      color: "var(--color-accent)",
      iconBg: "bg-accent/10 text-accent border border-accent/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4">
      {statsItems.map((item, idx) => {
        const IconComponent = item.icon;
        return (
          <div
            key={idx}
            className="px-5 py-4 flex justify-start items-center gap-4 rounded-2xl bg-navy border border-border-subtle backdrop-blur-md shadow-md hover:border-primary transition-all duration-300 group"
          >
            {/* Icon */}
            <div className="flex items-center">
              <div
                className={`h-12 w-12 rounded-2xl ${item.iconBg} flex items-center justify-center shadow-inner transition-transform group-hover:scale-110`}
              >
                <IconComponent className="h-5 w-5" />
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-xs font-bold text-muted uppercase tracking-wider">
                {item.label}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-ink font-mono tracking-tight truncate">
                {item.value}
              </h2>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SummaryStats;

