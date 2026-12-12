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
    const agents = Array.isArray(registryBody.agents) ? registryBody.agents : [];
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
      enabled_agent_count: healthBody.enabled_agent_count ?? agents.filter((a: any) => a.enabled).length,
      executable_agent_count: agents.filter((a: any) => a.execution_available === true).length,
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
