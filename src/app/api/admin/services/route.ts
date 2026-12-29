import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { deleteService, upsertService } from "@/lib/data-store";
import { serviceSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await request.json()) as { id?: string } & Record<string, unknown>;
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check service details.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const record = await upsertService({
    id: typeof body.id === "string" ? body.id : undefined,
    ...parsed.data,
  });
  return NextResponse.json(record);
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing service id." }, { status: 400 });
  const ok = await deleteService(id);
  if (!ok) return NextResponse.json({ error: "Service not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
