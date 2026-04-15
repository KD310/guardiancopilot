import { NavKey, PageHeader } from "../../types";

interface PageHeroProps {
  header: PageHeader;
  onNavigate: (target: NavKey) => void;
}

export function PageHero({ header, onNavigate }: PageHeroProps) {
  return (
    <section className="page-hero card">
      <div className="page-hero-copy">
        <div className="hero-tag">{header.eyebrow}</div>
        <h2>{header.title}</h2>
        <p>{header.description}</p>
        <div className="hero-actions">
          <button className="action-btn primary" onClick={() => onNavigate(header.primaryAction.target)}>
            {header.primaryAction.label}
          </button>
          <button className="action-btn" onClick={() => onNavigate(header.secondaryAction.target)}>
            {header.secondaryAction.label}
          </button>
        </div>
      </div>
    </section>
  );
}
