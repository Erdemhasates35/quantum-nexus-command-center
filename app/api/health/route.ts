import { NextResponse } from "next/server";
import { meshRequest } from "@/lib/mesh-api";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [health, registry] = await Promise.all([
      meshRequest("health"),
      meshRequest("agents"),
    ]);
    const healthBody = health.data;
    const registryBody = registry.data;
    type AgentStatus = { enabled?: boolean; execution_available?: boolean };
    const agents: AgentStatus[] = Array.isArray(registryBody.agents) ? registryBody.agents as AgentStatus[] : [];
    const healthy =
      health.response.ok &&
      registry.response.ok &&
      healthBody.ok === true &&
      registryBody.ok === true &&
      healthBody.database === "healthy" &&
      healthBody.agent_registry === "healthy";

    return NextResponse.json({
      status: healthy ? "connected" : "degraded",
      timestamp: new Date().toISOString(),
      service: "quantum-nexus-command-center",
      database: healthBody.database ?? "unavailable",
      agent_registry: healthBody.agent_registry ?? "unavailable",
      enabled_agent_count: healthBody.enabled_agent_count ?? agents.filter((agent) => agent.enabled === true).length,
      executable_agent_count: agents.filter((agent) => agent.execution_available === true).length,
      agents,
      source: "live_supabase_edge_function",
    }, { status: healthy ? 200 : 503 });
  } catch {
    return NextResponse.json({
      status: "unavailable",
      timestamp: new Date().toISOString(),
      service: "quantum-nexus-command-center",
      source: "live_supabase_edge_function",
      error: "supabase_control_plane_unreachable_or_unconfigured",
    }, { status: 503 });
  }
}
