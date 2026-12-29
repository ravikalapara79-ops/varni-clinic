import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { updateClinicSettings } from "@/lib/data-store";
import { settingsUpdateSchema } from "@/lib/validation";

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = settingsUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check clinic settings fields.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const updated = await updateClinicSettings(parsed.data);
  return NextResponse.json(updated);
}
