import { BoostedToken } from "../../types";

interface BoostedRiskWatchProps {
  boostedTokens: BoostedToken[];
}

export function BoostedRiskWatch({ boostedTokens }: BoostedRiskWatchProps) {
  return (
    <article className="card span-2">
      <span className="section-kicker">Boosted Risk Watch</span>
      <h3>Use public DEX attention data to highlight the tokens and entry points most likely to trigger impulsive clicks right now.</h3>
      <div className="boost-grid">
        {boostedTokens.map((item) => (
          <a
            key={item.tokenAddress}
            className="boost-card"
            href={item.url}
            target="_blank"
            rel="noreferrer"
          >
            <div className="boost-head">
              <strong>{item.symbol}</strong>
              <span className={item.stale ? "feed-chip stale" : "feed-chip"}>{item.source}</span>
            </div>
            <p>{item.description}</p>
            <div className="boost-meta">
              <span>{item.chainId}</span>
              <span>Boost {item.amount}</span>
            </div>
          </a>
        ))}
      </div>
    </article>
  );
}
