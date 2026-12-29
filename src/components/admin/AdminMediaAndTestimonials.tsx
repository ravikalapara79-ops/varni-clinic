"use client";

import { useState } from "react";
import { Check, ImagePlus, Plus, Trash2, Upload } from "lucide-react";
import type { ClinicMedia, MediaSlot, PatientTestimonial } from "@/types/clinic";

const MEDIA_SLOTS: Array<{ slot: MediaSlot; title: string; desc: string }> = [
  {
    slot: "logo",
    title: "Clinic Logo",
    desc: "Displayed in the top navigation bar (square PNG/WebP recommended).",
  },
  {
    slot: "doctor_portrait",
    title: "Doctor Portrait (Dr. Ravi Kalapara)",
    desc: "Original photo shown on Home & About Doctor pages.",
  },
  {
    slot: "clinic_exterior",
    title: "Clinic Exterior Photo",
    desc: "Original exterior entrance photo for gallery & About Clinic.",
  },
  {
    slot: "clinic_reception",
    title: "Reception & Waiting Area",
    desc: "Original reception photo for clinic gallery.",
  },
  {
    slot: "clinic_consultation",
    title: "Consultation Room",
    desc: "Original consultation room photo for clinic gallery.",
  },
];

export function AdminMediaTab({
  media,
  onChanged,
  onToast,
}: {
  media: ClinicMedia[];
  onChanged: () => Promise<void>;
  onToast: (msg: string, isError?: boolean) => void;
}) {
  const [uploadingSlot, setUploadingSlot] = useState<MediaSlot | null>(null);

  async function handleFileUpload(slot: MediaSlot, file: File | undefined) {
    if (!file) return;
    setUploadingSlot(slot);
    try {
      const fd = new FormData();
      fd.append("slot", slot);
      fd.append("file", file);
      fd.append("altEn", `VARNI CLINIC — ${slot.replace(/_/g, " ")}`);
      fd.append("altGu", `વર્ણી ક્લિનિક — ${slot.replace(/_/g, " ")}`);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        onToast(data.error || "Upload failed.", true);
        return;
      }
      onToast("Photo uploaded and live on the website.");
      await onChanged();
    } catch {
      onToast("Upload failed. Please try again.", true);
    } finally {
      setUploadingSlot(null);
    }
  }

  async function handleRemove(slot: MediaSlot) {
    const res = await fetch(`/api/admin/upload?slot=${slot}`, { method: "DELETE" });
    if (!res.ok) {
      onToast("Unable to remove image.", true);
      return;
    }
    onToast("Photo removed; placeholder restored.");
    await onChanged();
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-navy">Clinic Photos & Logo</h2>
        <p className="mt-1 text-sm text-[#546b80]">
          Upload your original logo, doctor portrait, and clinic photographs (JPG, PNG, WebP up to 5 MB).
          Empty slots display clean branded placeholders.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {MEDIA_SLOTS.map(({ slot, title, desc }) => {
          const current = media.find((m) => m.slot === slot);
          const isUploading = uploadingSlot === slot;
          return (
            <div key={slot} className="rounded-2xl border border-[#dce7e2] bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-navy">{title}</h3>
                  <p className="mt-0.5 text-xs text-[#5a6f82]">{desc}</p>
                </div>
                {current && (
                  <button
                    type="button"
                    onClick={() => handleRemove(slot)}
                    className="rounded-lg p-1.5 text-red-700 hover:bg-red-50"
                    title="Remove photo"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#bdd2c9] bg-[#f4f9f7]">
                  {current ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={current.url}
                      alt={current.alt.en}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ImagePlus className="h-7 w-7 text-[#86a49a]" />
                  )}
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#c2d4cc] bg-white px-4 py-2.5 text-xs font-semibold text-navy transition hover:border-emerald-brand hover:bg-[#f4faf7]">
                  <Upload className="h-4 w-4 text-emerald-brand" />
                  {isUploading ? "Uploading..." : current ? "Replace Photo" : "Upload Photo"}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={isUploading}
                    className="sr-only"
                    onChange={(e) => handleFileUpload(slot, e.target.files?.[0])}
                  />
                </label>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AdminTestimonialsTab({
  testimonials,
  onChanged,
  onToast,
}: {
  testimonials: PatientTestimonial[];
  onChanged: () => Promise<void>;
  onToast: (msg: string, isError?: boolean) => void;
}) {
  const [patientName, setPatientName] = useState("");
  const [locality, setLocality] = useState("Nana Varachha, Surat");
  const [areaEn, setAreaEn] = useState("General Healthcare");
  const [areaGu, setAreaGu] = useState("સામાન્ય આરોગ્ય");
  const [quoteEn, setQuoteEn] = useState("");
  const [quoteGu, setQuoteGu] = useState("");
  const [approved, setApproved] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          locality,
          consultationArea: { en: areaEn, gu: areaGu },
          quote: { en: quoteEn, gu: quoteGu || quoteEn },
          approved,
        }),
      });
      if (!res.ok) {
        const d = await res.json();
        onToast(d.error || "Unable to save testimonial.", true);
        return;
      }
      setPatientName("");
      setQuoteEn("");
      setQuoteGu("");
      setApproved(false);
      onToast("Testimonial saved.");
      await onChanged();
    } finally {
      setSaving(false);
    }
  }

  async function toggleApproval(item: PatientTestimonial) {
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...item, approved: !item.approved }),
    });
    if (res.ok) {
      onToast(item.approved ? "Hidden from public site." : "Approved and published.");
      await onChanged();
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/testimonials?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      onToast("Testimonial removed.");
      await onChanged();
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-navy">Approved Patient Testimonials</h2>
        <p className="mt-1 text-sm text-[#546b80]">
          Only add genuine feedback collected with explicit patient consent. Only items marked{" "}
          <strong>Approved</strong> appear on the public website.
        </p>
      </div>

      <form onSubmit={handleAdd} className="rounded-2xl border border-[#dce7e2] bg-white p-5 space-y-4">
        <h3 className="text-sm font-bold text-navy">Add Consented Testimonial</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            required
            placeholder="Patient name (or initials with consent)"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="field-input text-sm"
          />
          <input
            required
            placeholder="Locality (e.g. Nana Varachha, Surat)"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            className="field-input text-sm"
          />
          <input
            required
            placeholder="Consultation Area (EN)"
            value={areaEn}
            onChange={(e) => setAreaEn(e.target.value)}
            className="field-input text-sm"
          />
          <input
            required
            placeholder="Consultation Area (GU)"
            value={areaGu}
            onChange={(e) => setAreaGu(e.target.value)}
            className="field-input text-sm"
          />
          <textarea
            required
            rows={2}
            placeholder="Verified patient feedback in English"
            value={quoteEn}
            onChange={(e) => setQuoteEn(e.target.value)}
            className="field-input text-sm sm:col-span-2"
          />
          <textarea
            rows={2}
            placeholder="Optional Gujarati translation"
            value={quoteGu}
            onChange={(e) => setQuoteGu(e.target.value)}
            className="field-input text-sm sm:col-span-2"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
            <input
              type="checkbox"
              checked={approved}
              onChange={(e) => setApproved(e.target.checked)}
              className="h-4 w-4 accent-emerald-brand"
            />
            Patient consent obtained & approved to publish publicly
          </label>
          <button type="submit" disabled={saving} className="btn-primary px-4 py-2 text-xs">
            <Plus className="h-4 w-4" />
            Save Testimonial
          </button>
        </div>
      </form>

      {testimonials.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#c2d4cc] bg-[#f7fbf9] p-8 text-center text-sm text-[#5a6f82]">
          No testimonials added yet. Zero fake reviews are shown on the website.
        </div>
      ) : (
        <div className="space-y-3">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#dce7e2] bg-white p-5 sm:flex-row sm:items-start"
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-navy">{item.patientName}</p>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      item.approved
                        ? "bg-emerald-brand-light text-emerald-brand"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    {item.approved ? "Published" : "Hidden / Pending"}
                  </span>
                </div>
                <p className="text-xs text-[#5a6f82]">
                  {item.consultationArea.en} • {item.locality}
                </p>
                <p className="mt-2 text-sm text-[#395167]">&ldquo;{item.quote.en}&rdquo;</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleApproval(item)}
                  className="btn-secondary px-3 py-1.5 text-xs"
                >
                  <Check className="h-3.5 w-3.5" />
                  {item.approved ? "Unpublish" : "Approve"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="rounded-lg border border-red-200 p-2 text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
