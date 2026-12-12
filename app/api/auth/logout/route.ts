import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { supabaseAuthUrl, supabasePublishableKey } from "@/lib/mesh-api";

export const dynamic = "force-dynamic";

export async function POST() {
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
