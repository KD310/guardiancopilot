import { MetricItem } from "../../types";

interface MetricCardProps {
  item: MetricItem;
  compact?: boolean;
}

export function MetricCard({ item, compact = false }: MetricCardProps) {
  return (
    <div className={compact ? "metric-card compact" : "metric-card"}>
      <strong>{item.value}</strong>
      <span>{item.label}</span>
    </div>
  );
}
