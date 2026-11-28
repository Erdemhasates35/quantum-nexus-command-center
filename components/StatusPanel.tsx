const statusItems = [
  { label: "Orchestration Core", status: "online", color: "bg-emerald-500" },
  { label: "Component Registry", status: "loaded", color: "bg-emerald-500" },
  { label: "Multi-Modifier Pipeline", status: "ready", color: "bg-emerald-500" },
  { label: "Honeycomb Integration", status: "linked", color: "bg-sky-500" },
  { label: "Legal AI Platform", status: "linked", color: "bg-sky-500" },
  { label: "Quantum Nexus Modules", status: "linked", color: "bg-sky-500" },
];

export function StatusPanel() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {statusItems.map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-slate-800 bg-slate-900/60 p-3"
        >
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${item.color}`} />
            <span className="text-xs font-medium text-slate-300">
              {item.label}
            </span>
          </div>
          <p className="mt-1 text-[11px] uppercase tracking-wide text-slate-500">
            {item.status}
          </p>
        </div>
      ))}
    </div>
  );
}
