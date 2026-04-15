import { useMemo, useState } from "react";
import { BoostedRiskWatch } from "./components/dashboard/BoostedRiskWatch";
import { MarketPulse } from "./components/dashboard/MarketPulse";
import { PageHero } from "./components/layout/PageHero";
import { TopBar } from "./components/layout/TopBar";
import { Sidebar } from "./components/layout/Sidebar";
import { ActionCard } from "./components/shared/ActionCard";
import { InsightCard } from "./components/shared/InsightCard";
import { MetricCard } from "./components/shared/MetricCard";
import { StatusCard } from "./components/shared/StatusCard";
import {
  commandCenter,
  heroHighlights,
  heroMetrics,
  navItems,
  operatingModes,
  pageHeaders,
  quickActions,
  scenarios
} from "./data";
import { usePublicDashboardData } from "./hooks/usePublicDashboardData";
import { useWallet } from "./hooks/useWallet";
import { ApprovalsSection } from "./sections/ApprovalsSection";
import { ArchitectureSection } from "./sections/ArchitectureSection";
import { OverviewSection } from "./sections/OverviewSection";
import { SimulationSection } from "./sections/SimulationSection";
import { NavKey } from "./types";

function App() {
  const [activeTab, setActiveTab] = useState<NavKey>("home");
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const wallet = useWallet();
  const marketData = usePublicDashboardData();

  const scenario = useMemo(
    () => scenarios.find((item) => item.id === scenarioId) ?? scenarios[0],
    [scenarioId]
  );
  const activeHeader = pageHeaders[activeTab];

  return (
    <div className="app-root">
      <div className="noise-layer" />
      <TopBar activeTab={activeTab} navItems={navItems} onSelect={setActiveTab} wallet={wallet} />

      <div className="shell">
        <Sidebar
          activeTab={activeTab}
          navItems={navItems}
          operatingModes={operatingModes}
          onSelect={setActiveTab}
          wallet={wallet}
        />

        <main className="content">
          <PageHero header={activeHeader} onNavigate={setActiveTab} />

          {activeTab === "home" && (
            <>
              <header className="hero">
                <div className="hero-copy card">
                  <div className="hero-tag">Human-first security terminal</div>
                  <h3>Combine risk detection, transaction rewriting, and human-readable explanation in one product.</h3>
                  <p>
                    Guardian Copilot does more than tell users something is risky. It rewrites the same intent
                    into a safer onchain execution path. For everyday users, it feels like a security copilot
                    for Web3. For the hackathon, it turns Onchain OS capabilities into a product you can
                    actually demo.
                  </p>
                  <div className="hero-actions">
                    <button className="action-btn primary" onClick={() => setActiveTab("simulation")}>
                      Launch Demo Scenarios
                    </button>
                    <button className="action-btn" onClick={() => setActiveTab("architecture")}>
                      Explore Onchain OS Map
                    </button>
                  </div>
                  <div className="hero-insight-grid">
                    {heroHighlights.map((item) => (
                      <InsightCard key={item.title} item={item} className="hero-insight-card" />
                    ))}
                  </div>

                  <div className="quick-action-grid">
                    {quickActions.map((item) => (
                      <ActionCard
                        key={item.title}
                        item={item}
                        onNavigate={setActiveTab}
                        className="action-card compact"
                      />
                    ))}
                  </div>
                </div>

                <div className="hero-side">
                  <div className="hero-metrics">
                    {heroMetrics.map((item) => (
                      <MetricCard key={item.label} item={item} />
                    ))}
                  </div>

                  <div className="terminal-card">
                    <div className="terminal-top">
                      <span />
                      <span />
                      <span />
                    </div>
                    <pre>{`guardian.scan({
  wallet: "${wallet.shortAddress}",
  target: "permit2 request",
  chain: "${wallet.chainId ?? "unknown"}",
  mode: "pre-sign"
})

> approval scope: unlimited
> market confidence: low
> replacement route: exact approval
> action: BLOCK ORIGINAL`}</pre>
                  </div>

                  <div className="card status-card">
                    <span className="section-kicker">Wallet Session</span>
                    <h3>{wallet.isConnected ? wallet.shortAddress : "Connect your wallet"}</h3>
                    <p>
                      {wallet.isConnected
                        ? `Current provider: ${wallet.providerLabel}. Once connected, the app can continue with signature decoding, network validation, and protected execution flows.`
                        : "Supports OKX Wallet, MetaMask, and standard injected wallets. Connect to enable real pre-sign risk checks."}
                    </p>
                    {wallet.error ? <div className="inline-alert">{wallet.error}</div> : null}
                  </div>
                </div>
              </header>
            </>
          )}

          {activeTab === "overview" && (
            <>
              <section className="command-section">
                <div className="section-row">
                  <div>
                    <span className="section-kicker">Command Center</span>
                  </div>
                </div>
                <div className="status-grid">
                  {commandCenter.map((item) => (
                    <StatusCard key={item.title} item={item} />
                  ))}
                </div>
              </section>

              <MarketPulse
                tickers={marketData.tickers}
                sourceSummary={marketData.sourceSummary}
                lastUpdated={marketData.lastUpdated}
                loading={marketData.loading}
                tickersError={marketData.tickersError}
              />
              <BoostedRiskWatch boostedTokens={marketData.boostedTokens} />
            </>
          )}

          {activeTab === "overview" && <OverviewSection onNavigate={setActiveTab} />}

          {activeTab === "simulation" && (
            <SimulationSection
              scenario={scenario}
              scenarioId={scenarioId}
              scenarioOptions={scenarios.map((item) => ({ id: item.id, name: item.name }))}
              onNavigate={setActiveTab}
              onSelectScenario={setScenarioId}
            />
          )}
          {activeTab === "approvals" && <ApprovalsSection scenario={scenario} onNavigate={setActiveTab} />}
          {activeTab === "architecture" && <ArchitectureSection onNavigate={setActiveTab} />}
        </main>
      </div>
    </div>
  );
}

export default App;
