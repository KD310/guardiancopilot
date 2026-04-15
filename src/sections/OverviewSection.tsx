import { useState } from "react";
import { audienceValue, coreLoops, executionChecklist, securitySurfaces } from "../data";
import { InsightCard } from "../components/shared/InsightCard";
import { SectionTitle } from "../components/shared/SectionTitle";
import { SubpageTabs } from "../components/shared/SubpageTabs";
import { NavKey } from "../types";

interface OverviewSectionProps {
  onNavigate: (target: NavKey) => void;
}

export function OverviewSection({ onNavigate: _onNavigate }: OverviewSectionProps) {
  const [activeSubpage, setActiveSubpage] = useState<"positioning" | "journey">("positioning");

  const subpages = [
    { key: "positioning", label: "Positioning", hint: "Product structure and value proposition" },
    { key: "journey", label: "Journey", hint: "A human-centered usage flow" }
  ] as const;

  return (
    <section className="page-grid">
      <article className="card span-2">
        <SectionTitle kicker="Overview" title="" />
        <SubpageTabs active={activeSubpage} items={subpages} onChange={setActiveSubpage} />
      </article>

      {activeSubpage === "positioning" && (
        <>
          <article className="card feature-card">
            <SectionTitle
              kicker="Problem"
              title="Everyday users can spot danger, but still do not know how to complete the same intent safely."
            />
            <p>
              Most security products stop at warnings. Guardian Copilot is not here just to say “do not
              click.” It rewrites the original risky request into a safer, understandable, executable version.
            </p>
          </article>

          <article className="card feature-card">
            <SectionTitle kicker="Product Shape" title="It feels like a safety copilot for onchain activity" />
            <p>
              It covers four frequent risk surfaces: signatures, swaps, approvals, and site connections, and
              applies one consistent loop of simulation, explanation, rewriting, and audit logging.
            </p>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Core Loops</span>
            <div className="loop-grid">
              {coreLoops.map((item) => (
                <InsightCard key={item.title} item={item} className="loop-card" />
              ))}
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Security Surfaces</span>
            <div className="reference-grid">
              {securitySurfaces.map((item) => (
                <InsightCard key={item.title} item={item} className="reference-card" />
              ))}
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Value Proposition</span>
            <div className="quote-strip">
              {audienceValue.map((item) => (
                <InsightCard key={item.title} item={item} />
              ))}
            </div>
          </article>
        </>
      )}

      {activeSubpage === "journey" && (
        <>
          <article className="card span-2">
            <span className="section-kicker">Execution Checklist</span>
            <div className="reference-grid">
              {executionChecklist.map((item) => (
                <InsightCard key={item.title} item={item} className="reference-card" />
              ))}
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Human Workflow</span>
            <div className="step-grid">
              {[
                "The user starts with an intent instead of manually decoding every signature detail.",
                "Guardian breaks the onchain action into risks, routes, and safer alternatives behind the scenes.",
                "The user sees a version that can still move forward safely instead of a journey ending at one warning.",
                "After execution, every key decision becomes a security record that can be reviewed later."
              ].map((text, index) => (
                <div key={text} className="step-card">
                  <h4>Stage {index + 1}</h4>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </article>
        </>
      )}

    </section>
  );
}
