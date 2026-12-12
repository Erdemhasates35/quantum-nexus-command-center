"use client";

import { FormEvent, useEffect, useState } from "react";

type Agent = {
  agent_id: string;
  display_name: string;
  domain: string;
  enabled: boolean;
  execution_available: boolean;
  provider: string | null;
  mandate: string;
};

type Health = {
  status: string;
  database?: string;
  agent_registry?: string;
  enabled_agent_count?: number;
  executable_agent_count?: number;
  agents?: Agent[];
  error?: string;
};

type User = { id: string; email: string };

type Overview = {
  counts?: { agent_runs?: number; telemetry_events?: number; workflow_jobs?: number; integrations?: number };
  health?: { database?: string; agent_registry?: string; enabled_agent_count?: number };
  role?: string;
  model_provider?: { configured?: boolean; name?: string | null; model?: string | null };
};

type LogEntry = { time: string; text: string; ok: boolean };

export function ControlPanel() {
  const [health, setHealth] = useState<Health | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [overview, setOverview] = useState<Overview | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [busy, setBusy] = useState(false);

  async function loadHealth() {
    const response = await fetch("/api/health", { cache: "no-store" });
    const data = await response.json();
    setHealth(data);
  }

  async function loadOverview() {
    const response = await fetch("/api/control", { cache: "no-store" });
    const data = await response.json();
    if (response.ok && data.ok !== false) setOverview(data);
    else setOverview(null);
  }

  useEffect(() => {
    let active = true;
    async function initialise() {
      try {
        const [healthResponse, sessionResponse] = await Promise.all([
          fetch("/api/health", { cache: "no-store" }),
          fetch("/api/auth/session", { cache: "no-store" }),
        ]);
        const healthData = await healthResponse.json();
        const sessionData = await sessionResponse.json();
        if (!active) return;
        setHealth(healthData);
        if (sessionData.authenticated && sessionData.user) {
          setUser(sessionData.user);
          const overviewResponse = await fetch("/api/control", { cache: "no-store" });
          const overviewData = await overviewResponse.json();
          if (active && overviewResponse.ok) setOverview(overviewData);
        }
      } catch {
        if (active) setAuthError("Canlı servis durumu alınamadı.");
      }
    }
    void initialise();
    return () => { active = false; };
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setAuthError("");
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setAuthError("Giriş başarısız. E-posta doğrulamasını ve kimlik bilgilerini kontrol edin.");
        return;
      }
      setUser(data.user);
      setPassword("");
      await loadHealth();
      await loadOverview();
    } catch {
      setAuthError("Kimlik doğrulama servisine ulaşılamadı.");
    } finally {
      setBusy(false);
    }
  }

  async function register(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setAuthError("");
    setAuthMessage("");
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setAuthError("Hesap oluşturulamadı. E-posta adresini ve Supabase Auth ayarlarını kontrol edin.");
        return;
      }
      setPassword("");
      if (data.authenticated && data.user) {
        setUser(data.user);
        await loadOverview();
      } else {
        setAuthMode("login");
      }
      setAuthMessage(data.message ?? "Hesap oluşturuldu. E-posta doğrulamasından sonra giriş yapın.");
    } catch {
      setAuthError("Kayıt servisine ulaşılamadı.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setOverview(null);
      setLogs([]);
    } finally {
      setBusy(false);
    }
  }

  async function runAction(action: string, label: string) {
    setBusy(true);
    try {
      const response = await fetch("/api/control", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await response.json();
      const detail = data.message ?? data.error?.message ?? data.error ?? data.status ?? data.run_id ?? JSON.stringify(data);
      setLogs((previous) => [
        { time: new Date().toLocaleTimeString("tr-TR"), text: `${label}: ${typeof detail === "string" ? detail : JSON.stringify(detail)}`, ok: response.ok && data.ok !== false },
        ...previous.slice(0, 19),
      ]);
      await Promise.all([loadHealth(), loadOverview()]);
    } catch {
      setLogs((previous) => [
        { time: new Date().toLocaleTimeString("tr-TR"), text: `${label}: ağ veya servis hatası`, ok: false },
        ...previous.slice(0, 19),
      ]);
    } finally {
      setBusy(false);
    }
  }

  const agents = health?.agents ?? [];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-200">Canlı Kontrol Düzlemi</h2>
          <p className="mt-1 text-xs text-slate-500">Supabase Edge Function ve gerçek veritabanı yanıtları</p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase ${health?.status === "connected" ? "bg-emerald-900/50 text-emerald-400" : health?.status === "degraded" ? "bg-amber-900/50 text-amber-300" : "bg-red-900/50 text-red-300"}`}>
          {health?.status ?? "checking"}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
          <p className="text-[10px] uppercase text-slate-500">Database</p>
          <p className="mt-1 text-sm font-semibold text-slate-200">{health?.database ?? "unknown"}</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
          <p className="text-[10px] uppercase text-slate-500">Agent registry</p>
          <p className="mt-1 text-sm font-semibold text-slate-200">{health?.agent_registry ?? "unknown"}</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
          <p className="text-[10px] uppercase text-slate-500">Enabled agents</p>
          <p className="mt-1 text-sm font-semibold text-slate-200">{health?.enabled_agent_count ?? 0}</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
          <p className="text-[10px] uppercase text-slate-500">Executable agents</p>
          <p className="mt-1 text-sm font-semibold text-slate-200">{health?.executable_agent_count ?? 0}</p>
        </div>
      </div>

      {!user ? (
        <div className="mt-5 rounded-lg border border-slate-800 bg-slate-950/50 p-4">
          <h3 className="text-sm font-semibold text-slate-200">Operatör girişi</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            İlk kaydı oluşturan hesap veritabanı tarafından otomatik owner rolü alır. Sonraki hesaplar viewer olarak eklenir.
          </p>
          <form className="mt-4 grid gap-3 sm:max-w-md" onSubmit={authMode === "signup" ? register : login}>
            <label className="grid gap-1 text-xs text-slate-400">
              E-posta
              <input className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-sky-500" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>
            <label className="grid gap-1 text-xs text-slate-400">
              Parola
              <input className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-sky-500" type="password" autoComplete={authMode === "signup" ? "new-password" : "current-password"} minLength={authMode === "signup" ? 12 : 8} required value={password} onChange={(event) => setPassword(event.target.value)} />
            </label>
            <button disabled={busy} className="rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white disabled:opacity-50" type="submit">
              {busy ? "İşleniyor…" : authMode === "signup" ? "İlk hesabı oluştur / kayıt ol" : "Giriş yap"}
            </button>
            <button type="button" disabled={busy} onClick={() => { setAuthMode(authMode === "signup" ? "login" : "signup"); setAuthError(""); setAuthMessage(""); }} className="text-left text-xs text-sky-400 underline disabled:opacity-50">
              {authMode === "signup" ? "Mevcut hesabımla giriş yap" : "İlk hesabı oluştur"}
            </button>
            {authMessage && <p role="status" className="text-xs text-emerald-400">{authMessage}</p>}
            {authError && <p role="alert" className="text-xs text-red-400">{authError}</p>}
          </form>
        </div>
      ) : (
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/50 p-3">
            <div>
              <p className="text-xs text-slate-500">Authenticated operator</p>
              <p className="text-sm font-medium text-slate-100">{user.email}</p>
              <p className="text-[11px] text-slate-500">Workspace role: {overview?.role ?? "loading"}</p>
            </div>
            <button disabled={busy} onClick={logout} className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 disabled:opacity-50">
              Oturumu kapat
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button disabled={busy} onClick={() => runAction("refresh_health", "Runtime health")} className="rounded-lg bg-sky-700 px-3 py-2 text-xs font-medium text-white disabled:opacity-50">Sağlık denetimi</button>
            <button disabled={busy} onClick={() => runAction("evidence_audit", "Evidence audit")} className="rounded-lg bg-violet-700 px-3 py-2 text-xs font-medium text-white disabled:opacity-50">Kanıt / veri denetimi</button>
            <button disabled={busy} onClick={() => runAction("run_pipeline", "Mesh supervisor")} className="rounded-lg bg-indigo-700 px-3 py-2 text-xs font-medium text-white disabled:opacity-50">Mesh orkestrasyonu</button>
            <button disabled={busy} onClick={() => runAction("sync_reconcile", "Sync reconciliation")} className="rounded-lg bg-slate-700 px-3 py-2 text-xs font-medium text-white disabled:opacity-50">Sync metadata denetimi</button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              ["Agent runs", overview?.counts?.agent_runs],
              ["Telemetry events", overview?.counts?.telemetry_events],
              ["Workflow jobs", overview?.counts?.workflow_jobs],
              ["Integrations", overview?.counts?.integrations],
            ].map(([label, value]) => (
              <div key={String(label)} className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
                <p className="text-[10px] uppercase text-slate-500">{label}</p>
                <p className="mt-1 text-sm font-semibold tabular-nums text-slate-200">{value ?? "—"}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5">
        <h3 className="mb-2 text-sm font-semibold text-slate-200">Agent execution registry</h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {agents.map((agent) => (
            <div key={agent.agent_id} className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-200">{agent.display_name}</p>
                <span className={`text-[10px] uppercase ${agent.execution_available ? "text-emerald-400" : "text-amber-300"}`}>
                  {agent.execution_available ? "executable" : "provider required"}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{agent.mandate}</p>
            </div>
          ))}
          {agents.length === 0 && <p className="text-xs text-slate-500">Canlı agent kataloğu henüz alınamadı.</p>}
        </div>
      </div>

      <div className="mt-4 max-h-48 overflow-y-auto rounded-lg border border-slate-800 bg-slate-950/60 p-3">
        {logs.length === 0 ? (
          <p className="text-xs text-slate-500">Gerçek işlem sonuçları burada listelenir; başarısız işlemler başarı olarak gösterilmez.</p>
        ) : (
          <ul className="space-y-1.5">
            {logs.map((entry, index) => (
              <li key={index} className="text-xs">
                <span className="text-slate-500">{entry.time}</span>{" "}
                <span className={entry.ok ? "text-emerald-400" : "text-red-400"}>{entry.text}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
