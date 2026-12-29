import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { deleteArticle, upsertArticle } from "@/lib/data-store";
import { articleSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await request.json()) as { id?: string; publishedAt?: string } & Record<string, unknown>;
  const parsed = articleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check article fields.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const record = await upsertArticle({
    id: typeof body.id === "string" ? body.id : undefined,
    publishedAt: typeof body.publishedAt === "string" ? body.publishedAt : undefined,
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
  if (!id) return NextResponse.json({ error: "Missing article id." }, { status: 400 });
  const ok = await deleteArticle(id);
  if (!ok) return NextResponse.json({ error: "Article not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
