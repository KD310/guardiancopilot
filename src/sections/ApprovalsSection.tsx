import { useState } from "react";
import { approvalLanes, approvalPolicies, launchTracks, timeline } from "../data";
import { ActionCard } from "../components/shared/ActionCard";
import { InsightCard } from "../components/shared/InsightCard";
import { SectionTitle } from "../components/shared/SectionTitle";
import { SubpageTabs } from "../components/shared/SubpageTabs";
import { CopilotScenario, NavKey } from "../types";

interface ApprovalsSectionProps {
  scenario: CopilotScenario;
  onNavigate: (target: NavKey) => void;
}

export function ApprovalsSection({ scenario, onNavigate }: ApprovalsSectionProps) {
  const [activeSubpage, setActiveSubpage] = useState<"policies" | "timeline" | "delivery">(
    "policies"
  );

  const subpages = [
    { key: "policies", label: "Policies", hint: "Approval rules and modes" },
    { key: "timeline", label: "Timeline", hint: "Audit flow and live records" },
    { key: "delivery", label: "Delivery", hint: "Demo and submission path" }
  ] as const;

  return (
    <section className="page-grid">
      <article className="card span-2">
        <SectionTitle kicker="Approval" title="" />
        <SubpageTabs active={activeSubpage} items={subpages} onChange={setActiveSubpage} />
      </article>

      {activeSubpage === "policies" && (
        <>
          <article className="card">
            <SectionTitle kicker="Approval Policy" title="Guardrail logic designed for everyday users" />
            <ul className="plain-list">
              {approvalPolicies.map((policy) => (
                <li key={policy.level}>
                  <strong>{policy.level.toUpperCase()}</strong>: {policy.rule}
                </li>
              ))}
            </ul>
          </article>

          <article className="card">
            <SectionTitle kicker="Policy Lanes" title="Policy lanes for different user profiles" />
            <div className="reference-grid single-mobile-grid">
              {approvalLanes.map((item) => (
                <InsightCard key={item.title} item={item} className="reference-card" />
              ))}
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Policy Notes</span>
            <div className="reference-grid">
              {[
                { title: "More conservative for newcomers", text: "Stronger defaults reduce the odds of accidental mistakes." },
                { title: "Flexible for active users", text: "Users can continue, but only within visible guardrails." },
                { title: "Shared for teams", text: "Policies and audit trails can be shared and reviewed across roles." },
                { title: "Clearer for judging", text: "Judges can see how rules become an operational system." }
              ].map((item) => (
                <div key={item.title} className="reference-card">
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </article>
        </>
      )}

      {activeSubpage === "timeline" && (
        <>
          <article className="card span-2">
            <SectionTitle kicker="Live Timeline" title="The live path of risk handling" />
            <div className="timeline">
              {timeline.map((event) => (
                <div key={`${event.time}-${event.title}`} className="timeline-item">
                  <strong>{event.time}</strong>
                  <div>
                    <h4>{event.title}</h4>
                    <p>{event.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Scenario Audit Feed</span>
            <div className="audit-table">
              {scenario.audit.map((entry) => (
                <div key={`${entry.time}-${entry.title}`} className="audit-row">
                  <div>{entry.time}</div>
                  <div>{entry.title}</div>
                  <div className={`status-chip ${entry.status}`}>{entry.status}</div>
                  <div>{entry.detail}</div>
                </div>
              ))}
            </div>
          </article>
        </>
      )}

      {activeSubpage === "delivery" && (
        <>
          <article className="card span-2">
            <span className="section-kicker">Launch Tracks</span>
            <div className="action-grid compact-grid">
              {launchTracks.map((item) => (
                <ActionCard key={item.title} item={item} onNavigate={onNavigate} />
              ))}
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Submission Package</span>
            <div className="reference-grid">
              {[
                { title: "Video", text: "Focus on the three connected actions: intercept, explain, and rewrite." },
                { title: "Docs", text: "Explain why this is designed for real people instead of an agent-only showcase." },
                { title: "Screenshots", text: "Capture the risk score, replacement path, and audit feed as key moments." },
                { title: "Review", text: "Lead with the safety copilot story instead of a generic risk-control plugin." }
              ].map((item) => (
                <div key={item.title} className="reference-card">
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </article>
        </>
      )}
    </section>
  );
}
