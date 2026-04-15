import {
  ActionItem,
  AuditEvent,
  CopilotScenario,
  InsightItem,
  MetricItem,
  NavItem,
  OnchainCapability,
  PageHeader,
  PolicyItem,
  StatusItem
} from "./types";

export const navItems: NavItem[] = [
  { key: "home", label: "Home", hint: "Brand story and product entry" },
  { key: "overview", label: "Overview", hint: "Control center and live data" },
  { key: "simulation", label: "Simulation", hint: "Core demo scenarios" },
  { key: "approvals", label: "Approvals", hint: "Policy and audit loop" },
  { key: "architecture", label: "Onchain OS", hint: "Capability map and roadmap" }
];

export const pageHeaders: Record<NavItem["key"], PageHeader> = {
  home: {
    eyebrow: "Home",
    title: "",
    description:
      "This page serves as the main entry for Guardian Copilot and highlights the product position, source inspirations, and the human-centered usage path.",
    primaryAction: {
      label: "Open Overview",
      target: "overview"
    },
    secondaryAction: {
      label: "Open Simulation",
      target: "simulation"
    }
  },
  overview: {
    eyebrow: "Product Overview",
    title: "See system status, live data, and the control-center view",
    description:
      "This page combines the Command Center, live market prices, and DEX attention panels so the overview feels like an active security console.",
    primaryAction: {
      label: "Open Simulation",
      target: "simulation"
    },
    secondaryAction: {
      label: "Open Onchain OS",
      target: "architecture"
    }
  },
  simulation: {
    eyebrow: "Risk Simulation",
    title: "Turn dangerous requests into a risk page you can demo, compare, and rewrite",
    description:
      "This page focuses on high-risk scenarios, risk signals, Guard Score, and alternative execution plans. It is ideal for recording a demo and showing the core product value.",
    primaryAction: {
      label: "Open Approvals",
      target: "approvals"
    },
    secondaryAction: {
      label: "Back to Overview",
      target: "overview"
    }
  },
  approvals: {
    eyebrow: "Approval & Audit",
    title: "Turn guardrails, audit flows, and submission assets into a dedicated page",
    description:
      "This page holds the rules, timeline, audit records, and submission packaging so the product feels like a reliable system instead of a simple risk popup.",
    primaryAction: {
      label: "Open Onchain OS",
      target: "architecture"
    },
    secondaryAction: {
      label: "Open Simulation",
      target: "simulation"
    }
  },
  architecture: {
    eyebrow: "Onchain OS",
    title: "Put capability maps, integrations, and the roadmap on a dedicated technical page",
    description:
      "This page answers the technical questions judges are likely to ask, including where Onchain OS fits, how public data APIs are used, and what comes next.",
    primaryAction: {
      label: "Back to Overview",
      target: "overview"
    },
    secondaryAction: {
      label: "Open Approvals",
      target: "approvals"
    }
  }
};

export const heroMetrics: MetricItem[] = [
  { value: "3", label: "High-value demo scenarios" },
  { value: "4", label: "Onchain OS capability mappings" },
  { value: "Before signing", label: "Core intervention point" }
];

export const operatingModes: MetricItem[] = [
  { value: "Wallet API", label: "Pre-sign simulation" },
  { value: "Trade API", label: "Transaction rewriting" },
  { value: "Market API", label: "Market validation" }
];

export const heroHighlights: InsightItem[] = [
  {
    title: "Risk detection",
    text: "Identify malicious approvals, high slippage, spoofed airdrop sites, and abnormal routes, then explain not only that they are dangerous, but why."
  },
  {
    title: "Transaction rewriting",
    text: "Turn the original request into a safer execution path, such as exact approvals, protected swaps, or redirects to trusted entry points."
  },
  {
    title: "Human-readable explanation",
    text: "Translate complex contract calls into language ordinary users can act on immediately instead of dropping technical jargon on them."
  }
];

