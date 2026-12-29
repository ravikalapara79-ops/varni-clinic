"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, FlaskConical } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";

function getTodayIso() {
  const d = new Date();
  const offset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offset).toISOString().slice(0, 10);
}

export function LabEnquiryForm() {
  const { tr } = useClinic();
  const [patientName, setPatientName] = useState("");
  const [mobile, setMobile] = useState("");
  const [requestedTests, setRequestedTests] = useState("");
  const [homeCollection, setHomeCollection] = useState(true);
  const [preferredDate, setPreferredDate] = useState(getTodayIso());
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [refCode, setRefCode] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/lab-enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          mobile,
          requestedTests,
          homeCollection,
          preferredDate,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || tr("Please check all required fields.", "કૃપા કરીને જરૂરી વિગતો તપાસો."));
        return;
      }
      setRefCode(data.referenceCode);
    } catch {
      setError(tr("Unable to submit enquiry. Please try again.", "પૂછપરછ મોકલી શકાઈ નથી."));
    } finally {
      setSubmitting(false);
    }
  }

  if (refCode) {
    return (
      <div className="rounded-2xl border border-[#bcd8cb] bg-[#f4faf7] p-6">
        <div className="flex items-center gap-2 text-emerald-brand">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <span className="text-sm font-bold">
            {tr("Lab Test Enquiry Received", "લેબ ટેસ્ટ પૂછપરછ પ્રાપ્ત થઈ")}
          </span>
        </div>
        <p className="mt-2 text-sm text-[#3d546a]">
          {tr("Reference ID:", "રેફરન્સ નં.:")} <strong>{refCode}</strong>.{" "}
          {tr(
            "Our clinic team will contact you to confirm test availability, partner lab details, and collection charges.",
            "અમારી ક્લિનિક ટીમ ટેસ્ટની ઉપલબ્ધતા અને ચાર્જ અંગે તમારો સંપર્ક કરશે."
          )}
        </p>
        <button
          type="button"
          onClick={() => {
            setRefCode("");
            setPatientName("");
            setMobile("");
            setRequestedTests("");
            setNotes("");
          }}
          className="mt-4 text-sm font-semibold text-emerald-brand hover:underline"
        >
          {tr("Submit another lab enquiry", "બીજી લેબ પૂછપરછ કરો")}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      id="lab-enquiry-form"
      className="rounded-2xl border border-[#dce7e2] bg-white p-6 shadow-[0_12px_32px_-16px_rgba(13,34,58,0.1)] sm:p-7"
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-brand-light text-emerald-brand">
          <FlaskConical className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-navy">
            {tr("Laboratory Test Booking Enquiry", "લેબોરેટરી ટેસ્ટ બુકિંગ પૂછપરછ")}
          </h3>
          <p className="text-xs text-[#5a6f82]">
            {tr(
              "Enquire about CBC, Thyroid, Diabetes, Lipid Profile & home sample collection.",
              "CBC, થાઇરોઇડ, ડાયાબિટીસ, લિપિડ પ્રોફાઇલ અને ઘરેથી સેમ્પલ કલેક્શન અંગે પૂછપરછ કરો."
            )}
          </p>
        </div>
      </div>

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="lab-name" className="mb-1 block text-xs font-semibold text-navy">
            {tr("Patient Name", "દર્દીનું નામ")} *
          </label>
          <input
            id="lab-name"
            type="text"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="field-input"
            placeholder={tr("Full name", "પૂરું નામ")}
          />
        </div>
        <div>
          <label htmlFor="lab-mobile" className="mb-1 block text-xs font-semibold text-navy">
            {tr("Mobile Number", "મોબાઇલ નંબર")} *
          </label>
          <input
            id="lab-mobile"
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="field-input"
            placeholder={tr("10-digit mobile", "10 અંકનો મોબાઇલ")}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="lab-tests" className="mb-1 block text-xs font-semibold text-navy">
            {tr("Requested Tests / Package", "કયા ટેસ્ટ કરાવવા છે?")} *
          </label>
          <input
            id="lab-tests"
            type="text"
            required
            value={requestedTests}
            onChange={(e) => setRequestedTests(e.target.value)}
            className="field-input"
            placeholder={tr("e.g. CBC, HbA1c, Vitamin D, Thyroid", "દા.ત. CBC, HbA1c, વિટામિન D, થાઇરોઇડ")}
          />
        </div>
        <div>
          <label htmlFor="lab-date" className="mb-1 block text-xs font-semibold text-navy">
            {tr("Preferred Date", "પસંદગીની તારીખ")} *
          </label>
          <input
            id="lab-date"
            type="date"
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="field-input"
          />
        </div>
        <div className="flex items-end pb-1.5">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-navy">
            <input
              type="checkbox"
              checked={homeCollection}
              onChange={(e) => setHomeCollection(e.target.checked)}
              className="h-4 w-4 rounded border-[#b9ccc4] accent-emerald-brand"
            />
            {tr("Request home sample collection", "ઘરેથી સેમ્પલ કલેક્શન વિનંતી")}
          </label>
        </div>
      </div>

      <button
        type="submit"
        id="submit-lab-enquiry-btn"
        disabled={submitting}
        className="btn-navy mt-5 w-full justify-center py-2.5 text-sm disabled:opacity-60"
      >
        {submitting
          ? tr("Sending Enquiry...", "મોકલાઈ રહ્યું છે...")
          : tr("Send Lab Test Enquiry", "લેબ ટેસ્ટ પૂછપરછ મોકલો")}
      </button>
    </form>
  );
}
