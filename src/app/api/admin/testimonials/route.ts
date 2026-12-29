import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { deleteTestimonial, upsertTestimonial } from "@/lib/data-store";
import { testimonialSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await request.json()) as { id?: string; consentedAt?: string } & Record<string, unknown>;
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check testimonial details.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const record = await upsertTestimonial({
    id: typeof body.id === "string" ? body.id : undefined,
    consentedAt: typeof body.consentedAt === "string" ? body.consentedAt : undefined,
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
  if (!id) return NextResponse.json({ error: "Missing testimonial id." }, { status: 400 });
  const ok = await deleteTestimonial(id);
  if (!ok) return NextResponse.json({ error: "Testimonial not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
