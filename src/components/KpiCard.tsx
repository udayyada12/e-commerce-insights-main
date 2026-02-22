import { ReactNode } from "react";

interface KpiCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  colorClass: string;
  subtitle?: string;
}

const KpiCard = ({ title, value, icon, colorClass, subtitle }: KpiCardProps) => (
  <div className="rounded-xl bg-card p-6 shadow-sm border border-border transition-all hover:shadow-md">
    <div className="flex items-center justify-between mb-3">
      <span className="text-sm font-medium text-muted-foreground">{title}</span>
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClass}`}>
        {icon}
      </div>
    </div>
    <p className="text-3xl font-bold tracking-tight text-card-foreground">{value}</p>
    {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
  </div>
);

export default KpiCard;
