const registryEntries = [
  { name: "attn.o_proj", families: "generic, llama, qwen2, mistral, gemma", priority: 10 },
  { name: "mlp.down_proj", families: "generic, llama, qwen2, mistral, gemma", priority: 10 },
  { name: "attn.o_proj (linear)", families: "qwen3_moe_hybrid", priority: 30 },
  { name: "attn.o_proj (o_b_proj)", families: "deepseek_v4", priority: 25 },
  { name: "mlp.down_proj (experts)", families: "qwen3_moe, deepseek_moe, glm", priority: 20 },
  { name: "mlp.down_proj (shared)", families: "deepseek_v4, glm, qwen4_exp", priority: 20 },
  { name: "mlp.down_proj (w2)", families: "phi3_moe", priority: 20 },
  { name: "mlp.down_proj (granite)", families: "granite_moe", priority: 20 },
  { name: "attn / ff (lfm)", families: "lfm", priority: 15 },
];

export function RegistryView() {
  return (
    <div>
      <p className="mb-3 text-xs text-slate-500">
        Static architecture compatibility catalogue. Entries are not a live inventory of installed model weights or active inference runtimes.
      </p>
      <div className="overflow-hidden rounded-xl border border-slate-800">
        <table className="min-w-full divide-y divide-slate-800 text-left text-sm">
          <thead className="bg-slate-900/80">
            <tr>
              <th className="px-4 py-3 font-medium text-slate-300">Component</th>
              <th className="px-4 py-3 font-medium text-slate-300">Families</th>
              <th className="px-4 py-3 font-medium text-slate-300">Priority</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 bg-slate-950/40">
            {registryEntries.map((entry) => (
              <tr key={entry.name + entry.families} className="hover:bg-slate-900/40">
                <td className="px-4 py-2.5 font-mono text-xs text-sky-300">{entry.name}</td>
                <td className="px-4 py-2.5 text-xs text-slate-400">{entry.families}</td>
                <td className="px-4 py-2.5 text-xs text-slate-500">{entry.priority}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
