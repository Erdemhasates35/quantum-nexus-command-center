const modules = [
  {
    name: "Honeycomb Execution Core",
    repo: "honeycomb-execution-core",
    url: "https://github.com/Erdemhasates35/honeycomb-execution-core",
    role: "Order engine · Risk state machine · Futures execution",
    status: "source reference",
  },
  {
    name: "Honeycomb Omega X",
    repo: "honeycomb-omega-x",
    url: "https://github.com/Erdemhasates35/honeycomb-omega-x",
    role: "SaaS control plane · Multi-agent trading dashboard",
    status: "source reference",
  },
  {
    name: "Legal AI Platform",
    repo: "legal-ai-platform",
    url: "https://github.com/Erdemhasates35/legal-ai-platform",
    role: "Turkish Law + AİHM · Deontic logic · Citation GNN",
    status: "source reference",
  },
  {
    name: "Quantum Nexus OS",
    repo: "quantum-nexus-os",
    url: "https://github.com/Erdemhasates35/quantum-nexus-os",
    role: "Core platform · AI tools directory",
    status: "source reference",
  },
  {
    name: "Quantum Nexus Unified Core",
    repo: "quantum-nexus-unified-core",
    url: "https://github.com/Erdemhasates35/quantum-nexus-unified-core",
    role: "Unified modules · Swarm + Edge runtime",
    status: "source reference",
  },
  {
    name: "Component Registry",
    repo: "internal catalogue",
    url: "#",
    role: "Static architecture compatibility catalogue",
    status: "catalogue",
  },
  {
    name: "Multi-Modifier Pipeline",
    repo: "internal catalogue",
    url: "#",
    role: "Declared Abliteration / ARA stage design; runtime not verified",
    status: "catalogue",
  },
  {
    name: "uv Enterprise Layer",
    repo: "internal catalogue",
    url: "#",
    role: "Dependency and reproducibility design reference",
    status: "catalogue",
  },
];

export function ModuleGrid() {
  return (
    <div>
      <p className="mb-3 text-xs text-slate-500">
        GitHub links are source references. A repository link does not imply a deployed, authenticated, or runtime-verified integration.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {modules.map((module) => (
          <a
            key={module.name}
            href={module.url}
            target={module.url.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="group rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition hover:border-sky-700 hover:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-100 group-hover:text-sky-300">{module.name}</h3>
              <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-medium uppercase text-slate-400">{module.status}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">{module.role}</p>
            <p className="mt-2 truncate text-[11px] text-slate-600">{module.repo}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
