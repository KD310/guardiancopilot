import { useState } from "react";
import { CopilotScenario, NavKey, RiskLevel } from "../types";
import { ActionCard } from "../components/shared/ActionCard";
import { SectionTitle } from "../components/shared/SectionTitle";
import { SubpageTabs } from "../components/shared/SubpageTabs";
import { launchTracks } from "../data";

const riskTone: Record<RiskLevel, string> = {
  low: "risk-low",
  medium: "risk-medium",
  high: "risk-high",
  critical: "risk-critical"
};

interface SimulationSectionProps {
  scenario: CopilotScenario;
  scenarioId: string;
  scenarioOptions: Array<{ id: string; name: string }>;
  onNavigate: (target: NavKey) => void;
  onSelectScenario: (value: string) => void;
}

export function SimulationSection({
  scenario,
  scenarioId,
  scenarioOptions,
  onNavigate,
  onSelectScenario
}: SimulationSectionProps) {
  const [activeSubpage, setActiveSubpage] = useState<"library" | "live" | "rewrite">("library");

  const subpages = [
    { key: "library", label: "Scenarios", hint: "Core demo cases" },
    { key: "live", label: "Live View", hint: "Risk signals and score" },
    { key: "rewrite", label: "Rewrite Plan", hint: "Safer routes and next steps" }
  ] as const;

  return (
    <section className="page-grid">
      <article className="card span-2">
        <SectionTitle kicker="Simulation" title="" />
        <SubpageTabs active={activeSubpage} items={subpages} onChange={setActiveSubpage} />
      </article>

      {activeSubpage === "library" && (
        <>
          <article className="card span-2">
            <div className="section-row">
              <div>
                <SectionTitle kicker="Scenario Library" title="Risk scenarios ready to record in a live demo" />
              </div>
              <div className="scenario-pills">
                {scenarioOptions.map((item) => (
                  <button
                    key={item.id}
                    className={item.id === scenarioId ? "pill active" : "pill"}
                    onClick={() => onSelectScenario(item.id)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="request-grid">
              <div className="request-panel">
                <div className="mini-label">User Intent</div>
                <strong>{scenario.intent}</strong>
                <p>{scenario.summary}</p>
                <div className="meta-row">
                  <span>{scenario.wallet}</span>
                  <span>{scenario.chain}</span>
                </div>
              </div>

              <div className="request-panel">
                <div className="mini-label">Raw Request</div>
                <dl className="kv">
                  <div>
                    <dt>Target</dt>
                    <dd>{scenario.request.to}</dd>
                  </div>
                  <div>
                    <dt>Method</dt>
                    <dd>{scenario.request.method}</dd>
                  </div>
                  <div>
                    <dt>Route</dt>
                    <dd>{scenario.request.route}</dd>
                  </div>
                  <div>
                    <dt>Value</dt>
                    <dd>{scenario.request.value}</dd>
                  </div>
                </dl>
                <p>{scenario.request.note}</p>
              </div>
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Scenario Notes</span>
            <div className="reference-grid">
              {[
                {
                  title: "Recording order",
                  text: "Show malicious approvals first, then high slippage, then the spoofed airdrop to cover three different risks quickly."
                },
                {
                  title: "User perspective",
                  text: "Each scenario starts from the user intent rather than contract complexity, which better fits the I Am Human track."
                },
                {
                  title: "Agent perspective",
                  text: "Guardian does not stop at classifying risk. It keeps going and shows what can happen next."
                },
                {
                  title: "Judge perspective",
                  text: "This view is ideal for showing product completeness, onchain understanding, and human-readable explanations."
                }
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

      {activeSubpage === "live" && (
        <>
          <article className="card">
            <span className="section-kicker">Guard Score</span>
            <div className={`score-ring ${riskTone[scenario.riskLevel]}`}>
              <strong>{scenario.score}</strong>
              <span>{scenario.riskLevel.toUpperCase()}</span>
            </div>
            <p>
              Guardian scores each case by combining contract risk, market risk, execution path quality, and
              user exposure instead of relying on a single blacklist.
            </p>
          </article>

          <article className="card">
            <span className="section-kicker">Live Ops View</span>
            <div className="reference-grid single-mobile-grid">
              {[
                { title: "Request status", text: "The request has been captured and moved into pre-sign review." },
                { title: "Market layer", text: "Route and token-layer validation has completed." },
                { title: "User layer", text: "A plain-language explanation for everyday users has been generated." }
              ].map((item) => (
                <div key={item.title} className="reference-card">
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Risk Signals</span>
            <div className="signal-list">
              {scenario.signals.map((signal) => (
                <div key={signal.title} className="signal-item">
                  <div className={`risk-badge ${riskTone[signal.level]}`}>{signal.level}</div>
                  <div>
                    <h4>{signal.title}</h4>
                    <p>{signal.detail}</p>
                    <small>{signal.action}</small>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </>
      )}

      {activeSubpage === "rewrite" && (
        <>
          <article className="card">
            <span className="section-kicker">Safe Execution Plan</span>
            <h3>{scenario.safeExecution.route}</h3>
            <ul className="plain-list">
              <li>Signer: {scenario.safeExecution.signer}</li>
              <li>Simulation result: {scenario.safeExecution.simulation}</li>
              <li>Expected output: {scenario.safeExecution.expectedOutput}</li>
            </ul>
          </article>

          <article className="card">
            <span className="section-kicker">Rewrite Principles</span>
            <div className="reference-grid single-mobile-grid">
              {[
                { title: "Least privilege", text: "If permissions can be narrowed, do not expand approvals." },
                { title: "Trusted entry", text: "If an official destination exists, do not leave the user on a suspicious site." },
                { title: "Protected execution", text: "If a trade can be guarded by limits and split orders, do not let it execute unprotected." }
              ].map((item) => (
                <div key={item.title} className="reference-card">
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Replacement Route</span>
            <div className="step-grid">
              {scenario.replacementSteps.map((step) => (
                <div key={step.title} className="step-card">
                  <h4>{step.title}</h4>
                  <p>{step.detail}</p>
                  <small>{step.impact}</small>
                </div>
              ))}
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Next Jumps</span>
            <div className="action-grid compact-grid">
              {launchTracks.map((item) => (
                <ActionCard key={item.title} item={item} onNavigate={onNavigate} />
              ))}
            </div>
          </article>
        </>
      )}
    </section>
  );
}
