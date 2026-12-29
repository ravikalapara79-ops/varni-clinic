import { NextResponse } from "next/server";
import { getPublicClinicData } from "@/lib/data-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getPublicClinicData();
    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (err) {
    console.error("Failed to fetch public clinic data:", err);
    return NextResponse.json(
      { error: "Unable to load clinic information right now." },
      { status: 500 }
    );
  }
}
