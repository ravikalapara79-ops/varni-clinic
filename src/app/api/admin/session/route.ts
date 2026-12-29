import { NextRequest, NextResponse } from "next/server";
import {
  clearDemoSessionCookie,
  getAdminSession,
  setDemoSessionCookie,
  verifyDemoPassword,
} from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const password = (body.password || "").trim();
    if (!password) {
      return NextResponse.json({ error: "Password is required." }, { status: 400 });
    }

    if (isSupabaseConfigured()) {
      const email = (body.email || "").trim();
      if (!email) {
        return NextResponse.json({ error: "Admin email is required." }, { status: 400 });
      }
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error || !data.user) {
        return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
      }

      const adminClient = createSupabaseAdminClient();
      const { data: profile } = await adminClient
        .from("admin_profiles")
        .select("role")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (profile?.role !== "admin") {
        await supabase.auth.signOut();
        return NextResponse.json(
          { error: "This account does not have clinic admin access." },
          { status: 403 }
        );
      }

      return NextResponse.json({ ok: true, mode: "supabase", email: data.user.email });
    }

    // Demo Mode authentication
    if (!verifyDemoPassword(password)) {
      return NextResponse.json({ error: "Invalid admin password." }, { status: 401 });
    }
    const isSecure =
      request.nextUrl.protocol === "https:" ||
      request.headers.get("x-forwarded-proto") === "https";
    await setDemoSessionCookie(isSecure);
    return NextResponse.json({ ok: true, mode: "demo" });
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json({ error: "Login failed. Please try again." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      await supabase.auth.signOut();
    } catch {
      // ignore
    }
  } else {
    const isSecure =
      request.nextUrl.protocol === "https:" ||
      request.headers.get("x-forwarded-proto") === "https";
    await clearDemoSessionCookie(isSecure);
  }
  return NextResponse.json({ ok: true });
}

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json(session, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
