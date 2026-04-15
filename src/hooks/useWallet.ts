import { useCallback, useEffect, useMemo, useState } from "react";

declare global {
  interface Window {
    ethereum?: Eip1193Provider & {
      providers?: Eip1193Provider[];
      isMetaMask?: boolean;
      isOkxWallet?: boolean;
    };
    okxwallet?: Eip1193Provider & {
      isOkxWallet?: boolean;
    };
  }
}

type ProviderEvent = "accountsChanged" | "chainChanged";

interface Eip1193Provider {
  isMetaMask?: boolean;
  isOkxWallet?: boolean;
  request: (args: { method: string; params?: unknown[] | object }) => Promise<unknown>;
  on?: (event: ProviderEvent, listener: (...args: unknown[]) => void) => void;
  removeListener?: (event: ProviderEvent, listener: (...args: unknown[]) => void) => void;
}

export interface WalletState {
  address: string | null;
  chainId: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  hasProvider: boolean;
  providerLabel: string;
  error: string | null;
  shortAddress: string;
  connect: () => Promise<void>;
  disconnect: () => void;
  ensureXLayer: () => Promise<void>;
}

export const XLAYER_MAINNET_CHAIN_ID = "0xc4";

function getInjectedProvider() {
  if (typeof window === "undefined") {
    return null;
  }

  if (window.okxwallet) {
    return window.okxwallet;
  }

  const { ethereum } = window;
  if (!ethereum) {
    return null;
  }

  const providers = ethereum.providers;
  if (providers?.length) {
    const okxProvider = providers.find((provider) => provider.isOkxWallet);
    if (okxProvider) {
      return okxProvider;
    }

    const metaMaskProvider = providers.find((provider) => provider.isMetaMask);
    if (metaMaskProvider) {
      return metaMaskProvider;
    }
  }

  return ethereum;
}

function shortenAddress(address: string | null) {
  if (!address) {
    return "Not connected";
  }

  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function useWallet(): WalletState {
  const provider = useMemo(() => getInjectedProvider(), []);
  const [address, setAddress] = useState<string | null>(null);
  const [chainId, setChainId] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const syncWalletState = useCallback(async () => {
    if (!provider) {
      return;
    }

    try {
      const [accounts, activeChainId] = await Promise.all([
        provider.request({ method: "eth_accounts" }) as Promise<string[]>,
        provider.request({ method: "eth_chainId" }) as Promise<string>
      ]);

      setAddress(accounts[0] ?? null);
      setChainId(activeChainId ?? null);
    } catch (walletError) {
      console.error(walletError);
      setError("Failed to read wallet state");
    }
  }, [provider]);

  useEffect(() => {
    if (!provider) {
      return;
    }

    void syncWalletState();

    const handleAccountsChanged = (nextAccounts: unknown) => {
      const accounts = Array.isArray(nextAccounts) ? (nextAccounts as string[]) : [];
      setAddress(accounts[0] ?? null);
      if (accounts.length === 0) {
        setError(null);
      }
    };

    const handleChainChanged = (nextChainId: unknown) => {
      setChainId(typeof nextChainId === "string" ? nextChainId : null);
    };

    provider.on?.("accountsChanged", handleAccountsChanged);
    provider.on?.("chainChanged", handleChainChanged);

    return () => {
      provider.removeListener?.("accountsChanged", handleAccountsChanged);
      provider.removeListener?.("chainChanged", handleChainChanged);
    };
  }, [provider, syncWalletState]);

  const connect = useCallback(async () => {
    if (!provider) {
      setError("No wallet extension detected. Please install OKX Wallet or MetaMask.");
      return;
    }

    setIsConnecting(true);
    setError(null);

    try {
      const accounts = (await provider.request({
        method: "eth_requestAccounts"
      })) as string[];

      const activeChainId = (await provider.request({
        method: "eth_chainId"
      })) as string;

      setAddress(accounts[0] ?? null);
      setChainId(activeChainId ?? null);
    } catch (walletError) {
      console.error(walletError);
      setError("Wallet connection was cancelled or failed");
    } finally {
      setIsConnecting(false);
    }
  }, [provider]);

  const disconnect = useCallback(() => {
    setAddress(null);
    setError(null);
  }, []);

  const ensureXLayer = useCallback(async () => {
    if (!provider) {
      setError("No wallet provider is currently available");
      return;
    }

    try {
      await provider.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: XLAYER_MAINNET_CHAIN_ID }]
      });
      setChainId(XLAYER_MAINNET_CHAIN_ID);
      setError(null);
    } catch (walletError) {
      console.error(walletError);
      setError("Failed to switch to X Layer. Please confirm the network change in your wallet.");
    }
  }, [provider]);

  return {
    address,
    chainId,
    isConnected: Boolean(address),
    isConnecting,
    hasProvider: Boolean(provider),
    providerLabel: provider?.isOkxWallet ? "OKX Wallet" : provider ? "Injected Wallet" : "No Wallet",
    error,
    shortAddress: shortenAddress(address),
    connect,
    disconnect,
    ensureXLayer
  };
}
