import { NextResponse } from "next/server";
import { createLabEnquiry } from "@/lib/data-store";
import { labEnquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = labEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check your enquiry details.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const record = await createLabEnquiry(parsed.data);
    return NextResponse.json(
      { referenceCode: record.referenceCode, status: record.status },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to submit lab enquiry:", err);
    return NextResponse.json(
      { error: "Unable to submit lab enquiry right now." },
      { status: 500 }
    );
  }
}
