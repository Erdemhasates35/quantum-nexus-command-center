const modules = [
  {
    name: "Honeycomb Execution Core",
    repo: "honeycomb-execution-core",
    url: "https://github.com/Erdemhasates35/honeycomb-execution-core",
    role: "Order engine · Risk state machine · Futures execution",
    status: "linked",
  },
  {
    name: "Honeycomb Omega X",
    repo: "honeycomb-omega-x",
    url: "https://github.com/Erdemhasates35/honeycomb-omega-x",
    role: "SaaS control plane · Multi-agent trading dashboard",
    status: "linked",
  },
  {
    name: "Legal AI Platform",
    repo: "legal-ai-platform",
    url: "https://github.com/Erdemhasates35/legal-ai-platform",
    role: "Turkish Law + AİHM · Deontic logic · Citation GNN",
    status: "linked",
  },
  {
    name: "Quantum Nexus OS",
    repo: "quantum-nexus-os",
    url: "https://github.com/Erdemhasates35/quantum-nexus-os",
    role: "Core platform · AI tools directory",
    status: "linked",
  },
  {
    name: "Quantum Nexus Unified Core",
    repo: "quantum-nexus-unified-core",
    url: "https://github.com/Erdemhasates35/quantum-nexus-unified-core",
    role: "Unified modules · Swarm + Edge runtime",
    status: "linked",
  },
  {
    name: "Component Registry",
    repo: "internal",
    url: "#",
    role: "Deterministic architecture discovery · Multi-family support",
    status: "active",
  },
  {
    name: "Multi-Modifier Pipeline",
    repo: "internal",
    url: "#",
    role: "Sequential Abliteration · ARA · Composable stages",
    status: "active",
  },
  {
    name: "uv Enterprise Layer",
    repo: "internal",
    url: "#",
    role: "Locked dependencies · Offline · CI reproducibility",
    status: "active",
  },
];

export function ModuleGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {modules.map((m) => (
        <a
          key={m.name}
          href={m.url}
          target={m.url.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="group rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition hover:border-sky-700 hover:bg-slate-900"
        >
          <div className="flex items-start justify-between">
            <h3 className="text-sm font-semibold text-slate-100 group-hover:text-sky-300">
              {m.name}
            </h3>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ${
                m.status === "active"
                  ? "bg-emerald-900/60 text-emerald-400"
                  : "bg-sky-900/60 text-sky-400"
              }`}
            >
              {m.status}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            {m.role}
          </p>
          {m.repo !== "internal" && (
            <p className="mt-2 truncate text-[11px] text-slate-600">
              {m.repo}
            </p>
          )}
        </a>
      ))}
    </div>
  );
}
