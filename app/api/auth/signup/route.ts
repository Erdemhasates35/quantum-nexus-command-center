import { NextRequest, NextResponse } from "next/server";
import { supabaseAuthUrl, supabasePublishableKey } from "@/lib/mesh-api";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).origin !== req.nextUrl.origin) {
    return NextResponse.json({ ok: false, error: "origin_not_allowed" }, { status: 403 });
  }

  let body: { email?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase();
  const password = body.password;
  if (!email || !password || password.length < 12) {
    return NextResponse.json({ ok: false, error: "valid_email_and_password_minimum_12_characters_required" }, { status: 400 });
  }

  try {
    const upstream = await fetch(supabaseAuthUrl("signup"), {
      method: "POST",
      headers: { apikey: supabasePublishableKey(), "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
    const data = await upstream.json();
    if (!upstream.ok) {
      return NextResponse.json({ ok: false, error: "account_creation_failed_check_auth_configuration_or_existing_account" }, { status: 400 });
    }

    const response = NextResponse.json({
      ok: true,
      authenticated: Boolean(data.access_token && data.refresh_token && data.user),
      confirmation_required: !data.access_token,
      user: data.user ? { id: data.user.id, email: data.user.email } : null,
      message: data.access_token
        ? "Account created and signed in. The first account receives workspace owner membership."
        : "Account created. Confirm the email address, then sign in. The first account receives workspace owner membership.",
    });
    if (data.access_token && data.refresh_token && data.user) {
      const secure = process.env.NODE_ENV === "production";
      response.cookies.set("qn_access", data.access_token, {
        httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: Math.max(60, data.expires_in ?? 3600),
      });
      response.cookies.set("qn_refresh", data.refresh_token, {
        httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30,
      });
    }
    return response;
  } catch {
    return NextResponse.json({ ok: false, error: "authentication_service_unavailable" }, { status: 503 });
  }
}
