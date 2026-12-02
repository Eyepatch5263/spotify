import type { ElementType } from "react";

type StatsCardProps = {
  iconColor: string;
  icon: ElementType;
  value: number;
  label: string;
  bgColor: string;
};

const StatsCard = ({ iconColor, bgColor, value, label, icon: Icon }: StatsCardProps) => (
  <div className="soft-panel flex items-center justify-between gap-4 p-4 transition hover:border-[var(--line-strong)]">
    <div className={`grid size-11 place-items-center rounded-lg ${bgColor}`}><Icon className={`size-5 ${iconColor}`} /></div>
    <div className="min-w-0 text-right"><p className="text-xl font-extrabold tracking-tight text-[var(--text-primary)]">{value.toLocaleString()}</p><p className="mt-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[var(--text-muted)]">{label}</p></div>
  </div>
);

export default StatsCard;
