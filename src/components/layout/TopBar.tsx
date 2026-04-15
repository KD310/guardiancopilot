import { WalletButton } from "../wallet/WalletButton";
import { WalletState } from "../../hooks/useWallet";
import { NavItem, NavKey } from "../../types";

interface TopBarProps {
  activeTab: NavKey;
  navItems: NavItem[];
  onSelect: (value: NavKey) => void;
  wallet: WalletState;
}

export function TopBar({ activeTab, navItems, onSelect, wallet }: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand-lockup">
          <div className="brand-mark">
            <span className="brand-mark-core" />
          </div>
          <div className="wordmark">
            <div className="wordmark-top">Guardian</div>
            <div className="wordmark-bottom">Copilot</div>
          </div>
        </div>

        <nav className="topnav" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={item.key === activeTab ? "topnav-item active" : "topnav-item"}
              onClick={() => onSelect(item.key)}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="topbar-right">
          <div className="topbar-tag">Build X / I Am Human</div>
          <div className="live-pill">
            <span className="live-dot" />
            X Layer Ready
          </div>
          <WalletButton wallet={wallet} />
        </div>
      </div>
    </header>
  );
}
