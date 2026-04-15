import { StatusItem } from "../../types";

interface StatusCardProps {
  item: StatusItem;
}

export function StatusCard({ item }: StatusCardProps) {
  return (
    <div className="status-grid-card">
      <div className="status-grid-head">
        <span>{item.title}</span>
        <em className={`status-dot ${item.status}`}>{item.status}</em>
      </div>
      <strong>{item.value}</strong>
      <p>{item.detail}</p>
    </div>
  );
}
