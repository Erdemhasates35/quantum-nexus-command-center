"use client";

import { useState } from "react";

type LogEntry = { time: string; text: string; ok: boolean };

export function ControlPanel() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [busy, setBusy] = useState(false);

  async function call(action: string, extra: Record<string, unknown> = {}) {
    setBusy(true);
    try {
      const res = await fetch("/api/control", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, ...extra }),
      });
      const data = await res.json();
      setLogs((prev) => [
        {
          time: new Date().toLocaleTimeString("tr-TR"),
          text: data.message || data.error || JSON.stringify(data),
          ok: res.ok && data.ok !== false,
        },
        ...prev.slice(0, 19),
      ]);
    } catch (e) {
      setLogs((prev) => [
        {
          time: new Date().toLocaleTimeString("tr-TR"),
          text: e instanceof Error ? e.message : "Network error",
          ok: false,
        },
        ...prev.slice(0, 19),
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-slate-200">
          Kontrol Düzlemi
        </h2>
        <span className="rounded-full bg-emerald-900/50 px-2.5 py-0.5 text-[10px] font-medium uppercase text-emerald-400">
          Interactive
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          disabled={busy}
          onClick={() => call("refresh_health")}
          className="rounded-lg bg-sky-700 px-3 py-2 text-xs font-medium text-white hover:bg-sky-600 disabled:opacity-50"
        >
          Health Yenile
        </button>
        <button
          disabled={busy}
          onClick={() => call("run_pipeline")}
          className="rounded-lg bg-violet-700 px-3 py-2 text-xs font-medium text-white hover:bg-violet-600 disabled:opacity-50"
        >
          Pipeline Çalıştır
        </button>
        <button
          disabled={busy}
          onClick={() => call("status")}
          className="rounded-lg bg-slate-700 px-3 py-2 text-xs font-medium text-white hover:bg-slate-600 disabled:opacity-50"
        >
          Kontrol Durumu
        </button>
        <button
          disabled={busy}
          onClick={() =>
            call("toggle_motor", { motorId: "guard-decide", enabled: true })
          }
          className="rounded-lg bg-emerald-800 px-3 py-2 text-xs font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
        >
          Guard Aktif
        </button>
        <button
          disabled={busy}
          onClick={() =>
            call("toggle_motor", { motorId: "execution-core", enabled: false })
          }
          className="rounded-lg bg-amber-800 px-3 py-2 text-xs font-medium text-white hover:bg-amber-700 disabled:opacity-50"
        >
          Execution Pasif
        </button>
      </div>

      <div className="mt-4 max-h-48 overflow-y-auto rounded-lg border border-slate-800 bg-slate-950/60 p-3">
        {logs.length === 0 ? (
          <p className="text-xs text-slate-500">
            Komut çıktıları burada görünür. Butonlara basarak kontrol edin.
          </p>
        ) : (
          <ul className="space-y-1.5">
            {logs.map((l, i) => (
              <li key={i} className="text-xs">
                <span className="text-slate-500">{l.time}</span>{" "}
                <span className={l.ok ? "text-emerald-400" : "text-red-400"}>
                  {l.text}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
