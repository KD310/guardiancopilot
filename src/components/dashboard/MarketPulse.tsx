import { MarketTicker } from "../../types";

interface MarketPulseProps {
  tickers: MarketTicker[];
  sourceSummary: string;
  lastUpdated: string;
  loading: boolean;
  tickersError: string | null;
}

export function MarketPulse({
  tickers,
  sourceSummary,
  lastUpdated,
  loading,
  tickersError
}: MarketPulseProps) {
  return (
    <article className="card span-2">
      <div className="section-row">
        <div>
          <span className="section-kicker">Market Pulse</span>
          <h3>Add public market data so Guardian can explain risk with live price context.</h3>
        </div>
        <div className="data-meta">
          <span>{loading ? "Refreshing..." : sourceSummary}</span>
          <span>{lastUpdated}</span>
        </div>
      </div>

      {tickers.length > 0 ? (
        <div className="ticker-grid">
          {tickers.map((item) => (
            <div key={item.symbol} className="ticker-card">
              <div className="ticker-head">
                <strong>{item.symbol}</strong>
                <span className={item.stale ? "feed-chip stale" : "feed-chip"}>{item.source}</span>
              </div>
              <div className="ticker-price">${item.priceUsd.toLocaleString()}</div>
              <div className="ticker-meta">
                <span>{item.name}</span>
                <span>{item.changeText}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="data-empty">
          <strong>{loading ? "Fetching live prices..." : "Live prices are temporarily unavailable"}</strong>
          <p>{tickersError ?? "The system is polling multiple public sources until live pricing becomes available."}</p>
        </div>
      )}
    </article>
  );
}
