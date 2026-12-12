import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { meshRequest } from "@/lib/mesh-api";

export const dynamic = "force-dynamic";

async function sessionToken() {
  const store = await cookies();
  return store.get("qn_access")?.value ?? null;
}

function originAllowed(req: NextRequest) {
  const origin = req.headers.get("origin");
  return !origin || new URL(origin).origin === req.nextUrl.origin;
}

export async function GET() {
  const token = await sessionToken();
  if (!token) return NextResponse.json({ ok: false, error: "authentication_required" }, { status: 401 });
  try {
    const result = await meshRequest("overview", { token });
    return NextResponse.json(result.data, { status: result.response.status });
  } catch {
    return NextResponse.json({ ok: false, error: "control_plane_unavailable" }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  if (!originAllowed(req)) return NextResponse.json({ ok: false, error: "origin_not_allowed" }, { status: 403 });
  const token = await sessionToken();
  if (!token) return NextResponse.json({ ok: false, error: "authentication_required" }, { status: 401 });

  let body: { action?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const requestId = crypto.randomUUID();
  try {
    if (body.action === "refresh_health") {
      const result = await meshRequest("run-agent", {
        method: "POST",
        token,
        idempotencyKey: requestId,
        body: {
          agent_id: "runtime-operator",
          request_id: requestId,
          input: { requested_at: new Date().toISOString(), source: "command-center" },
        },
      });
      return NextResponse.json(result.data, { status: result.response.status });
    }

    if (body.action === "evidence_audit") {
      const result = await meshRequest("run-agent", {
        method: "POST",
        token,
        idempotencyKey: requestId,
        body: {
          agent_id: "evidence-steward",
          request_id: requestId,
          input: { requested_at: new Date().toISOString(), source: "command-center" },
        },
      });
      return NextResponse.json(result.data, { status: result.response.status });
    }

    if (body.action === "run_pipeline") {
      const result = await meshRequest("run-agent", {
        method: "POST",
        token,
        idempotencyKey: requestId,
        body: {
          agent_id: "mesh-supervisor",
          request_id: requestId,
          input: { requested_at: new Date().toISOString(), source: "command-center" },
        },
      });
      return NextResponse.json(result.data, { status: result.response.status });
    }

    if (body.action === "sync_reconcile") {
      const result = await meshRequest("jobs", {
        method: "POST",
        token,
        idempotencyKey: requestId,
        body: { job_type: "sync.reconcile", idempotency_key: requestId, payload: { source: "command-center" } },
      });
      return NextResponse.json(result.data, { status: result.response.status });
    }

    return NextResponse.json({ ok: false, error: "unsupported_action" }, { status: 400 });
  } catch {
    return NextResponse.json({ ok: false, error: "control_plane_unavailable" }, { status: 503 });
  }
}
