export type RiskLevel = "low" | "medium" | "high" | "critical";

export type NavKey = "home" | "overview" | "simulation" | "approvals" | "architecture";

export interface NavItem {
  key: NavKey;
  label: string;
  hint: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface InsightItem {
  title: string;
  text: string;
}

export interface ActionItem {
  title: string;
  text: string;
  target: NavKey;
  actionLabel: string;
}

export interface ProjectReferenceItem {
  title: string;
  source: string;
  text: string;
  target: NavKey;
}

export interface StatusItem {
  title: string;
  value: string;
  detail: string;
  status: RiskLevel | "active";
}

export interface PageHeader {
  title: string;
  description: string;
  eyebrow: string;
  primaryAction: {
    label: string;
    target: NavKey;
  };
  secondaryAction: {
    label: string;
    target: NavKey;
  };
}

export interface MarketTicker {
  symbol: string;
  name: string;
  priceUsd: number;
  changeText: string;
  source: string;
  stale?: boolean;
}

export interface BoostedToken {
  tokenAddress: string;
  chainId: string;
  symbol: string;
  amount: number;
  description: string;
  url: string;
  source: string;
  stale?: boolean;
}

export interface GuardSignal {
  title: string;
  level: RiskLevel;
  detail: string;
  action: string;
}

export interface ReplacementStep {
  title: string;
  detail: string;
  impact: string;
}

export interface AuditEvent {
  time: string;
  title: string;
  status: "blocked" | "approved" | "warning";
  detail: string;
}

export interface CopilotScenario {
  id: string;
  name: string;
  summary: string;
  wallet: string;
  chain: string;
  intent: string;
  request: {
    to: string;
    method: string;
    value: string;
    route: string;
    note: string;
  };
  score: number;
  riskLevel: RiskLevel;
  signals: GuardSignal[];
  replacementSteps: ReplacementStep[];
  safeExecution: {
    route: string;
    signer: string;
    simulation: string;
    expectedOutput: string;
  };
  audit: AuditEvent[];
}

export interface OnchainCapability {
  name: string;
  endpoint: string;
  role: string;
  outcome: string;
}

export interface PolicyItem {
  level: RiskLevel;
  rule: string;
}
