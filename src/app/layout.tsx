import type { Metadata } from "next";
import { Noto_Sans_Gujarati, Plus_Jakarta_Sans } from "next/font/google";
import { ClinicProvider } from "@/components/ClinicProvider";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ClinicJsonLd } from "@/components/JsonLd";
import { getPublicClinicData } from "@/lib/data-store";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const notoSansGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-gujarati",
  display: "swap",
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://varniclinic.com").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VARNI CLINIC (વર્ણી ક્લિનિક) | Dr. Ravi Kalapara — Nana Varachha, Surat",
    template: "%s | VARNI CLINIC — Surat",
  },
  description:
    "VARNI CLINIC (વર્ણી ક્લિનિક), led by Dr. Ravi Kalapara (B.H.M.S., C.C.H., N.C.H., Reg. No. G-36273) at Shyamdham Chowk, Nana Varachha, Surat. Skin, Child, General & Homoeopathic Care in English and Gujarati.",
  keywords: [
    "VARNI CLINIC",
    "વર્ણી ક્લિનિક",
    "Dr. Ravi Kalapara",
    "Homoeopathic clinic Nana Varachha",
    "Skin clinic Nana Varachha Surat",
    "Child doctor Shyamdham Chowk Surat",
    "Home visit doctor Surat",
    "Online homoeopathic consultation Gujarat",
    "B.H.M.S. doctor Nana Varachha",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["gu_IN"],
    siteName: "VARNI CLINIC (વર્ણી ક્લિનિક)",
    title: "VARNI CLINIC — Skin, Child & Homoeopathic Care | Nana Varachha, Surat",
    description:
      "Consultation with Dr. Ravi Kalapara (B.H.M.S., C.C.H., N.C.H., Reg. G-36273) at Shyamdham Chowk, Nana Varachha, Surat. Clinic, Online & Home Visit consultations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialData = await getPublicClinicData();

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${notoSansGujarati.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-white text-[#33485d] antialiased">
        <ClinicJsonLd settings={initialData.settings} />
        <ClinicProvider initialData={initialData}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingActions />
        </ClinicProvider>
      </body>
    </html>
  );
}
