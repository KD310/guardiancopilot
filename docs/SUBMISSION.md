# Guardian Copilot Submission Notes

## One-line pitch

Guardian Copilot is a chain safety copilot for everyday users on X Layer. It intercepts risky signatures, simulates dangerous actions before broadcast, explains risk in plain language, and rewrites unsafe routes into safer execution plans.

## Why it fits `I Am Human`

This product is built for human users, not only for pro traders or protocol operators.

The product goal is simple:

- help humans understand what they are signing
- help humans avoid hidden approvals, spoofed links, and toxic swap routes
- help humans still complete the intended action safely

It turns AI into a protection layer for people.

## Core demo flow

1. User pastes a transaction link, signature request, token address, or suspicious website.
2. Guardian Copilot simulates the action before broadcast.
3. The system explains what could go wrong in plain language.
4. If possible, it generates a safer replacement path.
5. The user approves the safer version or blocks the original request.
6. The action is recorded in an audit feed.

## Onchain OS mapping

### Wallet API

Used for:

- transaction simulation
- gas estimation
- approval and balance impact inspection
- pre-broadcast safety preview

### Trade API

Used for:

- safer route discovery
- slippage-constrained swap rebuilding
- removing risky pools or poor multi-hop paths

### Market API

Used for:

- token quality checks
- holder concentration analysis
- liquidity and price anomaly review
- richer user-facing explanations

### Payments API

Used for:

- premium audit checks
- security subscription workflows
- team or family protection mode

## MVP scope today

- interactive dashboard
- three demo-ready scenarios
- risk scoring model presentation
- safer replacement route UI
- audit and policy layer
- Onchain OS integration map

## Next build steps

- real wallet connection
- real signature decoding
- live transaction simulation
- route rewriting via real quotes
- guardian mode for family wallets, DAO treasuries, and new-user onboarding
