"use client";

import { useEffect, useState } from "react";

type Health = {
  status?: string;
  database?: string;
  agent_registry?: string;
  enabled_agent_count?: number;
  executable_agent_count?: number;
};

export function StatusPanel() {
  const [health, setHealth] = useState<Health | null>(null);

  useEffect(() => {
    let active = true;
    async function refresh() {
      try {
        const response = await fetch("/api/health", { cache: "no-store" });
        const data = await response.json();
        if (active) setHealth(data);
      } catch {
        if (active) setHealth({ status: "unavailable" });
      }
    }
    void refresh();
    return () => { active = false; };
  }, []);

  const items = [
    { label: "Control Plane", value: health?.status ?? "checking", good: health?.status === "connected" },
    { label: "Supabase Database", value: health?.database ?? "unknown", good: health?.database === "healthy" },
    { label: "Agent Registry", value: health?.agent_registry ?? "unknown", good: health?.agent_registry === "healthy" },
    { label: "Enabled Agents", value: String(health?.enabled_agent_count ?? "—"), good: false },
    { label: "Executable Agents", value: String(health?.executable_agent_count ?? "—"), good: (health?.executable_agent_count ?? 0) > 0 },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((item) => (
        <div key={item.label} className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${item.good ? "bg-emerald-500" : "bg-amber-400"}`} />
            <span className="text-xs font-medium text-slate-300">{item.label}</span>
          </div>
          <p className="mt-1 text-[11px] uppercase tracking-wide text-slate-400">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
