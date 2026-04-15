import { useState } from "react";
import { architectureTracks, capabilityMap, launchTracks, roadmapItems } from "../data";
import { ActionCard } from "../components/shared/ActionCard";
import { InsightCard } from "../components/shared/InsightCard";
import { SectionTitle } from "../components/shared/SectionTitle";
import { SubpageTabs } from "../components/shared/SubpageTabs";
import { NavKey } from "../types";

interface ArchitectureSectionProps {
  onNavigate: (target: NavKey) => void;
}

export function ArchitectureSection({ onNavigate }: ArchitectureSectionProps) {
  const [activeSubpage, setActiveSubpage] = useState<"capabilities" | "integration" | "roadmap">(
    "capabilities"
  );

  const subpages = [
    { key: "capabilities", label: "Capabilities", hint: "Onchain OS mapping" },
    { key: "integration", label: "Integration", hint: "Interfaces and data layers" },
    { key: "roadmap", label: "Roadmap", hint: "Launch and submission plan" }
  ] as const;

  return (
    <section className="page-grid">
      <article className="card span-2">
        <SectionTitle kicker="Architecture" title="" />
        <SubpageTabs active={activeSubpage} items={subpages} onChange={setActiveSubpage} />
      </article>

      {activeSubpage === "capabilities" && (
        <>
          <article className="card span-2">
            <span className="section-kicker">Onchain OS Capability Map</span>
            <div className="capability-grid">
              {capabilityMap.map((capability) => (
                <div key={capability.name} className="capability-card">
                  <h3>{capability.name}</h3>
                  <strong>{capability.endpoint}</strong>
                  <p>{capability.role}</p>
                  <small>{capability.outcome}</small>
                </div>
              ))}
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Architecture Tracks</span>
            <div className="reference-grid">
              {architectureTracks.map((item) => (
                <InsightCard key={item.title} item={item} className="reference-card" />
              ))}
            </div>
          </article>
        </>
      )}

      {activeSubpage === "integration" && (
        <>
          <article className="card">
            <SectionTitle kicker="MVP Stack" title="Current frontend stack and capability integration path" />
            <ul className="plain-list">
              <li>Frontend: React + TypeScript + Vite</li>
              <li>Wallet: EIP-1193 injected provider + X Layer network switching</li>
              <li>Market: Coinbase + DexScreener public APIs + fallback cache</li>
              <li>Next: Wallet API / Market API / Trade API / Payments API</li>
            </ul>
          </article>

          <article className="card">
            <SectionTitle kicker="Build X Story" title="Why this fits the I Am Human track better" />
            <p>
              This is not about making an agent better at trading on its own. It is about helping everyday
              users interact with Web3 more safely. AI becomes a protection layer, an explanation layer, and
              an execution copilot for people.
            </p>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Integration Notes</span>
            <div className="reference-grid">
              {[
                { title: "Stable interfaces first", text: "Prefer public APIs without auth and give every source a timeout and fallback path." },
                { title: "Demo resilience first", text: "Even if external sources fail, the dashboard should remain presentable." },
                { title: "Reserved integration layer", text: "The current interface layer is the handoff point for real Onchain OS integrations later." },
                { title: "Onchain security context", text: "The real value is not only price data, but connecting market context to security explanations." }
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

      {activeSubpage === "roadmap" && (
        <>
          <article className="card span-2">
            <span className="section-kicker">Roadmap</span>
            <div className="reference-grid">
              {roadmapItems.map((item) => (
                <InsightCard key={item.title} item={item} className="reference-card" />
              ))}
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Navigation Tracks</span>
            <div className="action-grid compact-grid">
              {launchTracks.map((item) => (
                <ActionCard key={item.title} item={item} onNavigate={onNavigate} />
              ))}
            </div>
          </article>

          <article className="card span-2">
            <span className="section-kicker">Delivery Plan</span>
            <div className="step-grid">
              {[
                "Ship a more realistic wallet signature decoding demo.",
                "Tie risk scoring more closely to live public market data.",
                "Integrate real Onchain OS capabilities and record a full user journey.",
                "Package the submission doc, video script, and review screenshots."
              ].map((text, index) => (
                <div key={text} className="step-card">
                  <h4>Roadmap Step {index + 1}</h4>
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
