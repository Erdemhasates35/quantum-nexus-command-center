/**
 * Extracted high-value motors from real repositories.
 * Sources: honeycomb-execution-core, honeycomb-omega-x, legal-ai-platform, quantum-nexus-*.
 */

export interface Motor {
  id: string;
  name: string;
  sourceRepo: string;
  role: string;
  necessity: "critical" | "high" | "supporting";
  interaction: string[];
  status: "integrated" | "linked" | "planned";
}

export const MOTORS: Motor[] = [
  {
    id: "health-plane",
    name: "Health & Telemetry Plane",
    sourceRepo: "honeycomb-omega-x /api/health + /api/telemetry",
    role: "Live status of auth, schema, positions, guard intents",
    necessity: "critical",
    interaction: ["guard", "positions", "execution"],
    status: "integrated",
  },
  {
    id: "guard-decide",
    name: "Guard Decision Layer",
    sourceRepo: "honeycomb-omega-x /api/guard/decide",
    role: "Policy gate before any execution intent",
    necessity: "critical",
    interaction: ["health-plane", "execution", "risk"],
    status: "linked",
  },
  {
    id: "risk-state-machine",
    name: "Risk State Machine",
    sourceRepo: "honeycomb-execution-core + omega-x Risk module",
    role: "Position lifecycle, exposure limits, circuit control",
    necessity: "critical",
    interaction: ["guard-decide", "execution", "alpha-core"],
    status: "linked",
  },
  {
    id: "execution-core",
    name: "Order Execution Core",
    sourceRepo: "honeycomb-execution-core (Binance/Bitget engines)",
    role: "Signed order path, failover, position lifecycle",
    necessity: "critical",
    interaction: ["guard-decide", "risk-state-machine", "market"],
    status: "linked",
  },
  {
    id: "alpha-core",
    name: "Alpha / Signal Core",
    sourceRepo: "honeycomb-execution-core alpha_brain / alpha_core",
    role: "Signal generation and edge calculation",
    necessity: "high",
    interaction: ["execution-core", "risk-state-machine"],
    status: "linked",
  },
  {
    id: "market-data",
    name: "Multi-Venue Market Data",
    sourceRepo: "honeycomb-omega-x /api/market",
    role: "Binance USDⓈ-M + Bitget USDT-Futures public feeds",
    necessity: "high",
    interaction: ["alpha-core", "execution-core"],
    status: "linked",
  },
  {
    id: "self-healing",
    name: "Self-Healing Control",
    sourceRepo: "honeycomb-omega-x SelfHealing module",
    role: "Recovery and degradation handling",
    necessity: "high",
    interaction: ["health-plane", "execution-core"],
    status: "linked",
  },
  {
    id: "legal-failclosed",
    name: "Fail-Closed Legal Verifier",
    sourceRepo: "legal-ai-platform (deontic + citation GNN)",
    role: "No unverified claim becomes verified legal output",
    necessity: "critical",
    interaction: ["command-center", "audit"],
    status: "linked",
  },
  {
    id: "component-registry",
    name: "Component Registry",
    sourceRepo: "quantum-nexus-command-center (internal)",
    role: "Deterministic multi-architecture module discovery",
    necessity: "critical",
    interaction: ["modifier-pipeline"],
    status: "integrated",
  },
  {
    id: "modifier-pipeline",
    name: "Multi-Modifier Pipeline",
    sourceRepo: "quantum-nexus-command-center (internal)",
    role: "Ordered Abliteration → ARA residual stages",
    necessity: "high",
    interaction: ["component-registry"],
    status: "integrated",
  },
];
