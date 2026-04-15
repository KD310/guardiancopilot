import { useEffect, useMemo, useState } from "react";
import { BoostedToken, MarketTicker } from "../types";

const FALLBACK_BOOSTS: BoostedToken[] = [
  {
    tokenAddress: "fallback-btcfi",
    chainId: "ethereum",
    symbol: "BTCFI",
    amount: 820,
    description: "Fallback risk watch item used when public market feeds are unavailable.",
    url: "https://dexscreener.com",
    source: "Fallback cache",
    stale: true
  },
  {
    tokenAddress: "fallback-safeai",
    chainId: "base",
    symbol: "SAFEAI",
    amount: 610,
    description: "Fallback boosted token sample to keep the dashboard stable during demo.",
    url: "https://dexscreener.com",
    source: "Fallback cache",
    stale: true
  },
  {
    tokenAddress: "fallback-guard",
    chainId: "solana",
    symbol: "GUARD",
    amount: 450,
    description: "Fallback watchlist item for safety-demo continuity.",
    url: "https://dexscreener.com",
    source: "Fallback cache",
    stale: true
  }
];

interface PublicDashboardState {
  tickers: MarketTicker[];
  boostedTokens: BoostedToken[];
  lastUpdated: string;
  sourceSummary: string;
  loading: boolean;
  tickersError: string | null;
}

const REAL_TICKERS_CACHE_KEY = "guardian-real-tickers";

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 5000): Promise<T> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json"
      },
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function loadTickersFromCoinbase() {
  const specs = [
    { symbol: "BTC", name: "Bitcoin" },
    { symbol: "ETH", name: "Ethereum" },
    { symbol: "SOL", name: "Solana" }
  ];

  const settled = await Promise.allSettled(
    specs.map(async (item) => {
      const [pricePayload, statsPayload] = await Promise.all([
        fetchJsonWithTimeout<{ data: { amount: string } }>(
          `https://api.coinbase.com/v2/prices/${item.symbol}-USD/spot`
        ),
        fetchJsonWithTimeout<{ data: { percent_change_24h?: string } }>(
          `https://api.coinbase.com/v2/assets/prices/${item.symbol}`
        )
      ]);

      return {
        symbol: item.symbol,
        name: item.name,
        priceUsd: Number(pricePayload.data.amount),
        changeText: statsPayload.data.percent_change_24h
          ? `${Number(statsPayload.data.percent_change_24h) >= 0 ? "+" : ""}${Number(
              statsPayload.data.percent_change_24h
            ).toFixed(2)}%`
          : "n/a",
        source: "Coinbase API"
      } satisfies MarketTicker;
    })
  );

  return specs.map((_, index) => {
    const result = settled[index];
    if (result.status === "fulfilled") {
      return result.value;
    }

    throw result.reason;
  });
}

async function loadTickersFromCoinGecko() {
  const payload = await fetchJsonWithTimeout<{
    bitcoin?: { usd: number; usd_24h_change?: number };
    ethereum?: { usd: number; usd_24h_change?: number };
    solana?: { usd: number; usd_24h_change?: number };
  }>(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true",
    6000
  );

  const mapping = [
    { key: "bitcoin", symbol: "BTC", name: "Bitcoin" },
    { key: "ethereum", symbol: "ETH", name: "Ethereum" },
    { key: "solana", symbol: "SOL", name: "Solana" }
  ] as const;

  return mapping.map((item) => {
    const value = payload[item.key];
    if (!value?.usd) {
      throw new Error(`Missing CoinGecko price for ${item.symbol}`);
    }

    const change = value.usd_24h_change;
    return {
      symbol: item.symbol,
      name: item.name,
      priceUsd: Number(value.usd),
      changeText:
        typeof change === "number" ? `${change >= 0 ? "+" : ""}${change.toFixed(2)}%` : "n/a",
      source: "CoinGecko API"
    } satisfies MarketTicker;
  });
}

async function loadTickers() {
  const sources = [loadTickersFromCoinbase, loadTickersFromCoinGecko];

  let lastError: unknown = null;
  for (const source of sources) {
    try {
      const result = await source();
      if (result.length > 0) {
        return result;
      }
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError ?? new Error("No real ticker source succeeded");
}

function readCachedTickers() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(REAL_TICKERS_CACHE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as MarketTicker[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCachedTickers(tickers: MarketTicker[]) {
  if (typeof window === "undefined" || tickers.length === 0) {
    return;
  }

  try {
    window.localStorage.setItem(REAL_TICKERS_CACHE_KEY, JSON.stringify(tickers));
  } catch {
    // Ignore storage failures; live data remains primary.
  }
}

async function loadBoostedTokens() {
  const payload = await fetchJsonWithTimeout<
    Array<{
      tokenAddress: string;
      chainId: string;
      symbol?: string;
      amount: number;
      description?: string;
      url?: string;
    }>
  >("https://api.dexscreener.com/token-boosts/top/v1");

  return payload.slice(0, 3).map((item) => ({
    tokenAddress: item.tokenAddress,
    chainId: item.chainId,
    symbol: item.symbol || `Card`,
    amount: item.amount,
    description: item.description || "Boosted token with strong short-term attention.",
    url: item.url || "https://dexscreener.com",
    source: "DexScreener API"
  })) satisfies BoostedToken[];
}

export function usePublicDashboardData(): PublicDashboardState {
  const [tickers, setTickers] = useState<MarketTicker[]>(() => readCachedTickers());
  const [boostedTokens, setBoostedTokens] = useState<BoostedToken[]>(FALLBACK_BOOSTS);
  const [loading, setLoading] = useState(tickers.length === 0);
  const [lastUpdated, setLastUpdated] = useState("Using fallback cache");
  const [tickersError, setTickersError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const refresh = async () => {
      setLoading(true);

      const [tickerResult, boostResult] = await Promise.allSettled([
        loadTickers(),
        loadBoostedTokens()
      ]);

      if (cancelled) {
        return;
      }

      if (tickerResult.status === "fulfilled") {
        setTickers(tickerResult.value);
        writeCachedTickers(tickerResult.value);
        setTickersError(null);
      } else if (tickers.length === 0) {
        setTickersError("Live prices are temporarily unavailable. Retrying automatically.");
      } else {
        setTickersError("Live price refresh failed. Keeping the most recent successful data.");
      }

      setBoostedTokens(boostResult.status === "fulfilled" ? boostResult.value : FALLBACK_BOOSTS);

      const now = new Date();
      setLastUpdated(
        `${now.toLocaleDateString("en-US")} ${now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit"
        })}`
      );
      setLoading(false);
    };

    void refresh();
    const interval = window.setInterval(() => void refresh(), 20_000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [tickers.length]);

  const sourceSummary = useMemo(() => {
    const staleCount =
      tickers.filter((item) => item.stale).length + boostedTokens.filter((item) => item.stale).length;

    if (tickers.length === 0) {
      return "Waiting for live prices";
    }

    return staleCount === 0 ? "Live public feeds" : `Partial fallback mode (${staleCount} stale items)`;
  }, [boostedTokens, tickers]);

  return {
    tickers,
    boostedTokens,
    lastUpdated,
    sourceSummary,
    loading,
    tickersError
  };
}
