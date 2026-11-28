import { MOTORS } from "@/lib/motors";

export function MotorList() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      <table className="min-w-full divide-y divide-slate-800 text-left text-sm">
        <thead className="bg-slate-900/80">
          <tr>
            <th className="px-4 py-3 font-medium text-slate-300">Motor</th>
            <th className="px-4 py-3 font-medium text-slate-300">Role</th>
            <th className="px-4 py-3 font-medium text-slate-300">Necessity</th>
            <th className="px-4 py-3 font-medium text-slate-300">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/80 bg-slate-950/40">
          {MOTORS.map((m) => (
            <tr key={m.id} className="hover:bg-slate-900/40">
              <td className="px-4 py-2.5 text-xs font-medium text-slate-100">
                {m.name}
              </td>
              <td className="px-4 py-2.5 text-xs text-slate-400">{m.role}</td>
              <td className="px-4 py-2.5 text-xs uppercase text-slate-500">
                {m.necessity}
              </td>
              <td className="px-4 py-2.5">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ${
                    m.status === "integrated"
                      ? "bg-emerald-900/60 text-emerald-400"
                      : "bg-sky-900/60 text-sky-400"
                  }`}
                >
                  {m.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