export const quickActions: ActionItem[] = [
  {
    title: "Start from Home",
    text: "Review the product structure, source inspirations, and user value first, then decide how to narrate the demo.",
    target: "home",
    actionLabel: "Open Home"
  },
  {
    title: "Start from Simulation",
    text: "Jump straight into high-risk scenarios. This is the fastest way to show Guardian’s immediate value in a recorded demo.",
    target: "simulation",
    actionLabel: "Open Simulation"
  },
  {
    title: "Start from Audit",
    text: "Review policy guardrails, the timeline, and the audit feed to emphasize that this is a reliable system rather than a chat wrapper.",
    target: "approvals",
    actionLabel: "Open Audit"
  },
  {
    title: "Start from Architecture",
    text: "Open the Onchain OS capability map, integration path, and expansion plan. This is useful when judges start asking technical follow-up questions.",
    target: "architecture",
    actionLabel: "Open Architecture"
  }
];

export const coreLoops: InsightItem[] = [
  {
    title: "Pre-sign simulation",
    text: "Wallet API runs the simulation first to inspect asset changes, approval scope, gas cost, and hidden calls so risk appears before the signature step."
  },
  {
    title: "Market-layer validation",
    text: "Market API checks token liquidity, holder concentration, price anomalies, and behavior history so the analysis goes beyond contract-level safety."
  },
  {
    title: "Safer replacement route",
    text: "Trade API requotes and shrinks the risk surface by limiting slippage, replacing risky pools, splitting orders, or switching to a trusted route."
  },
  {
    title: "Audit and review",
    text: "Every block, explanation, rewrite, and final decision becomes a traceable log for both individual accounts and team governance."
  }
];

export const audienceValue: InsightItem[] = [
  {
    title: "For newcomers",
    text: "Translate signing, approval, and trading risk into clear questions like “Will I lose money?”, “Why is this dangerous?”, and “How can I still do this safely?”"
  },
  {
    title: "For active traders",
    text: "Add limit protection, split orders, whitelist routes, and risk stop-loss logic when chasing momentum without completely breaking trading flow."
  },
  {
    title: "For teams",
    text: "Use rule-based policies, unified logs, and audit views to upgrade security judgment from personal experience into a repeatable system capability."
  }
];

export const securitySurfaces: InsightItem[] = [
  {
    title: "Signature Guard",
    text: "Decode typed data, permit flows, allowances, and bundled multicalls to catch hidden approvals and control transfer."
  },
  {
    title: "Swap Guard",
    text: "Detect high slippage, unclear transfer taxes, shallow pools, abnormal quotes, and suspicious routing paths."
  },
  {
    title: "Site Guard",
    text: "Detect spoofed websites, temporary campaign domains, suspicious certificates, and entry pages with weak onchain attribution."
  },
  {
    title: "Audit Feed",
    text: "Turn parsing, blocking, replacement plans, and final actions into a security timeline that users and teams can review."
  }
];

export const approvalPolicies: PolicyItem[] = [
  { level: "critical", rule: "Reject broadcast by default and only offer an explanation, an official entry point, and a safer execution alternative." },
  { level: "high", rule: "Allow the user to continue, but only after rewriting the path, limiting the amount, and confirming the simulation result." },
  { level: "medium", rule: "Show a prominent warning and recommend safer defaults plus an additional confirmation step." },
  { level: "low", rule: "Allow normal execution while still keeping the audit log and full context." }
];

export const roadmapItems: InsightItem[] = [
  { title: "Live decoding", text: "Connect a real wallet and real signature decoding so raw requests can be explained directly to the user." },
  { title: "Route rewriting", text: "Integrate real Trade and Wallet capabilities so dangerous paths can be rewritten into safe executable versions." },
  { title: "Guardian network", text: "Support shared policy and collaborative approval modes for family wallets, DAO treasuries, and multisig teams." }
];

export const executionChecklist: InsightItem[] = [
  { title: "Simulate first", text: "Every high-risk request is previewed through Wallet API first so the user never confirms in the dark." },
  { title: "Explain next", text: "Use clear human language to describe the worst case, the source of risk, and the safer path forward." },
  { title: "Execute last", text: "If the user still wants to continue, the system switches to a protected version and keeps a full audit record." }
];

