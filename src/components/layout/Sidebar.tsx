import { operatingModes as defaultModes } from "../../data";
import { WalletState, XLAYER_MAINNET_CHAIN_ID } from "../../hooks/useWallet";
import { MetricItem, NavItem, NavKey } from "../../types";

interface SidebarProps {
  activeTab: NavKey;
  navItems: NavItem[];
  operatingModes?: MetricItem[];
  onSelect: (value: NavKey) => void;
  wallet: WalletState;
}

export function Sidebar({
  activeTab,
  navItems,
  operatingModes = defaultModes,
  onSelect,
  wallet
}: SidebarProps) {
  const onXLayer = wallet.chainId?.toLowerCase() === XLAYER_MAINNET_CHAIN_ID;

  return (
    <aside className="sidebar">
      <div className="brand-card">
        <div className="brand-eyebrow">Onchain safety copilot</div>
        <h1>An onchain security agent built for everyday users</h1>
        <p>
          Explain risk before signing, rewrite routes before broadcast, and upgrade “do not click blindly”
          into “I will help you complete this safely.”
        </p>
      </div>

      <nav className="nav">
        {navItems.map((item) => (
          <button
            key={item.key}
            className={item.key === activeTab ? "nav-item active" : "nav-item"}
            onClick={() => onSelect(item.key)}
          >
            <span>{item.label}</span>
            <small>{item.hint}</small>
          </button>
        ))}
      </nav>

      <div className="sidebar-panel">
        <div className="panel-title">Session Status</div>
        <div className="session-stack">
          <div className="session-row">
            <span>Wallet</span>
            <strong>{wallet.isConnected ? wallet.shortAddress : "Not connected"}</strong>
          </div>
          <div className="session-row">
            <span>Provider</span>
            <strong>{wallet.providerLabel}</strong>
          </div>
          <div className="session-row">
            <span>Network</span>
            <strong>{onXLayer ? "X Layer" : wallet.chainId ?? "Unknown"}</strong>
          </div>
        </div>
      </div>

      <div className="sidebar-panel">
        <div className="panel-title">Live Policies</div>
        {operatingModes.map((item) => (
          <div key={item.label} className="mini-stat">
            <strong>{item.label}</strong>
            <span>{item.value}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
