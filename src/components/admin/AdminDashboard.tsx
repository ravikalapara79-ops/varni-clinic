"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CalendarClock,
  Check,
  CheckCircle2,
  ExternalLink,
  FileText,
  FlaskConical,
  Image as ImageIcon,
  IndianRupee,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageCircle,
  MessageSquareQuote,
  RefreshCw,
  Save,
  Settings,
  Stethoscope,
  Trash2,
  X,
} from "lucide-react";
import { AdminArticlesTab, AdminServicesTab } from "@/components/admin/AdminContentTabs";
import { AdminMediaTab, AdminTestimonialsTab } from "@/components/admin/AdminMediaAndTestimonials";
import { useClinic } from "@/components/ClinicProvider";
import { buildWhatsappUrl, formatConsultationLabel } from "@/lib/whatsapp";
import type {
  AppointmentStatus,
  ClinicSettings,
  ClinicStoreData,
  ConsultationFee,
} from "@/types/clinic";

type TabKey =
  | "overview"
  | "appointments"
  | "lab"
  | "settings"
  | "fees"
  | "services"
  | "articles"
  | "media"
  | "testimonials";

interface AdminPayload extends ClinicStoreData {
  mode: "demo" | "supabase";
}

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  pending: "bg-amber-100 text-amber-900",
  confirmed: "bg-emerald-brand-light text-emerald-brand",
  cancelled: "bg-red-100 text-red-800",
  completed: "bg-slate-200 text-slate-800",
};

