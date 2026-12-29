import type { ClinicSettings } from "@/types/clinic";

export function ClinicJsonLd({ settings }: { settings: ClinicSettings }) {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://varniclinic.com").replace(/\/$/, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: `${settings.clinicName.en} (${settings.clinicName.gu})`,
    url: baseUrl,
    medicalSpecialty: ["Dermatology", "Pediatrics", "Homeopathic"],
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Saraswati Vihar Gate No. 1, Yogeshwar Society Road, Shyamdham Chowk, Nana Varachha",
      addressLocality: "Surat",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    ...(settings.phoneDisplay ? { telephone: settings.phoneDisplay } : {}),
    ...(settings.email ? { email: settings.email } : {}),
    physician: {
      "@type": "Physician",
      name: settings.doctorName.en,
      description: `${settings.qualification} — Reg. No. ${settings.registrationNumber}`,
      medicalSpecialty: settings.speciality.en,
    },
    areaServed: {
      "@type": "City",
      name: "Surat",
    },
    availableLanguage: ["English", "Gujarati"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
