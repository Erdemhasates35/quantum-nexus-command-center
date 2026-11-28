export function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-sm font-bold text-white">
            QN
          </div>
          <span className="text-sm font-semibold text-slate-100">
            Quantum Nexus
          </span>
        </div>
        <nav className="flex items-center gap-4 text-xs text-slate-400">
          <span className="hidden sm:inline">Command Center v0.1.0</span>
          <span className="rounded-full bg-emerald-900/50 px-2.5 py-0.5 text-emerald-400">
            Production
          </span>
        </nav>
      </div>
    </header>
  );
}
