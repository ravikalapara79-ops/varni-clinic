import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAdminClinicData } from "@/lib/data-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const data = await getAdminClinicData();
    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (err) {
    console.error("Failed to load admin data:", err);
    return NextResponse.json({ error: "Unable to load admin data." }, { status: 500 });
  }
}
