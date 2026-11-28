/**
 * Quantum Nexus Component Registry
 * Deterministic, priority-based module discovery for multi-architecture LLMs.
 * Production-ready TypeScript port of the Python registry.
 */

export interface ComponentSpec {
  name: string;
  families: string[];
  priority: number;
  description: string;
}

export const COMPONENT_REGISTRY: ComponentSpec[] = [
  {
    name: "attn.o_proj",
    families: ["generic", "llama", "qwen2", "mistral", "gemma"],
    priority: 10,
    description: "Standard self-attention output projection",
  },
  {
    name: "mlp.down_proj",
    families: ["generic", "llama", "qwen2", "mistral", "gemma"],
    priority: 10,
    description: "Dense MLP down projection",
  },
  {
    name: "attn.o_proj",
    families: ["qwen3_moe_hybrid"],
    priority: 30,
    description: "Qwen3.5 linear attention out_proj",
  },
  {
    name: "attn.o_proj",
    families: ["deepseek_v4"],
    priority: 25,
    description: "DeepSeek V4 o_b_proj",
  },
  {
    name: "mlp.down_proj",
    families: ["qwen3_moe", "deepseek_moe", "glm"],
    priority: 20,
    description: "MoE expert down_proj",
  },
  {
    name: "mlp.down_proj",
    families: ["deepseek_v4", "glm"],
    priority: 20,
    description: "Shared experts down_proj",
  },
  {
    name: "mlp.down_proj",
    families: ["qwen4_exp"],
    priority: 20,
    description: "Qwen4-Exp shared expert",
  },
  {
    name: "mlp.down_proj",
    families: ["phi3_moe"],
    priority: 20,
    description: "Phi-3.5-MoE expert w2",
  },
  {
    name: "mlp.down_proj",
    families: ["granite_moe"],
    priority: 20,
    description: "Granite shared_mlp / expert output_linear",
  },
  {
    name: "attn.o_proj",
    families: ["lfm"],
    priority: 20,
    description: "LFM conv / self_attn out_proj",
  },
  {
    name: "mlp.down_proj",
    families: ["lfm"],
    priority: 15,
    description: "LFM feed_forward w2",
  },
].sort((a, b) => b.priority - a.priority || a.name.localeCompare(b.name));

export function listRegisteredComponents(): ComponentSpec[] {
  return [...COMPONENT_REGISTRY];
}

export function getComponentsByFamily(family: string): ComponentSpec[] {
  return COMPONENT_REGISTRY.filter((c) => c.families.includes(family));
}
