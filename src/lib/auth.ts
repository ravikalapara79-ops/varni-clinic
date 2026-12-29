import crypto from "crypto";
import { cookies } from "next/headers";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";

const DEMO_COOKIE_NAME = "varni_demo_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

const globalForAuth = globalThis as unknown as {
  __varniDemoSessionSecret?: string;
};

function getSessionSecret(): string {
  if (process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16) {
    return process.env.ADMIN_SESSION_SECRET;
  }
  if (!globalForAuth.__varniDemoSessionSecret) {
    // Stable across Next.js reloads inside same Node process
    globalForAuth.__varniDemoSessionSecret = crypto
      .createHash("sha256")
      .update(`varni-demo-local-${process.env.ADMIN_DEMO_PASSWORD || "varni-demo-2026"}`)
      .digest("hex");
  }
  return globalForAuth.__varniDemoSessionSecret;
}

export function getDemoAdminPassword(): string {
  return process.env.ADMIN_DEMO_PASSWORD || "varni-demo-2026";
}

function signPayload(payload: string): string {
  return crypto.createHmac("sha256", getSessionSecret()).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function createDemoSessionToken(): string {
  const payloadObj = {
    role: "admin",
    exp: Date.now() + SESSION_TTL_MS,
    nonce: crypto.randomBytes(12).toString("hex"),
  };
  const payload = Buffer.from(JSON.stringify(payloadObj)).toString("base64url");
  const sig = signPayload(payload);
  return `${payload}.${sig}`;
}

export function verifyDemoSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;
  const expectedSig = signPayload(payload);
  if (!safeEqual(sig, expectedSig)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === "admin" && typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export function verifyDemoPassword(input: string): boolean {
  const expected = getDemoAdminPassword();
  const hashInput = crypto.createHash("sha256").update(input).digest("hex");
  const hashExpected = crypto.createHash("sha256").update(expected).digest("hex");
  return safeEqual(hashInput, hashExpected);
}

export async function setDemoSessionCookie(isSecure?: boolean): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(DEMO_COOKIE_NAME, createDemoSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecure ?? process.env.VERCEL === "1",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export async function clearDemoSessionCookie(isSecure?: boolean): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(DEMO_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecure ?? process.env.VERCEL === "1",
    path: "/",
    maxAge: 0,
  });
}

export interface AdminSessionResult {
  authenticated: boolean;
  mode: "supabase" | "demo";
  userEmail?: string;
}

export async function getAdminSession(): Promise<AdminSessionResult> {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return { authenticated: false, mode: "supabase" };

      const adminClient = createSupabaseAdminClient();
      const { data: profile } = await adminClient
        .from("admin_profiles")
        .select("role, email")
        .eq("user_id", user.id)
        .maybeSingle();

      if (profile?.role === "admin") {
        return { authenticated: true, mode: "supabase", userEmail: user.email || profile.email };
      }
      return { authenticated: false, mode: "supabase" };
    } catch {
      return { authenticated: false, mode: "supabase" };
    }
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(DEMO_COOKIE_NAME)?.value;
  return {
    authenticated: verifyDemoSessionToken(token),
    mode: "demo",
    userEmail: "demo-admin@varni-clinic.local",
  };
}
