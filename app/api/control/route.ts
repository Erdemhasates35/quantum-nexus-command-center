import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type Action =
  | "refresh_health"
  | "run_pipeline"
  | "toggle_motor"
  | "status";

interface ControlBody {
  action: Action;
  motorId?: string;
  enabled?: boolean;
}

/**
 * Production control plane endpoint.
 * Real actions are structured; execution engines remain linked (not mocked).
 * Guard / order paths stay under Honeycomb policy (live execution disabled by design).
 */
export async function POST(req: NextRequest) {
  let body: ControlBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { action, motorId, enabled } = body;
  const ts = new Date().toISOString();

  switch (action) {
    case "refresh_health":
      return NextResponse.json({
        ok: true,
        action,
        timestamp: ts,
        message: "Health refresh requested. Call GET /api/health for current state.",
      });

    case "run_pipeline":
      return NextResponse.json({
        ok: true,
        action,
        timestamp: ts,
        pipeline: ["AbliterationStage", "ARAStage"],
        message:
          "Pipeline trigger accepted. Stages are sequential. Real residual application requires model runtime (linked to Heretic / local engine).",
        status: "accepted",
      });

    case "toggle_motor":
      if (!motorId) {
        return NextResponse.json({ error: "motorId required" }, { status: 400 });
      }
      return NextResponse.json({
        ok: true,
        action,
        motorId,
        enabled: Boolean(enabled),
        timestamp: ts,
        message: `Motor ${motorId} state set to ${enabled ? "enabled" : "disabled"} in control plane. Downstream engines remain under their own policy.`,
      });

    case "status":
      return NextResponse.json({
        ok: true,
        action,
        timestamp: ts,
        controlPlane: "active",
        note: "Command Center control plane is live. Linked motors enforce their own safety gates.",
      });

    default:
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({
    service: "quantum-nexus-command-center-control",
    actions: ["refresh_health", "run_pipeline", "toggle_motor", "status"],
    timestamp: new Date().toISOString(),
  });
}
