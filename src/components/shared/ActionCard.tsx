import { ActionItem, NavKey, ProjectReferenceItem } from "../../types";

interface ActionCardProps {
  item: ActionItem | ProjectReferenceItem;
  onNavigate: (target: NavKey) => void;
  className?: string;
}

export function ActionCard({ item, onNavigate, className }: ActionCardProps) {
  return (
    <div className={className ?? "action-card"}>
      {"source" in item ? <span className="action-source">{item.source}</span> : null}
      <strong>{item.title}</strong>
      <p>{item.text}</p>
      <button className="action-link" onClick={() => onNavigate(item.target)}>
        {"actionLabel" in item ? item.actionLabel : "Open"}
      </button>
    </div>
  );
}
