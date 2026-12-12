import { MOTORS } from "@/lib/motors";

export function MotorList() {
  return (
    <div>
      <p className="mb-3 text-xs text-slate-500">
        This is an architecture inventory, not proof that the listed motors are deployed or executing. Live execution state must come from each owning service.
      </p>
      <div className="overflow-hidden rounded-xl border border-slate-800">
        <table className="min-w-full divide-y divide-slate-800 text-left text-sm">
          <thead className="bg-slate-900/80">
            <tr>
              <th className="px-4 py-3 font-medium text-slate-300">Motor</th>
              <th className="px-4 py-3 font-medium text-slate-300">Role</th>
              <th className="px-4 py-3 font-medium text-slate-300">Necessity</th>
              <th className="px-4 py-3 font-medium text-slate-300">Evidence state</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 bg-slate-950/40">
            {MOTORS.map((motor) => (
              <tr key={motor.id} className="hover:bg-slate-900/40">
                <td className="px-4 py-2.5 text-xs font-medium text-slate-100">{motor.name}</td>
                <td className="px-4 py-2.5 text-xs text-slate-400">{motor.role}</td>
                <td className="px-4 py-2.5 text-xs uppercase text-slate-500">{motor.necessity}</td>
                <td className="px-4 py-2.5">
                  <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-medium uppercase text-slate-400">declared · runtime unverified</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
