import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { supabaseAuthUrl, supabasePublishableKey } from "@/lib/mesh-api";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = await cookies();
  const access = store.get("qn_access")?.value;
  const refresh = store.get("qn_refresh")?.value;
  if (!access && !refresh) return NextResponse.json({ authenticated: false });

  try {
    let token = access;
    let userResponse = token
      ? await fetch(supabaseAuthUrl("user"), {
          headers: { apikey: supabasePublishableKey(), Authorization: `Bearer ${token}` },
          cache: "no-store",
        })
      : null;

    let refreshed: Record<string, unknown> | null = null;
    if ((!userResponse || !userResponse.ok) && refresh) {
      const refreshResponse = await fetch(supabaseAuthUrl("token?grant_type=refresh_token"), {
        method: "POST",
        headers: { apikey: supabasePublishableKey(), "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: refresh }),
        cache: "no-store",
      });
      if (refreshResponse.ok) {
        const refreshData: Record<string, unknown> = await refreshResponse.json();
        refreshed = refreshData;
        token = String(refreshData.access_token ?? "");
        userResponse = await fetch(supabaseAuthUrl("user"), {
          headers: { apikey: supabasePublishableKey(), Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
      }
    }

    if (!userResponse?.ok) {
      const response = NextResponse.json({ authenticated: false });
      response.cookies.delete("qn_access");
      response.cookies.delete("qn_refresh");
      return response;
    }
    const user = await userResponse.json();
    const response = NextResponse.json({ authenticated: true, user: { id: user.id, email: user.email } });
    if (refreshed) {
      const secure = process.env.NODE_ENV === "production";
      response.cookies.set("qn_access", String(refreshed.access_token), {
        httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: Number(refreshed.expires_in ?? 3600),
      });
      response.cookies.set("qn_refresh", String(refreshed.refresh_token), {
        httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30,
      });
    }
    return response;
  } catch {
    return NextResponse.json({ authenticated: false, error: "authentication_service_unavailable" }, { status: 503 });
  }
}