export function AdminDashboard({
  initialAuthenticated,
  appMode,
  userEmail,
}: {
  initialAuthenticated: boolean;
  appMode: "demo" | "supabase";
  userEmail?: string;
}) {
  const { refreshClinic } = useClinic();
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [email, setEmail] = useState(userEmail || "");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<TabKey>("overview");
  const [data, setData] = useState<AdminPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | AppointmentStatus>("all");

  // Editable form states
  const [settingsDraft, setSettingsDraft] = useState<ClinicSettings | null>(null);
  const [feesDraft, setFeesDraft] = useState<ConsultationFee[]>([]);
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingFees, setSavingFees] = useState(false);

  const showToast = useCallback((msg: string, isError = false) => {
    setToast({ msg, isError });
    setTimeout(() => setToast(null), 3200);
  }, []);

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/data", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) throw new Error("Failed");
      const payload = (await res.json()) as AdminPayload;
      setData(payload);
      setSettingsDraft(payload.settings);
      setFeesDraft(payload.fees);
    } catch {
      showToast("Unable to load dashboard data.", true);
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const handleDataChanged = useCallback(async () => {
    await Promise.all([loadAdminData(), refreshClinic()]);
  }, [loadAdminData, refreshClinic]);

  useEffect(() => {
    if (authenticated) {
      loadAdminData();
    }
  }, [authenticated, loadAdminData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setLoginError(json.error || "Sign in failed.");
        return;
      }
      setPassword("");
      setAuthenticated(true);
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setData(null);
  }

  async function updateApptStatus(id: string, status: AppointmentStatus) {
    const res = await fetch(`/api/admin/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      showToast(`Appointment marked ${status}.`);
      await loadAdminData();
    } else {
      showToast("Failed to update appointment.", true);
    }
  }

  async function deleteAppt(id: string) {
    const res = await fetch(`/api/admin/appointments/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Appointment request removed.");
      await loadAdminData();
    }
  }

  async function updateLabStatus(id: string, status: "pending" | "contacted" | "completed" | "cancelled") {
    const res = await fetch(`/api/admin/lab-enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      showToast("Lab enquiry updated.");
      await loadAdminData();
    }
  }

  async function deleteLab(id: string) {
    const res = await fetch(`/api/admin/lab-enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Lab enquiry deleted.");
      await loadAdminData();
    }
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settingsDraft) return;
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneDisplay: settingsDraft.phoneDisplay,
          whatsappNumber: settingsDraft.whatsappNumber,
          email: settingsDraft.email,
          address: settingsDraft.address,
          landmark: settingsDraft.landmark,
          cityState: settingsDraft.cityState,
          googleMapsUrl: settingsDraft.googleMapsUrl,
          googleMapsEmbedUrl: settingsDraft.googleMapsEmbedUrl,
          homeVisitNote: settingsDraft.homeVisitNote,
          emergencyNotice: settingsDraft.emergencyNotice,
          hoursNote: settingsDraft.hoursNote,
          announcement: settingsDraft.announcement,
          weightManagementComingSoon: settingsDraft.weightManagementComingSoon,
          openingHours: settingsDraft.openingHours,
        }),
      });
      if (!res.ok) {
        const d = await res.json();
        showToast(d.error || "Please check settings fields.", true);
        return;
      }
      showToast("Clinic settings & timings saved live.");
      await handleDataChanged();
    } finally {
      setSavingSettings(false);
    }
  }

  async function saveFees(e: React.FormEvent) {
    e.preventDefault();
    setSavingFees(true);
    try {
      const res = await fetch("/api/admin/fees", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feesDraft),
      });
      if (!res.ok) {
        showToast("Unable to save consultation fees.", true);
        return;
      }
      showToast("Consultation fees updated live.");
      await handleDataChanged();
    } finally {
      setSavingFees(false);
    }
  }

  // Login Screen
  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 sm:py-24">
        <div className="rounded-3xl border border-[#dce7e2] bg-white p-8 shadow-[0_20px_50px_-24px_rgba(13,34,58,0.16)]">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-navy">VARNI CLINIC Admin</h1>
            <p className="mt-1 text-sm text-[#546b80]">
              Protected clinic management dashboard. Patient data is strictly private.
            </p>
          </div>

          {appMode === "demo" && (
            <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950">
              <p className="font-bold">Demo Mode Active (Supabase not connected yet)</p>
              <p className="mt-1">
                Password is configured via <code className="rounded bg-amber-100 px-1">ADMIN_DEMO_PASSWORD</code>{" "}
                (default local password: <code className="rounded bg-amber-100 px-1 font-bold">varni-demo-2026</code>).
                Connect Supabase Auth before going live.
              </p>
            </div>
          )}

          {loginError && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {appMode === "supabase" && (
              <div>
                <label htmlFor="admin-email" className="mb-1 block text-xs font-semibold text-navy">
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="field-input"
                  placeholder="dr.ravi@example.com"
                />
              </div>
            )}
            <div>
              <label htmlFor="admin-password" className="mb-1 block text-xs font-semibold text-navy">
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field-input"
                placeholder="Enter password"
              />
            </div>
            <button
              type="submit"
              id="admin-login-btn"
              disabled={loggingIn}
              className="btn-navy w-full justify-center py-3 text-sm"
            >
              {loggingIn ? "Signing In..." : "Sign In to Admin Dashboard"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#647b8f]">
            <Link href="/" className="hover:text-emerald-brand hover:underline">
              ← Return to Public Website
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const navItems: Array<{ key: TabKey; label: string; icon: typeof LayoutDashboard; badge?: number }> = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    {
      key: "appointments",
      label: "Appointments",
      icon: CalendarClock,
      badge: data?.appointments.filter((a) => a.status === "pending").length || 0,
    },
    {
      key: "lab",
      label: "Lab Enquiries",
      icon: FlaskConical,
      badge: data?.labEnquiries.filter((e) => e.status === "pending").length || 0,
    },
    { key: "settings", label: "Settings & Timings", icon: Settings },
    { key: "fees", label: "Consultation Fees", icon: IndianRupee },
    { key: "services", label: "Services", icon: Stethoscope },
    { key: "articles", label: "Health Blog", icon: FileText },
    { key: "media", label: "Photos & Logo", icon: ImageIcon },
    { key: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  ];

  const filteredAppointments =
    data?.appointments.filter((a) => statusFilter === "all" || a.status === statusFilter) || [];

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-[#f4f8f6] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#dce7e2] bg-white p-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-extrabold text-navy">VARNI CLINIC Admin</h1>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  data?.mode === "supabase"
                    ? "bg-emerald-brand-light text-emerald-brand"
                    : "bg-amber-100 text-amber-900"
                }`}
              >
                {data?.mode === "supabase" ? "Supabase Live" : "Demo Mode (Local Store)"}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#5a6f82]">
              Protected console for appointments, timings, fees, photos, and health articles.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={loadAdminData}
              className="btn-secondary px-3 py-2 text-xs"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link href="/" className="btn-secondary px-3 py-2 text-xs">
              <ExternalLink className="h-3.5 w-3.5" />
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800 hover:bg-red-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {data?.mode === "demo" && (
          <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>
              <strong>Demo Mode:</strong> Changes save locally to <code>.data/clinic-store.json</code> and
              uploaded photos save to <code>public/uploads/</code>. For production deployment on Vercel,
              connect Supabase credentials using <code>supabase/schema.sql</code>.
            </p>
          </div>
        )}

        {toast && (
          <div
            role="status"
            className={`fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-xl ${
              toast.isError ? "bg-red-700" : "bg-navy"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-300" />
            {toast.msg}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <nav className="flex gap-1.5 overflow-x-auto rounded-2xl border border-[#dce7e2] bg-white p-2 lg:flex-col">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = tab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setTab(item.key)}
                    className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "bg-emerald-brand text-white"
                        : "text-navy hover:bg-[#f2f7f5]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="whitespace-nowrap">{item.label}</span>
                    </span>
                    {item.badge ? (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          active ? "bg-white text-emerald-brand" : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Content Panel */}
          <section className="lg:col-span-9">
            {!data ? (
              <div className="h-64 animate-pulse rounded-2xl border border-[#dce7e2] bg-white" />
            ) : tab === "overview" ? (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl border border-[#dce7e2] bg-white p-5">
                    <p className="text-xs font-semibold text-[#5a6f82]">Pending Requests</p>
                    <p className="mt-2 text-3xl font-extrabold text-amber-700">
                      {data.appointments.filter((a) => a.status === "pending").length}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#dce7e2] bg-white p-5">
                    <p className="text-xs font-semibold text-[#5a6f82]">Confirmed Slots</p>
                    <p className="mt-2 text-3xl font-extrabold text-emerald-brand">
                      {data.appointments.filter((a) => a.status === "confirmed").length}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#dce7e2] bg-white p-5">
                    <p className="text-xs font-semibold text-[#5a6f82]">Lab Enquiries</p>
                    <p className="mt-2 text-3xl font-extrabold text-navy">
                      {data.labEnquiries.length}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#dce7e2] bg-white p-5">
                    <p className="text-xs font-semibold text-[#5a6f82]">Published Articles</p>
                    <p className="mt-2 text-3xl font-extrabold text-navy">
                      {data.articles.filter((a) => a.published).length}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#dce7e2] bg-white p-6">
                  <h2 className="text-base font-bold text-navy">Quick Setup Checklist</h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#4a6277]">
                    <li>
                      • Contact & WhatsApp Number:{" "}
                      <strong className={data.settings.phoneDisplay ? "text-emerald-brand" : "text-amber-800"}>
                        {data.settings.phoneDisplay || "Not set yet — update in Settings & Timings"}
                      </strong>
                    </li>
                    <li>
                      • Clinic Photos & Logo:{" "}
                      <strong>{data.media.length} / 5 uploaded</strong>
                    </li>
                    <li>
                      • Approved Patient Testimonials:{" "}
                      <strong>{data.testimonials.filter((t) => t.approved).length} published</strong>
                    </li>
                    <li>
                      • Weight Management Section:{" "}
                      <strong>{data.settings.weightManagementComingSoon ? "Marked Coming Soon" : "Hidden"}</strong>
                    </li>
                  </ul>
                </div>
              </div>
            ) : tab === "appointments" ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-navy">Appointment Requests</h2>
                    <p className="text-xs text-[#546b80]">
                      Confirm or cancel incoming requests. Requests are never auto-confirmed publicly.
                    </p>
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as "all" | AppointmentStatus)}
                    className="field-input w-auto text-xs font-semibold"
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending Requests</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                {filteredAppointments.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#c2d4cc] bg-white p-10 text-center text-sm text-[#5a6f82]">
                    No appointment requests in this view yet. Real requests submitted on{" "}
                    <Link href="/book-appointment" className="font-semibold text-emerald-brand underline">
                      /book-appointment
                    </Link>{" "}
                    will appear here privately.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredAppointments.map((appt) => {
                      const confirmWa = buildWhatsappUrl(
                        appt.mobile,
                        `Hello ${appt.patientName}, your ${formatConsultationLabel(appt.consultationType, "en")} request (${appt.referenceCode}) at VARNI CLINIC on ${appt.preferredDate} (${appt.preferredTime}) is CONFIRMED.`
                      );
                      return (
                        <div key={appt.id} className="rounded-2xl border border-[#dce7e2] bg-white p-5">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-base font-bold text-navy">{appt.patientName}</span>
                                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${STATUS_STYLES[appt.status]}`}>
                                  {appt.status}
                                </span>
                                <span className="rounded-full bg-[#f1f6f4] px-2.5 py-0.5 text-[11px] font-semibold text-[#486075]">
                                  {appt.referenceCode}
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-[#4f667b]">
                                Age: <strong>{appt.age}</strong> • Mobile: <strong>{appt.mobile}</strong> •{" "}
                                {formatConsultationLabel(appt.consultationType, "en")}
                              </p>
                              <p className="mt-1 text-xs font-semibold text-navy">
                                Preferred: {appt.preferredDate} | {appt.preferredTime}
                                {appt.area ? ` | Area: ${appt.area}` : ""}
                              </p>
                              {appt.notes && (
                                <p className="mt-2 rounded-lg bg-[#f6faf8] p-2.5 text-xs text-[#3f576d]">
                                  Note: {appt.notes}
                                </p>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              {appt.status !== "confirmed" && (
                                <button
                                  type="button"
                                  onClick={() => updateApptStatus(appt.id, "confirmed")}
                                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-brand-hover"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                  Confirm
                                </button>
                              )}
                              {appt.status === "confirmed" && (
                                <button
                                  type="button"
                                  onClick={() => updateApptStatus(appt.id, "completed")}
                                  className="btn-navy px-3 py-1.5 text-xs"
                                >
                                  Complete
                                </button>
                              )}
                              {appt.status !== "cancelled" && (
                                <button
                                  type="button"
                                  onClick={() => updateApptStatus(appt.id, "cancelled")}
                                  className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                                >
                                  <X className="h-3.5 w-3.5" />
                                  Cancel
                                </button>
                              )}
                              {confirmWa && (
                                <a
                                  href={confirmWa}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-lg bg-[#1f9d55] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#198749]"
                                >
                                  <MessageCircle className="h-3.5 w-3.5" />
                                  WhatsApp
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => deleteAppt(appt.id)}
                                className="rounded-lg border border-red-200 p-1.5 text-red-700 hover:bg-red-50"
                                title="Delete"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : tab === "lab" ? (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-navy">Laboratory Test Enquiries</h2>
                {data.labEnquiries.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#c2d4cc] bg-white p-10 text-center text-sm text-[#5a6f82]">
                    No laboratory test enquiries yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {data.labEnquiries.map((enq) => (
                      <div key={enq.id} className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[#dce7e2] bg-white p-5">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-navy">{enq.patientName}</span>
                            <span className="rounded-full bg-[#f1f6f4] px-2.5 py-0.5 text-[11px] font-semibold">
                              {enq.referenceCode}
                            </span>
                            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-amber-900">
                              {enq.status}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#4f667b]">
                            Mobile: <strong>{enq.mobile}</strong> • Date: {enq.preferredDate} •{" "}
                            {enq.homeCollection ? "Home Collection Requested" : "Lab Visit"}
                          </p>
                          <p className="mt-1 text-sm font-medium text-navy">Tests: {enq.requestedTests}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            value={enq.status}
                            onChange={(e) =>
                              updateLabStatus(
                                enq.id,
                                e.target.value as "pending" | "contacted" | "completed" | "cancelled"
                              )
                            }
                            className="field-input w-auto py-1.5 text-xs"
                          >
                            <option value="pending">Pending</option>
                            <option value="contacted">Contacted</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => deleteLab(enq.id)}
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
            ) : tab === "settings" && settingsDraft ? (
              <form onSubmit={saveSettings} className="space-y-6">
                <div className="rounded-2xl border border-[#dce7e2] bg-white p-6 space-y-4">
                  <h2 className="text-lg font-bold text-navy">Contact Details & Notices</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Clinic Phone Number (Click-to-Call)
                      </label>
                      <input
                        value={settingsDraft.phoneDisplay}
                        onChange={(e) =>
                          setSettingsDraft({ ...settingsDraft, phoneDisplay: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="field-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        WhatsApp Number (digits with 91)
                      </label>
                      <input
                        value={settingsDraft.whatsappNumber}
                        onChange={(e) =>
                          setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })
                        }
                        placeholder="919876543210"
                        className="field-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">Email (optional)</label>
                      <input
                        value={settingsDraft.email}
                        onChange={(e) => setSettingsDraft({ ...settingsDraft, email: e.target.value })}
                        placeholder="contact@varniclinic.com"
                        className="field-input text-sm"
                      />
                    </div>
                    <div className="flex items-end pb-2">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
                        <input
                          type="checkbox"
                          checked={settingsDraft.weightManagementComingSoon}
                          onChange={(e) =>
                            setSettingsDraft({
                              ...settingsDraft,
                              weightManagementComingSoon: e.target.checked,
                            })
                          }
                          className="h-4 w-4 accent-emerald-brand"
                        />
                        Show Weight Management &ldquo;Coming Soon&rdquo; section
                      </label>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Address (English)
                      </label>
                      <input
                        value={settingsDraft.address.en}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            address: { ...settingsDraft.address, en: e.target.value },
                          })
                        }
                        className="field-input text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Address (Gujarati)
                      </label>
                      <input
                        value={settingsDraft.address.gu}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            address: { ...settingsDraft.address, gu: e.target.value },
                          })
                        }
                        className="field-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Top Announcement Banner (EN, optional)
                      </label>
                      <input
                        value={settingsDraft.announcement.en}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            announcement: { ...settingsDraft.announcement, en: e.target.value },
                          })
                        }
                        placeholder="e.g. Clinic closed on festival holiday"
                        className="field-input text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy">
                        Top Announcement Banner (GU, optional)
                      </label>
                      <input
                        value={settingsDraft.announcement.gu}
                        onChange={(e) =>
                          setSettingsDraft({
                            ...settingsDraft,
                            announcement: { ...settingsDraft.announcement, gu: e.target.value },
                          })
                        }
                        className="field-input text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#dce7e2] bg-white p-6 space-y-4">
                  <h2 className="text-lg font-bold text-navy">Clinic Opening Hours</h2>
                  <div className="space-y-3">
                    {settingsDraft.openingHours.map((day, idx) => (
                      <div
                        key={day.dayKey}
                        className="grid items-center gap-2 rounded-xl border border-[#e6efeb] bg-[#f8fbfa] p-3 sm:grid-cols-12"
                      >
                        <div className="flex items-center gap-2 sm:col-span-3">
                          <input
                            type="checkbox"
                            checked={day.isOpen}
                            onChange={(e) => {
                              const next = [...settingsDraft.openingHours];
                              next[idx] = { ...day, isOpen: e.target.checked };
                              setSettingsDraft({ ...settingsDraft, openingHours: next });
                            }}
                            className="h-4 w-4 accent-emerald-brand"
                          />
                          <span className="text-sm font-semibold text-navy">{day.day.en}</span>
                        </div>
                        <input
                          value={day.morningSlot}
                          onChange={(e) => {
                            const next = [...settingsDraft.openingHours];
                            next[idx] = { ...day, morningSlot: e.target.value };
                            setSettingsDraft({ ...settingsDraft, openingHours: next });
                          }}
                          placeholder="Morning slot / Closed note"
                          className="field-input py-1.5 text-xs sm:col-span-4"
                        />
                        <input
                          value={day.eveningSlot}
                          onChange={(e) => {
                            const next = [...settingsDraft.openingHours];
                            next[idx] = { ...day, eveningSlot: e.target.value };
                            setSettingsDraft({ ...settingsDraft, openingHours: next });
                          }}
                          placeholder="Evening slot (optional)"
                          className="field-input py-1.5 text-xs sm:col-span-5"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <button type="submit" disabled={savingSettings} className="btn-primary px-6 py-2.5 text-sm">
                  <Save className="h-4 w-4" />
                  {savingSettings ? "Saving..." : "Save Settings & Opening Hours"}
                </button>
              </form>
            ) : tab === "fees" ? (
              <form onSubmit={saveFees} className="space-y-4">
                <h2 className="text-xl font-bold text-navy">Update Consultation Fees</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {feesDraft.map((fee, idx) => (
                    <div key={fee.id} className="rounded-2xl border border-[#dce7e2] bg-white p-5 space-y-3">
                      <h3 className="text-base font-bold text-navy">{fee.label.en}</h3>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#52687c]">
                          Fee Amount (INR ₹)
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={fee.amount}
                          onChange={(e) => {
                            const next = [...feesDraft];
                            next[idx] = { ...fee, amount: Number(e.target.value) };
                            setFeesDraft(next);
                          }}
                          className="field-input text-base font-bold"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#52687c]">
                          Description (English)
                        </label>
                        <textarea
                          rows={2}
                          value={fee.description.en}
                          onChange={(e) => {
                            const next = [...feesDraft];
                            next[idx] = {
                              ...fee,
                              description: { ...fee.description, en: e.target.value },
                            };
                            setFeesDraft(next);
                          }}
                          className="field-input text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <button type="submit" disabled={savingFees} className="btn-primary px-6 py-2.5 text-sm">
                  <Save className="h-4 w-4" />
                  {savingFees ? "Updating..." : "Save Consultation Fees"}
                </button>
              </form>
            ) : tab === "services" ? (
              <AdminServicesTab
                services={data.services}
                onChanged={handleDataChanged}
                onToast={showToast}
              />
            ) : tab === "articles" ? (
              <AdminArticlesTab
                articles={data.articles}
                onChanged={handleDataChanged}
                onToast={showToast}
              />
            ) : tab === "media" ? (
              <AdminMediaTab media={data.media} onChanged={handleDataChanged} onToast={showToast} />
            ) : (
              <AdminTestimonialsTab
                testimonials={data.testimonials}
                onChanged={handleDataChanged}
                onToast={showToast}
              />
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