export const commandCenter: StatusItem[] = [
  {
    title: "Risk scanning engine",
    value: "Active",
    detail: "Continuously listens for signature, approval, swap, and site-connection events.",
    status: "active"
  },
  {
    title: "Route rewriting state",
    value: "Ready",
    detail: "Can rewrite high-risk routes into exact approvals, protected limit orders, or trusted entry points.",
    status: "medium"
  },
  {
    title: "Human explanation layer",
    value: "Live",
    detail: "Turns contract semantics into decision-ready guidance for everyday users.",
    status: "low"
  },
  {
    title: "Audit trail",
    value: "Recorded",
    detail: "Every block, approval, and replacement route becomes a traceable log.",
    status: "high"
  }
];

export const approvalLanes: InsightItem[] = [
  {
    title: "Newcomer mode",
    text: "The default stance is more conservative. Dangerous requests are blocked immediately, and only trusted entry points plus least-privilege execution remain available."
  },
  {
    title: "Trader mode",
    text: "Users may continue, but only with limit protection, split execution, whitelist routes, and simulation confirmation enabled."
  },
  {
    title: "Team mode",
    text: "Emphasizes shared policies, audit trails, and role-based views for DAO treasuries or family accounts."
  }
];

export const architectureTracks: InsightItem[] = [
  {
    title: "Wallet Track",
    text: "Wallet connection, account and network listening, and pre-sign simulation form the first product entry point to ship."
  },
  {
    title: "Risk Track",
    text: "Combines Market, Trade, and contract semantic analysis to produce a fuller risk conclusion."
  },
  {
    title: "Execution Track",
    text: "Hands the rewritten request back to the user for confirmation so “knowing it is risky” can still become “executing it safely.”"
  },
  {
    title: "Service Track",
    text: "Combines Payments API with subscription, security audit, and team risk-control services."
  }
];

export const launchTracks: ActionItem[] = [
  {
    title: "Record the demo flow",
    text: "Start on the simulation page and then jump to approvals to create the shortest hackathon-ready presentation path.",
    target: "simulation",
    actionLabel: "Record Demo"
  },
  {
    title: "Walk the submission flow",
    text: "Browse from Home to Overview to Architecture to better explain product logic, inspirations, and technical integration.",
    target: "architecture",
    actionLabel: "Open Path"
  }
];

