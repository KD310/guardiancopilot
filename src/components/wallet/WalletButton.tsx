import { WalletState, XLAYER_MAINNET_CHAIN_ID } from "../../hooks/useWallet";

interface WalletButtonProps {
  wallet: WalletState;
}

export function WalletButton({ wallet }: WalletButtonProps) {
  if (!wallet.isConnected) {
    return (
      <button className="wallet-btn primary" onClick={() => void wallet.connect()}>
        {wallet.isConnecting ? "Connecting..." : "Connect"}
      </button>
    );
  }

  const onXLayer = wallet.chainId?.toLowerCase() === XLAYER_MAINNET_CHAIN_ID;

  return (
    <div className="wallet-cluster">
      <button
        className={onXLayer ? "wallet-btn network ok" : "wallet-btn network"}
        onClick={() => {
          if (!onXLayer) {
            void wallet.ensureXLayer();
          }
        }}
      >
        {onXLayer ? "X Layer" : "Switch X Layer"}
      </button>
      <button className="wallet-btn" onClick={wallet.disconnect}>
        {wallet.shortAddress}
      </button>
    </div>
  );
}
