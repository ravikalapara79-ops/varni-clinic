"use client";

import Link from "next/link";
import { AlertTriangle, Clock, Lock, MapPin, Phone, Stethoscope } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import { buildTelUrl } from "@/lib/whatsapp";

export function Footer() {
  const { clinic, t, tr } = useClinic();
  const telUrl = buildTelUrl(clinic.settings.phoneDisplay);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-slate-200">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-brand text-white">
                <Stethoscope className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-lg font-bold tracking-tight text-white">
                  {t(clinic.settings.clinicName)}
                </p>
                <p className="text-xs text-emerald-300">વર્ણી ક્લિનિક</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              {t(clinic.settings.doctorName)} • {clinic.settings.qualification}
              <br />
              {tr("Reg. No.:", "રજી. નં.:")} {clinic.settings.registrationNumber}
              <br />
              {t(clinic.settings.speciality)}
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-200">
              <Clock className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
              <span>{tr("Gujarati & English Consultations", "ગુજરાતી અને અંગ્રેજી પરામર્શ")}</span>
            </div>
          </div>

          {/* Care Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {tr("Care Services", "આરોગ્ય સેવાઓ")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/general-healthcare" className="transition hover:text-emerald-300">
                  {tr("General Healthcare", "સામાન્ય આરોગ્ય")}
                </Link>
              </li>
              <li>
                <Link href="/skin-hair-care" className="transition hover:text-emerald-300">
                  {tr("Skin & Hair Care", "ત્વચા અને વાળ સંભાળ")}
                </Link>
              </li>
              <li>
                <Link href="/child-healthcare" className="transition hover:text-emerald-300">
                  {tr("Child Healthcare", "બાળ આરોગ્ય")}
                </Link>
              </li>
              <li>
                <Link
                  href="/homoeopathic-consultation"
                  className="transition hover:text-emerald-300"
                >
                  {tr("Homoeopathic Consultation", "હોમિયોપેથિક પરામર્શ")}
                </Link>
              </li>
              <li>
                <Link href="/home-visit" className="transition hover:text-emerald-300">
                  {tr("Doctor-at-Home Visit", "હોમ વિઝિટ")}
                </Link>
              </li>
              <li>
                <Link href="/online-consultation" className="transition hover:text-emerald-300">
                  {tr("Online Consultation", "ઓનલાઈન કન્સલ્ટેશન")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {tr("Clinic Links", "ક્લિનિક લિંક્સ")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/about-doctor" className="transition hover:text-emerald-300">
                  {tr("About Dr. Ravi Kalapara", "ડૉ. રવિ કલાપરા પરિચય")}
                </Link>
              </li>
              <li>
                <Link href="/about-clinic" className="transition hover:text-emerald-300">
                  {tr("About Clinic", "ક્લિનિક પરિચય")}
                </Link>
              </li>
              <li>
                <Link href="/book-appointment" className="transition hover:text-emerald-300">
                  {tr("Book Appointment Request", "એપોઇન્ટમેન્ટ વિનંતી")}
                </Link>
              </li>
              <li>
                <Link href="/health-blog" className="transition hover:text-emerald-300">
                  {tr("Health Blog", "આરોગ્ય બ્લોગ")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-emerald-300">
                  {tr("Contact & Map", "સંપર્ક અને નકશો")}
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition hover:text-emerald-300">
                  {tr("Privacy Policy", "પ્રાઇવસી પોલિસી")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {tr("Visit Us", "ક્લિનિકનું સરનામું")}
            </h3>
            <div className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
              <p>{t(clinic.settings.address)}</p>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
              {telUrl ? (
                <a href={telUrl} className="font-medium text-white hover:text-emerald-300">
                  {clinic.settings.phoneDisplay}
                </a>
              ) : (
                <span className="text-slate-400">
                  {tr("Contact Number: [Add in Admin]", "સંપર્ક નંબર: [એડમિનમાં ઉમેરો]")}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">
              {tr("Clinic Consultation:", "ક્લિનિક ફી:")}{" "}
              <span className="font-semibold text-white">
                ₹{clinic.fees.find((f) => f.id === "clinic")?.amount ?? 50}
              </span>{" "}
              • {tr("Online:", "ઓનલાઈન:")}{" "}
              <span className="font-semibold text-white">
                ₹{clinic.fees.find((f) => f.id === "online")?.amount ?? 100}
              </span>
            </p>
          </div>
        </div>

        {/* Emergency Disclaimer strip inside footer */}
        <div className="mt-10 flex items-start gap-3 rounded-xl border border-amber-400/25 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-100">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <p>{t(clinic.settings.emergencyNotice)}</p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {year} {t(clinic.settings.clinicName)}.{" "}
            {tr("All rights reserved. Nana Varachha, Surat.", "સર્વ હક સુરક્ષિત. નાના વરાછા, સુરત.")}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              {tr("Privacy & Data Notice", "પ્રાઇવસી અને ડેટા સૂચના")}
            </Link>
            <Link href="/admin" className="inline-flex items-center gap-1.5 hover:text-white">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              {tr("Admin Login", "એડમિન લૉગિન")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