export const scenarios: CopilotScenario[] = [
  {
    id: "permit-drainer",
    name: "Malicious approval interception",
    summary: "The user is about to sign an unlimited approval that looks like an ordinary airdrop claim on the surface.",
    wallet: "0x4B62...91F2",
    chain: "X Layer Mainnet",
    intent: "Claim the Meme Season airdrop",
    request: {
      to: "0xDEAD...BEEF",
      method: "permit2 + setApprovalForAll",
      value: "0 OKB",
      route: "Unknown router -> hidden delegatecall",
      note: "The frontend promotes this as a free mint, but the signature payload contains an unlimited approval."
    },
    score: 91,
    riskLevel: "critical",
    signals: [
      {
        title: "Unlimited approval",
        level: "critical",
        detail: "The signature grants long-term asset-transfer permission to an unknown contract.",
        action: "Block immediately and require an exact-amount approval instead."
      },
      {
        title: "Unverified route",
        level: "high",
        detail: "The contract is not on the trusted allowlist, and the call path includes delegatecall.",
        action: "Switch to an OKX route or another trusted DEX route."
      },
      {
        title: "Abnormal social momentum",
        level: "medium",
        detail: "Traffic surged in the last 24 hours, but active onchain addresses are highly concentrated.",
        action: "Downgrade confidence and avoid recommending direct interaction."
      }
    ],
    replacementSteps: [
      {
        title: "Switch to read-only inspection mode",
        detail: "Use Wallet API to simulate the signature and execution result before any broadcast.",
        impact: "Confirm whether assets can be drained by a third party."
      },
      {
        title: "Validate the asset with Market API",
        detail: "Confirm whether the target NFT or token has real liquidity and a meaningful holder distribution.",
        impact: "Avoid getting misled by fake assets."
      },
      {
        title: "Rewrite into an exact-approval transaction",
        detail: "If the user still insists on continuing, Copilot narrows the approval scope to the amount needed for a single action.",
        impact: "Reduce the unlimited approval to the minimum required permission."
      }
    ],
    safeExecution: {
      route: "Wallet simulate -> Market verify -> exact approval -> user sign",
      signer: "OKX Wallet / Agentic Wallet session",
      simulation: "Expected outcome: 1 dangerous approval blocked and 0 asset loss",
      expectedOutput: "Permissions remain limited to a single transaction and do not allow future bulk transfers."
    },
    audit: [
      {
        time: "09:12",
        title: "Signature request enters Guardian",
        status: "warning",
        detail: "A mixed request containing permit2 and setApprovalForAll is detected."
      },
      {
        time: "09:12",
        title: "Simulation is triggered",
        status: "warning",
        detail: "Wallet API simulation shows that the third-party route can drain assets."
      },
      {
        time: "09:13",
        title: "Dangerous request blocked",
        status: "blocked",
        detail: "The system rejects the original broadcast and generates a safer alternative path."
      }
    ]
  },
  {
    id: "slippage-trap",
    name: "High-slippage swap repair",
    summary: "The user wants to chase a trending meme coin, but the slippage and taxes on the original route are extremely dangerous.",
    wallet: "0x8A14...3C77",
    chain: "X Layer Mainnet",
    intent: "Buy HOTDOG with 120 USDT",
    request: {
      to: "0xRouter...44AA",
      method: "swapExactTokensForTokens",
      value: "0 USDT",
      route: "Aggregator route with 3 hops",
      note: "The route the user copied defaults to 18% slippage, and the target token appears to have a transfer tax."
    },
    score: 74,
    riskLevel: "high",
    signals: [
      {
        title: "Excessive slippage",
        level: "high",
        detail: "An 18% slippage setting is beyond a normal retail user safety threshold.",
        action: "Use Trade API to requote and keep slippage within 3%."
      },
      {
        title: "Unclear token tax",
        level: "high",
        detail: "The target token has a suspicious transfer tax, so the real received amount is uncertain.",
        action: "Test with a smaller amount first and then decide whether to continue."
      },
      {
        title: "Thin liquidity depth",
        level: "medium",
        detail: "The first two pools are too shallow and can quickly consume the quoted price.",
        action: "Split the trade and prioritize the main pool."
      }
    ],
    replacementSteps: [
      {
        title: "Requote with Trade API",
        detail: "Switch to the aggregator’s best route and exclude blacklisted pools.",
        impact: "Improve execution cost and reduce routes with more than three hops."
      },
      {
        title: "Simulate split execution with Wallet API",
        detail: "Break the 120 USDT order into three simulated trades to find the best execution window.",
        impact: "Reduce per-trade slippage and tax variance."
      },
      {
        title: "Add a Guardian limit guardrail",
        detail: "If execution price moves more than 4% away from the reference price, the broadcast is cancelled automatically.",
        impact: "Turn momentum chasing into a guarded probe trade."
      }
    ],
    safeExecution: {
      route: "Trade quote -> Wallet simulation -> protected split swap",
      signer: "User wallet with risk guardrail",
      simulation: "Expected outcome: recover about 11.6 USDT in value and materially reduce failure risk",
      expectedOutput: "Three protected fills with a maximum slippage of 3.2%."
    },
    audit: [
      {
        time: "13:40",
        title: "User starts the HOTDOG buy",
        status: "warning",
        detail: "The system captures a high-risk trade link coming from an external group."
      },
      {
        time: "13:41",
        title: "Requote completed",
        status: "approved",
        detail: "Trade API finds a better primary-pool route with an estimated 9.7% cost improvement."
      },
      {
        time: "13:41",
        title: "Limit guardrail activated",
        status: "approved",
        detail: "If execution moves away from the expected price, Guardian prevents the trade from going onchain."
      }
    ]
  },
  {
    id: "spoofed-airdrop",
    name: "Spoofed airdrop detection",
    summary: "The user receives a seemingly official airdrop page that asks for a wallet connection and multiple signatures.",
    wallet: "0x9D31...7AC4",
    chain: "X Layer Mainnet",
    intent: "Connect a wallet to claim the official reward",
    request: {
      to: "airdrop-xlayer-bonus.xyz",
      method: "wallet connect + typed data sign",
      value: "0",
      route: "Web domain + offchain sign",
      note: "The site domain resembles the official one, but its certificate and deployment record look suspicious."
    },
    score: 83,
    riskLevel: "critical",
    signals: [
      {
        title: "Spoofed domain",
        level: "critical",
        detail: "The domain differs from the official site by only one character, which is a classic phishing pattern.",
        action: "Block it directly and redirect the user to the official domain."
      },
      {
        title: "Signature payload does not match the campaign",
        level: "high",
        detail: "The page asks the user to sign approval-oriented typed data instead of a simple login message.",
        action: "Reject the signature and decode it before anything else."
      },
      {
        title: "Weak onchain attribution",
        level: "medium",
        detail: "No official campaign contract or trusted announcement anchor can be found onchain.",
        action: "Require the user to enter only through an official source."
      }
    ],
    replacementSteps: [
      {
        title: "Switch to Guardian safe-browsing mode",
        detail: "Decode the page’s signature request and contract target addresses.",
        impact: "See the real intent of the signature before anything is signed."
      },
      {
        title: "Verify again through an official market entry",
        detail: "Cross-check the site using trusted project data from the Market and Wallet layers.",
        impact: "Avoid falling into an external phishing funnel."
      },
      {
        title: "Generate a security alert card",
        detail: "Share the risk summary with the user and their designated safety contact.",
        impact: "Works well for family accounts and newcomer protection."
      }
    ],
    safeExecution: {
      route: "Domain check -> signature decode -> trusted source redirect",
      signer: "No signature allowed",
      simulation: "Expected outcome: identify and block two spoofed sites",
      expectedOutput: "The user signs nothing and is redirected to a trusted campaign entry."
    },
    audit: [
      {
        time: "20:05",
        title: "Suspicious site opened",
        status: "warning",
        detail: "Guardian’s browsing layer detects a lookalike domain and abnormal SSL records."
      },
      {
        time: "20:06",
        title: "Signature request decoded",
        status: "warning",
        detail: "The typed data contains semantics that may transfer asset control."
      },
      {
        time: "20:06",
        title: "Airdrop entry flagged as spoofed",
        status: "blocked",
        detail: "The system provides an official alternative entry and blocks the wallet connection."
      }
    ]
  }
];

