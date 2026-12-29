import { NextResponse } from "next/server";
import { createAppointmentRequest, getPublicClinicData } from "@/lib/data-store";
import { appointmentRequestSchema } from "@/lib/validation";
import { buildAppointmentWhatsappMessage, buildWhatsappUrl } from "@/lib/whatsapp";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = appointmentRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the form fields and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const record = await createAppointmentRequest({
      patientName: parsed.data.patientName,
      age: parsed.data.age,
      mobile: parsed.data.mobile,
      consultationType: parsed.data.consultationType,
      preferredDate: parsed.data.preferredDate,
      preferredTime: parsed.data.preferredTime,
      area: parsed.data.area,
      notes: parsed.data.notes,
      language: parsed.data.language,
    });

    const clinic = await getPublicClinicData();
    const whatsappMessage = buildAppointmentWhatsappMessage({
      referenceCode: record.referenceCode,
      patientName: record.patientName,
      age: record.age,
      mobile: record.mobile,
      consultationType: record.consultationType,
      preferredDate: record.preferredDate,
      preferredTime: record.preferredTime,
      area: record.area,
      notes: record.notes,
      language: record.language,
    });
    const whatsappUrl = buildWhatsappUrl(clinic.settings.whatsappNumber, whatsappMessage);

    return NextResponse.json(
      {
        referenceCode: record.referenceCode,
        status: record.status, // Always "pending" (request, NOT confirmed)
        whatsappMessage,
        whatsappUrl,
        clinicWhatsappConfigured: Boolean(whatsappUrl),
        mode: clinic.mode,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to create appointment request:", err);
    return NextResponse.json(
      { error: "Unable to submit appointment request. Please try again." },
      { status: 500 }
    );
  }
}
