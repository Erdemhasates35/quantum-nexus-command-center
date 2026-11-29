import { StatusPanel } from "@/components/StatusPanel";
import { ModuleGrid } from "@/components/ModuleGrid";
import { Header } from "@/components/Header";
import { RegistryView } from "@/components/RegistryView";
import { MotorList } from "@/components/MotorList";
import { ControlPanel } from "@/components/control/ControlPanel";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Quantum Nexus Command Center
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Production orchestration · Institutional grade · Mobile-ready · Interactive control
          </p>
        </div>

        <StatusPanel />

        <section className="mt-8">
          <ControlPanel />
        </section>

        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold text-slate-200">
            High-Value Motors (extracted & coordinated)
          </h2>
          <MotorList />
        </section>

        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold text-slate-200">
            Linked Repositories
          </h2>
          <ModuleGrid />
        </section>

        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold text-slate-200">
            Component Registry
          </h2>
          <RegistryView />
        </section>
      </div>
    </main>
  );
}
