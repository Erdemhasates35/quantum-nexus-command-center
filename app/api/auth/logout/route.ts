import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { supabaseAuthUrl, supabasePublishableKey } from "@/lib/mesh-api";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).origin !== req.nextUrl.origin) {
    return NextResponse.json({ ok: false, error: "origin_not_allowed" }, { status: 403 });
  }
  const store = await cookies();
  const access = store.get("qn_access")?.value;
  if (access) {
    try {
      await fetch(supabaseAuthUrl("logout"), {
        method: "POST",
        headers: { apikey: supabasePublishableKey(), Authorization: `Bearer ${access}` },
        cache: "no-store",
      });
    } catch {
      // Local cookies are cleared even if remote revocation is temporarily unavailable.
    }
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.delete("qn_access");
  response.cookies.delete("qn_refresh");
  return response;
}
