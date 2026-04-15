# Guardian Copilot

Guardian Copilot is a hackathon MVP for the OKX Build X `I Am Human` track.

It is a chain safety copilot for everyday users on X Layer:

- intercept risky signatures before the user signs
- simulate swaps and approvals before broadcast
- explain technical risk in plain language
- rewrite dangerous routes into safer execution plans
- keep an audit trail for user trust and team operations

## Why this product

Most Web3 security tools stop at warnings. Guardian Copilot goes one step further:

`dangerous intent -> risk simulation -> plain-language explanation -> safer replacement route`

That makes it a better fit for human users, not only for expert traders.

## Hackathon fit

- Track: `I Am Human`
- Chain focus: `X Layer`
- Core story: AI is not replacing the user, it is protecting the user
- Onchain OS fit:
  - `Wallet API` for simulation, balances, transaction inspection
  - `Trade API` for safer route rewriting and protected swap flow
  - `Market API` for token quality, holder concentration, liquidity, price anomalies
  - `Payments API` for premium security checks and team workflows

## Product modules

### 1. Product Overview

Explains the user problem, the product loop, and why it is different from a simple blacklist checker.

### 2. Risk Simulation

Three ready-to-demo scenarios:

- malicious approval interception
- high-slippage meme swap repair
- spoofed airdrop website detection

Each scenario includes:

- original user intent
- risky raw request
- guard score
- risk signals
- safer replacement route

### 3. Approvals and Audit

Shows how Guardian blocks, warns, or safely rewrites actions.

### 4. Onchain OS Architecture

Maps the MVP to Wallet, Trade, Market, and Payments APIs.

## References from past projects

This MVP was shaped by patterns observed in previous dashboard projects:

- `xbot`: large multi-role dashboard structure
- `AgentHedge` and `swarmmind`: real-time risk and event visualization
- `SusuOnX` and `agent-nexus`: conversational AI product surface
- `ClawQuest` and `ai2humanwork`: proof and workflow closure design

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Next steps

- connect real Onchain OS API calls
- add wallet connect and transaction simulation
- add signature decoder and approval parser
- add team mode for guardians, parents, and DAO treasury operators