export const capabilityMap: OnchainCapability[] = [
  {
    name: "Wallet API",
    endpoint: "Balance / Transaction / Simulation",
    role: "Simulate signatures before broadcast, estimate gas, and inspect asset impact.",
    outcome: "Move dangerous transactions from post-sign regret into pre-sign understanding."
  },
  {
    name: "Trade API",
    endpoint: "Quote / Route / Execution",
    role: "Rewrite swaps with a better route and exclude high-risk pools or excessive slippage.",
    outcome: "Shift from raw-link trading into a Guardian-protected route."
  },
  {
    name: "Market API",
    endpoint: "Token / Holder / Price / Portfolio",
    role: "Add token liquidity, holder concentration, price anomalies, and behavior history.",
    outcome: "Extend risk explanations beyond contract semantics into the market layer."
  },
  {
    name: "Payments API",
    endpoint: "x402 verify / settle",
    role: "Provide pay-per-use support for premium audits, team controls, and security subscriptions.",
    outcome: "Create a sustainable business model for security services."
  }
];

export const guardPrinciples = [
  "Do not trust external routes, spoofed sites, or unlimited approvals by default.",
  "Simulate every high-risk action first, explain it second, and only then allow signing.",
  "If a safer least-privilege version can be generated, do not reject the user intent outright.",
  "Translate security from expert terminology into decision cards ordinary users can understand."
];

export const timeline: AuditEvent[] = [
  {
    time: "T-5s",
    title: "Capture the user request",
    status: "approved",
    detail: "Guardian captures a signature, transfer, swap, or site-connection event."
  },
  {
    time: "T-4s",
    title: "Wallet API simulation",
    status: "approved",
    detail: "Estimate the transaction outcome, asset changes, approval scope, and gas risk."
  },
  {
    time: "T-3s",
    title: "Market / Trade cross-check",
    status: "approved",
    detail: "Validate token quality, liquidity, route depth, slippage, and alternative paths."
  },
  {
    time: "T-2s",
    title: "AI risk translation",
    status: "warning",
    detail: "Translate complex technical risk into explanations and actions that newcomers can understand."
  },
  {
    time: "T-1s",
    title: "Execute or block",
    status: "blocked",
    detail: "Generate a safer transaction version or reject the dangerous request."
  }
];
