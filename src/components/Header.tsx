"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarCheck, ChevronDown, Globe, Menu, X } from "lucide-react";
import { useClinic } from "@/components/ClinicProvider";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";

export function Header() {
  const { clinic, lang, toggleLang, t, tr } = useClinic();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"about" | "services" | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  const serviceLinks = [
    { href: "/general-healthcare", label: tr("General Healthcare", "સામાન્ય આરોગ્ય") },
    { href: "/skin-hair-care", label: tr("Skin & Hair Care", "ત્વચા અને વાળ સંભાળ") },
    { href: "/child-healthcare", label: tr("Child Healthcare", "બાળ આરોગ્ય") },
    {
      href: "/homoeopathic-consultation",
      label: tr("Homoeopathic Consultation", "હોમિયોપેથિક પરામર્શ"),
    },
    { href: "/home-visit", label: tr("Home Visit", "હોમ વિઝિટ") },
    { href: "/online-consultation", label: tr("Online Consultation", "ઓનલાઈન કન્સલ્ટેશન") },
  ];

  const aboutLinks = [
    { href: "/about-doctor", label: tr("About Doctor", "ડૉક્ટર પરિચય") },
    { href: "/about-clinic", label: tr("About Clinic", "ક્લિનિક પરિચય") },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const announcement = t(clinic.settings.announcement).trim();

  return (
    <header className="sticky top-0 z-40 w-full">
      {announcement && (
        <div className="bg-navy px-4 py-1.5 text-center text-xs font-medium text-white">
          {announcement}
        </div>
      )}
      <div
        className={`w-full border-b transition-all duration-200 ${
          scrolled
            ? "border-[#dce7e2] bg-white/95 shadow-[0_6px_24px_-12px_rgba(13,34,58,0.12)] backdrop-blur-md"
            : "border-[#e7efeb] bg-white/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link href="/" className="flex min-w-0 shrink items-center gap-2.5 sm:gap-3" id="header-brand-link">
            <MediaPlaceholder
              slot="logo"
              compact
              aspectClass="aspect-square"
              className="h-9 w-9 rounded-xl sm:h-10 sm:w-10"
            />
            <div className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-extrabold tracking-tight text-navy sm:text-[17px]">
                {t(clinic.settings.clinicName)}
              </span>
              <span className="block truncate text-[10px] font-medium text-emerald-brand sm:text-[11px]">
                {lang === "en" ? "વર્ણી ક્લિનિક • Surat" : "VARNI CLINIC • સુરત"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Main navigation"
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              href="/"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive("/")
                  ? "bg-emerald-brand-light text-emerald-brand"
                  : "text-navy hover:bg-[#f2f7f5]"
              }`}
            >
              {tr("Home", "હોમ")}
            </Link>

            {/* About Dropdown (state-controlled so it closes cleanly on navigation) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("about")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === "about"}
                onClick={() => setOpenMenu((m) => (m === "about" ? null : "about"))}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive("/about-")
                    ? "bg-emerald-brand-light text-emerald-brand"
                    : "text-navy hover:bg-[#f2f7f5]"
                }`}
              >
                {tr("About", "પરિચય")}
                <ChevronDown
                  className={`h-3.5 w-3.5 opacity-70 transition-transform ${
                    openMenu === "about" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openMenu === "about" && (
                <div className="absolute left-0 top-full w-52 pt-2">
                  <div className="rounded-xl border border-[#dce7e2] bg-white p-1.5 shadow-[0_14px_34px_-12px_rgba(13,34,58,0.16)]">
                    {aboutLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${
                          isActive(item.href)
                            ? "bg-emerald-brand-light text-emerald-brand"
                            : "text-navy hover:bg-[#f2f7f5]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown (state-controlled so it closes cleanly on navigation) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("services")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === "services"}
                onClick={() => setOpenMenu((m) => (m === "services" ? null : "services"))}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  serviceLinks.some((s) => isActive(s.href))
                    ? "bg-emerald-brand-light text-emerald-brand"
                    : "text-navy hover:bg-[#f2f7f5]"
                }`}
              >
                {tr("Services", "સેવાઓ")}
                <ChevronDown
                  className={`h-3.5 w-3.5 opacity-70 transition-transform ${
                    openMenu === "services" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openMenu === "services" && (
                <div className="absolute left-0 top-full w-64 pt-2">
                  <div className="rounded-xl border border-[#dce7e2] bg-white p-1.5 shadow-[0_14px_34px_-12px_rgba(13,34,58,0.16)]">
                    {serviceLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className={`block rounded-lg px-3 py-2 text-sm font-medium transition ${
                          isActive(item.href)
                            ? "bg-emerald-brand-light text-emerald-brand"
                            : "text-navy hover:bg-[#f2f7f5]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/health-blog"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive("/health-blog")
                  ? "bg-emerald-brand-light text-emerald-brand"
                  : "text-navy hover:bg-[#f2f7f5]"
              }`}
            >
              {tr("Health Blog", "આરોગ્ય બ્લોગ")}
            </Link>

            <Link
              href="/contact"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive("/contact")
                  ? "bg-emerald-brand-light text-emerald-brand"
                  : "text-navy hover:bg-[#f2f7f5]"
              }`}
            >
              {tr("Contact", "સંપર્ક")}
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              id="lang-toggle-btn"
              onClick={toggleLang}
              aria-label={
                lang === "en" ? "Switch language to Gujarati" : "Switch language to English"
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c8dad2] bg-white px-2.5 py-2 text-xs font-semibold text-navy transition hover:border-emerald-brand hover:bg-[#f3f8f6] sm:px-3"
            >
              <Globe className="h-3.5 w-3.5 text-emerald-brand" aria-hidden="true" />
              <span>{lang === "en" ? "ગુજરાતી" : "English"}</span>
            </button>

            <Link
              href="/book-appointment"
              id="header-book-btn"
              className="btn-primary hidden px-4 py-2 text-sm sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>{tr("Book Appointment", "એપોઇન્ટમેન્ટ")}</span>
            </Link>

            <button
              type="button"
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#d6e3dd] text-navy lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#e1ebe6] bg-white px-4 pb-6 pt-3 lg:hidden">
            <nav className="mx-auto flex max-w-lg flex-col gap-1" aria-label="Mobile navigation">
              <Link
                href="/"
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-navy hover:bg-[#f2f7f5]"
              >
                {tr("Home", "હોમ")}
              </Link>
              <div className="my-1 border-t border-[#edf3f0] pt-2">
                <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#647b8f]">
                  {tr("About", "પરિચય")}
                </p>
                {aboutLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-navy hover:bg-[#f2f7f5]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="my-1 border-t border-[#edf3f0] pt-2">
                <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#647b8f]">
                  {tr("Healthcare Services", "આરોગ્ય સેવાઓ")}
                </p>
                {serviceLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-navy hover:bg-[#f2f7f5]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="my-1 border-t border-[#edf3f0] pt-2">
                <Link
                  href="/health-blog"
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-navy hover:bg-[#f2f7f5]"
                >
                  {tr("Health Blog", "આરોગ્ય બ્લોગ")}
                </Link>
                <Link
                  href="/contact"
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-navy hover:bg-[#f2f7f5]"
                >
                  {tr("Contact Us", "સંપર્ક કરો")}
                </Link>
                <Link
                  href="/privacy-policy"
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-[#546b7f] hover:bg-[#f2f7f5]"
                >
                  {tr("Privacy Policy", "પ્રાઇવસી પોલિસી")}
                </Link>
              </div>
              <div className="mt-3">
                <Link
                  href="/book-appointment"
                  className="btn-primary w-full justify-center text-sm"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{tr("Book Appointment Request", "એપોઇન્ટમેન્ટ વિનંતી કરો")}</span>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
