import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { updateConsultationFees } from "@/lib/data-store";
import { feeUpdateSchema } from "@/lib/validation";

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = feeUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid consultation fees payload." }, { status: 400 });
  }
  const updated = await updateConsultationFees(parsed.data);
  return NextResponse.json(updated);
}
