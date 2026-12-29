import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { deleteMediaRecord, saveMediaRecord } from "@/lib/data-store";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import type { MediaSlot } from "@/types/clinic";

const VALID_SLOTS = new Set<MediaSlot>([
  "logo",
  "doctor_portrait",
  "clinic_exterior",
  "clinic_reception",
  "clinic_consultation",
]);

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const slot = String(formData.get("slot") || "") as MediaSlot;
    const altEn = String(formData.get("altEn") || "").trim() || "VARNI CLINIC media";
    const altGu = String(formData.get("altGu") || "").trim() || "વર્ણી ક્લિનિક ફોટો";
    const file = formData.get("file");

    if (!VALID_SLOTS.has(slot)) {
      return NextResponse.json({ error: "Invalid media slot." }, { status: 400 });
    }
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please choose an image file." }, { status: 400 });
    }
    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Only JPG, PNG, and WebP images are supported." },
        { status: 400 }
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "Image must be smaller than 5 MB." }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${slot}-${Date.now()}.${ext}`;
    let publicUrl = "";

    if (isSupabaseConfigured()) {
      const supabase = createSupabaseAdminClient();
      const { error: uploadError } = await supabase.storage
        .from("clinic-media")
        .upload(fileName, buffer, {
          contentType: file.type,
          upsert: true,
        });
      if (uploadError) {
        return NextResponse.json({ error: uploadError.message }, { status: 500 });
      }
      const { data: pubData } = supabase.storage.from("clinic-media").getPublicUrl(fileName);
      publicUrl = pubData.publicUrl;
    } else if (process.env.VERCEL === "1") {
      return NextResponse.json(
        {
          error:
            "Photo uploads on Vercel require Supabase Storage. Please connect Supabase environment variables first.",
        },
        { status: 400 }
      );
    } else {
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(path.join(uploadDir, fileName), buffer);
      publicUrl = `/uploads/${fileName}`;
    }

    const record = await saveMediaRecord({
      slot,
      url: publicUrl,
      alt: { en: altEn, gu: altGu },
    });
    return NextResponse.json(record);
  } catch (err) {
    console.error("Upload failed:", err);
    return NextResponse.json({ error: "Unable to upload image." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const slot = searchParams.get("slot") || "";
  if (!VALID_SLOTS.has(slot as MediaSlot)) {
    return NextResponse.json({ error: "Invalid media slot." }, { status: 400 });
  }
  const removed = await deleteMediaRecord(slot);
  if (!removed) {
    return NextResponse.json({ error: "Media slot already empty." }, { status: 404 });
  }
  if (!isSupabaseConfigured() && removed.url.startsWith("/uploads/")) {
    try {
      const filePath = path.join(process.cwd(), "public", removed.url);
      await fs.unlink(filePath);
    } catch {
      // ignore if already deleted
    }
  }
  return NextResponse.json({ ok: true });
}
