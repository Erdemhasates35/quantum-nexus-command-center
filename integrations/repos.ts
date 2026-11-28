/**
 * Real repository integration map
 * Links to existing production repositories under Erdemhasates35
 */

export interface LinkedRepo {
  id: string;
  name: string;
  fullName: string;
  url: string;
  role: string;
  language?: string;
  status: "linked" | "active" | "planned";
}

export const LINKED_REPOS: LinkedRepo[] = [
  {
    id: "honeycomb-execution-core",
    name: "Honeycomb Execution Core",
    fullName: "Erdemhasates35/honeycomb-execution-core",
    url: "https://github.com/Erdemhasates35/honeycomb-execution-core",
    role: "Go/Python order engine · Binance/Bitget Futures · Risk state machine",
    language: "Python",
    status: "linked",
  },
  {
    id: "honeycomb-omega-x",
    name: "Honeycomb Omega X",
    fullName: "Erdemhasates35/honeycomb-omega-x",
    url: "https://github.com/Erdemhasates35/honeycomb-omega-x",
    role: "Autonomous Quant Execution Control Plane · SaaS dashboard",
    language: "TypeScript",
    status: "linked",
  },
  {
    id: "legal-ai-platform",
    name: "Legal AI Platform",
    fullName: "Erdemhasates35/legal-ai-platform",
    url: "https://github.com/Erdemhasates35/legal-ai-platform",
    role: "Zero-hallucination Turkish Law + AİHM · Deontic + Citation GNN",
    language: "TypeScript",
    status: "linked",
  },
  {
    id: "quantum-nexus-os",
    name: "Quantum Nexus OS",
    fullName: "Erdemhasates35/quantum-nexus-os",
    url: "https://github.com/Erdemhasates35/quantum-nexus-os",
    role: "Core platform · AI tools directory",
    language: "C",
    status: "linked",
  },
  {
    id: "quantum-nexus-unified-core",
    name: "Quantum Nexus Unified Core",
    fullName: "Erdemhasates35/quantum-nexus-unified-core",
    url: "https://github.com/Erdemhasates35/quantum-nexus-unified-core",
    role: "Unified modules · Production Swarm + Edge Runtime",
    language: "TypeScript",
    status: "linked",
  },
  {
    id: "quantum-nexus-os-omega-admin",
    name: "Quantum Nexus OS Omega Admin",
    fullName: "Erdemhasates35/quantum-nexus-os-omega-admin",
    url: "https://github.com/Erdemhasates35/quantum-nexus-os-omega-admin",
    role: "Industrial-grade corporate production admin",
    language: "TypeScript",
    status: "linked",
  },
];
