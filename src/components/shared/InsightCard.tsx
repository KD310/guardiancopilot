import { InsightItem } from "../../types";

interface InsightCardProps {
  item: InsightItem;
  className?: string;
}

export function InsightCard({ item, className }: InsightCardProps) {
  return (
    <div className={className ?? "quote-card"}>
      <strong>{item.title}</strong>
      <p>{item.text}</p>
    </div>
  );
}
