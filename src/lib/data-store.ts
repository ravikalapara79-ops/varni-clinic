import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { DEFAULT_CLINIC_STORE } from "@/lib/default-data";
import { getAppMode, isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import type {
  AppointmentRequest,
  AppointmentStatus,
  ClinicMedia,
  ClinicService,
  ClinicSettings,
  ClinicStoreData,
  ConsultationFee,
  HealthArticle,
  LabTestEnquiry,
  LocalizedText,
  MediaSlot,
  PatientTestimonial,
  PublicClinicPayload,
} from "@/types/clinic";

const DATA_DIR =
  process.env.VERCEL === "1"
    ? path.join("/tmp", "varni-clinic-data")
    : path.join(process.cwd(), ".data");
const STORE_FILE = path.join(DATA_DIR, "clinic-store.json");

const globalForStore = globalThis as unknown as {
  __varniClinicMemoryStore?: ClinicStoreData;
};

function cloneDefault(): ClinicStoreData {
  return structuredClone(DEFAULT_CLINIC_STORE);
}

function mergeWithDefaults(parsed: Partial<ClinicStoreData>): ClinicStoreData {
  const defaults = cloneDefault();
  return {
    settings: parsed.settings ? { ...defaults.settings, ...parsed.settings } : defaults.settings,
    fees: Array.isArray(parsed.fees) && parsed.fees.length ? parsed.fees : defaults.fees,
    services: Array.isArray(parsed.services) ? parsed.services : defaults.services,
    articles: Array.isArray(parsed.articles) ? parsed.articles : defaults.articles,
    testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : defaults.testimonials,
    media: Array.isArray(parsed.media) ? parsed.media : defaults.media,
    appointments: Array.isArray(parsed.appointments) ? parsed.appointments : [],
    labEnquiries: Array.isArray(parsed.labEnquiries) ? parsed.labEnquiries : [],
  };
}

async function readLocalStore(): Promise<ClinicStoreData> {
  try {
    const raw = await fs.readFile(STORE_FILE, "utf8");
    const merged = mergeWithDefaults(JSON.parse(raw) as Partial<ClinicStoreData>);
    globalForStore.__varniClinicMemoryStore = merged;
    return merged;
  } catch {
    if (globalForStore.__varniClinicMemoryStore) {
      return globalForStore.__varniClinicMemoryStore;
    }
    const initial = cloneDefault();
    globalForStore.__varniClinicMemoryStore = initial;
    // Best-effort persist; never crash SSR on read-only serverless filesystems
    await writeLocalStore(initial);
    return initial;
  }
}

async function writeLocalStore(store: ClinicStoreData): Promise<void> {
  globalForStore.__varniClinicMemoryStore = store;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmpFile = `${STORE_FILE}.${process.pid}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(store, null, 2), "utf8");
    await fs.rename(tmpFile, STORE_FILE);
  } catch {
    // Serverless/read-only filesystem fallback — keep state in memory for current instance
  }
}

function generateRefCode(prefix: "VC" | "VL"): string {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `${prefix}-${datePart}-${rand}`;
}

export async function getPublicClinicData(): Promise<PublicClinicPayload> {
  const mode = getAppMode();

  if (isSupabaseConfigured()) {
    try {
      const supabase = createSupabaseAdminClient();
      const [settingsRes, feesRes, servicesRes, articlesRes, testimonialsRes, mediaRes] =
        await Promise.all([
          supabase.from("clinic_settings").select("data").eq("id", 1).maybeSingle(),
          supabase.from("consultation_fees").select("data").order("sort_order", { ascending: true }),
          supabase
            .from("clinic_services")
            .select("data, is_visible, sort_order")
            .eq("is_visible", true)
            .order("sort_order", { ascending: true }),
          supabase
            .from("health_articles")
            .select("data, published")
            .eq("published", true)
            .order("published_at", { ascending: false }),
          supabase
            .from("patient_testimonials")
            .select("data, approved")
            .eq("approved", true)
            .order("consented_at", { ascending: false }),
          supabase.from("clinic_media").select("id, slot, url, alt, uploaded_at"),
        ]);

      const defaults = cloneDefault();
      return {
        mode,
        settings: (settingsRes.data?.data as ClinicSettings) || defaults.settings,
        fees: feesRes.data?.length
          ? (feesRes.data.map((r) => r.data) as ConsultationFee[])
          : defaults.fees,
        services: servicesRes.data?.length
          ? (servicesRes.data.map((r) => r.data) as ClinicService[])
          : defaults.services.filter((s) => s.isVisible),
        articles: articlesRes.data?.length
          ? (articlesRes.data.map((r) => r.data) as HealthArticle[])
          : defaults.articles.filter((a) => a.published),
        testimonials: testimonialsRes.data
          ? (testimonialsRes.data.map((r) => r.data) as PatientTestimonial[]).filter((t) => t.approved)
          : [],
        media: (mediaRes.data || []).map((m) => ({
          id: m.id,
          slot: m.slot as MediaSlot,
          url: m.url,
          alt: m.alt as LocalizedText,
          uploadedAt: m.uploaded_at,
        })),
      };
    } catch {
      // Fallback safely to default public structure if Supabase tables haven't been seeded yet
      const defaults = cloneDefault();
      return {
        mode,
        settings: defaults.settings,
        fees: defaults.fees,
        services: defaults.services.filter((s) => s.isVisible),
        articles: defaults.articles.filter((a) => a.published),
        testimonials: [],
        media: [],
      };
    }
  }

  const store = await readLocalStore();
  return {
    mode: "demo",
    settings: store.settings,
    fees: store.fees,
    services: store.services.filter((s) => s.isVisible).sort((a, b) => a.sortOrder - b.sortOrder),
    articles: store.articles
      .filter((a) => a.published)
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    // Strictly approved testimonials only
    testimonials: store.testimonials.filter((t) => t.approved),
    media: store.media,
  };
}

export async function getAdminClinicData(): Promise<ClinicStoreData & { mode: "demo" | "supabase" }> {
  const mode = getAppMode();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const [
      settingsRes,
      feesRes,
      servicesRes,
      articlesRes,
      testimonialsRes,
      mediaRes,
      appointmentsRes,
      labRes,
    ] = await Promise.all([
      supabase.from("clinic_settings").select("data").eq("id", 1).maybeSingle(),
      supabase.from("consultation_fees").select("data").order("sort_order", { ascending: true }),
      supabase.from("clinic_services").select("data").order("sort_order", { ascending: true }),
      supabase.from("health_articles").select("data").order("published_at", { ascending: false }),
      supabase.from("patient_testimonials").select("data").order("consented_at", { ascending: false }),
      supabase.from("clinic_media").select("id, slot, url, alt, uploaded_at"),
      supabase.from("appointment_requests").select("*").order("created_at", { ascending: false }),
      supabase.from("lab_test_enquiries").select("*").order("created_at", { ascending: false }),
    ]);

    const defaults = cloneDefault();
    return {
      mode,
      settings: (settingsRes.data?.data as ClinicSettings) || defaults.settings,
      fees: feesRes.data?.length
        ? (feesRes.data.map((r) => r.data) as ConsultationFee[])
        : defaults.fees,
      services: servicesRes.data?.length
        ? (servicesRes.data.map((r) => r.data) as ClinicService[])
        : defaults.services,
      articles: articlesRes.data?.length
        ? (articlesRes.data.map((r) => r.data) as HealthArticle[])
        : defaults.articles,
      testimonials: (testimonialsRes.data || []).map((r) => r.data as PatientTestimonial),
      media: (mediaRes.data || []).map((m) => ({
        id: m.id,
        slot: m.slot as MediaSlot,
        url: m.url,
        alt: m.alt as LocalizedText,
        uploadedAt: m.uploaded_at,
      })),
      appointments: (appointmentsRes.data || []).map((row) => ({
        id: row.id,
        referenceCode: row.reference_code,
        patientName: row.patient_name,
        age: row.age,
        mobile: row.mobile,
        consultationType: row.consultation_type,
        preferredDate: row.preferred_date,
        preferredTime: row.preferred_time,
        area: row.area || "",
        notes: row.notes || "",
        status: row.status,
        language: row.language,
        adminNotes: row.admin_notes || "",
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      })),
      labEnquiries: (labRes.data || []).map((row) => ({
        id: row.id,
        referenceCode: row.reference_code,
        patientName: row.patient_name,
        mobile: row.mobile,
        requestedTests: row.requested_tests,
        homeCollection: row.home_collection,
        preferredDate: row.preferred_date,
        notes: row.notes || "",
        status: row.status,
        createdAt: row.created_at,
      })),
    };
  }

  const store = await readLocalStore();
  return { mode: "demo", ...store };
}

export async function createAppointmentRequest(
  input: Omit<AppointmentRequest, "id" | "referenceCode" | "status" | "createdAt" | "updatedAt">
): Promise<AppointmentRequest> {
  const now = new Date().toISOString();
  const referenceCode = generateRefCode("VC");

  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("appointment_requests")
      .insert({
        reference_code: referenceCode,
        patient_name: input.patientName,
        age: input.age,
        mobile: input.mobile,
        consultation_type: input.consultationType,
        preferred_date: input.preferredDate,
        preferred_time: input.preferredTime,
        area: input.area || "",
        notes: input.notes || "",
        status: "pending",
        language: input.language,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return {
      id: data.id,
      referenceCode: data.reference_code,
      patientName: data.patient_name,
      age: data.age,
      mobile: data.mobile,
      consultationType: data.consultation_type,
      preferredDate: data.preferred_date,
      preferredTime: data.preferred_time,
      area: data.area || "",
      notes: data.notes || "",
      status: data.status,
      language: data.language,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }

  const store = await readLocalStore();
  const record: AppointmentRequest = {
    id: crypto.randomUUID(),
    referenceCode,
    ...input,
    status: "pending",
    adminNotes: "",
    createdAt: now,
    updatedAt: now,
  };
  store.appointments.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function updateAppointmentRequest(
  id: string,
  patch: { status?: AppointmentStatus; adminNotes?: string }
): Promise<AppointmentRequest | null> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const updates: Record<string, unknown> = { updated_at: now };
    if (patch.status) updates.status = patch.status;
    if (patch.adminNotes !== undefined) updates.admin_notes = patch.adminNotes;
    const { data, error } = await supabase
      .from("appointment_requests")
      .update(updates)
      .eq("id", id)
      .select()
      .maybeSingle();
    if (error || !data) return null;
    return {
      id: data.id,
      referenceCode: data.reference_code,
      patientName: data.patient_name,
      age: data.age,
      mobile: data.mobile,
      consultationType: data.consultation_type,
      preferredDate: data.preferred_date,
      preferredTime: data.preferred_time,
      area: data.area || "",
      notes: data.notes || "",
      status: data.status,
      language: data.language,
      adminNotes: data.admin_notes || "",
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }

  const store = await readLocalStore();
  const idx = store.appointments.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  store.appointments[idx] = {
    ...store.appointments[idx],
    ...(patch.status ? { status: patch.status } : {}),
    ...(patch.adminNotes !== undefined ? { adminNotes: patch.adminNotes } : {}),
    updatedAt: now,
  };
  await writeLocalStore(store);
  return store.appointments[idx];
}

export async function deleteAppointmentRequest(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("appointment_requests").delete().eq("id", id);
    return !error;
  }
  const store = await readLocalStore();
  const before = store.appointments.length;
  store.appointments = store.appointments.filter((a) => a.id !== id);
  if (store.appointments.length === before) return false;
  await writeLocalStore(store);
  return true;
}

export async function createLabEnquiry(
  input: Omit<LabTestEnquiry, "id" | "referenceCode" | "status" | "createdAt">
): Promise<LabTestEnquiry> {
  const referenceCode = generateRefCode("VL");
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("lab_test_enquiries")
      .insert({
        reference_code: referenceCode,
        patient_name: input.patientName,
        mobile: input.mobile,
        requested_tests: input.requestedTests,
        home_collection: input.homeCollection,
        preferred_date: input.preferredDate,
        notes: input.notes || "",
        status: "pending",
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return {
      id: data.id,
      referenceCode: data.reference_code,
      patientName: data.patient_name,
      mobile: data.mobile,
      requestedTests: data.requested_tests,
      homeCollection: data.home_collection,
      preferredDate: data.preferred_date,
      notes: data.notes || "",
      status: data.status,
      createdAt: data.created_at,
    };
  }

  const store = await readLocalStore();
  const record: LabTestEnquiry = {
    id: crypto.randomUUID(),
    referenceCode,
    ...input,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  store.labEnquiries.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function updateLabEnquiryStatus(
  id: string,
  status: LabTestEnquiry["status"]
): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("lab_test_enquiries").update({ status }).eq("id", id);
    return !error;
  }
  const store = await readLocalStore();
  const item = store.labEnquiries.find((e) => e.id === id);
  if (!item) return false;
  item.status = status;
  await writeLocalStore(store);
  return true;
}

export async function deleteLabEnquiry(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("lab_test_enquiries").delete().eq("id", id);
    return !error;
  }
  const store = await readLocalStore();
  const before = store.labEnquiries.length;
  store.labEnquiries = store.labEnquiries.filter((e) => e.id !== id);
  if (before === store.labEnquiries.length) return false;
  await writeLocalStore(store);
  return true;
}

export async function updateClinicSettings(
  patch: Partial<ClinicSettings>
): Promise<ClinicSettings> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { data: existing } = await supabase
      .from("clinic_settings")
      .select("data")
      .eq("id", 1)
      .maybeSingle();
    const merged: ClinicSettings = {
      ...((existing?.data as ClinicSettings) || cloneDefault().settings),
      ...patch,
    };
    const { error } = await supabase
      .from("clinic_settings")
      .upsert({ id: 1, data: merged, updated_at: new Date().toISOString() });
    if (error) throw new Error(error.message);
    return merged;
  }

  const store = await readLocalStore();
  store.settings = { ...store.settings, ...patch };
  await writeLocalStore(store);
  return store.settings;
}

export async function updateConsultationFees(
  fees: ConsultationFee[]
): Promise<ConsultationFee[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const rows = fees.map((fee, idx) => ({
      id: fee.id,
      data: fee,
      sort_order: idx,
      updated_at: new Date().toISOString(),
    }));
    const { error } = await supabase.from("consultation_fees").upsert(rows);
    if (error) throw new Error(error.message);
    return fees;
  }

  const store = await readLocalStore();
  store.fees = fees;
  await writeLocalStore(store);
  return store.fees;
}

export async function upsertService(
  service: Omit<ClinicService, "id"> & { id?: string }
): Promise<ClinicService> {
  const record: ClinicService = {
    ...service,
    id: service.id || `svc-${crypto.randomUUID().slice(0, 8)}`,
  };
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("clinic_services").upsert({
      id: record.id,
      category: record.category,
      data: record,
      is_visible: record.isVisible,
      sort_order: record.sortOrder,
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error(error.message);
    return record;
  }

  const store = await readLocalStore();
  const idx = store.services.findIndex((s) => s.id === record.id);
  if (idx >= 0) store.services[idx] = record;
  else store.services.push(record);
  await writeLocalStore(store);
  return record;
}

export async function deleteService(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("clinic_services").delete().eq("id", id);
    return !error;
  }
  const store = await readLocalStore();
  const before = store.services.length;
  store.services = store.services.filter((s) => s.id !== id);
  if (before === store.services.length) return false;
  await writeLocalStore(store);
  return true;
}

export async function upsertArticle(
  article: Omit<HealthArticle, "id" | "publishedAt" | "updatedAt"> & {
    id?: string;
    publishedAt?: string;
  }
): Promise<HealthArticle> {
  const now = new Date().toISOString().slice(0, 10);
  const record: HealthArticle = {
    id: article.id || `art-${crypto.randomUUID().slice(0, 8)}`,
    slug: article.slug,
    category: article.category,
    title: article.title,
    excerpt: article.excerpt,
    content: article.content,
    readTimeMinutes: article.readTimeMinutes,
    published: article.published,
    publishedAt: article.publishedAt || now,
    updatedAt: now,
  };

  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("health_articles").upsert({
      id: record.id,
      slug: record.slug,
      published: record.published,
      data: record,
      published_at: new Date(record.publishedAt).toISOString(),
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error(error.message);
    return record;
  }

  const store = await readLocalStore();
  const idx = store.articles.findIndex((a) => a.id === record.id);
  if (idx >= 0) store.articles[idx] = record;
  else store.articles.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function deleteArticle(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("health_articles").delete().eq("id", id);
    return !error;
  }
  const store = await readLocalStore();
  const before = store.articles.length;
  store.articles = store.articles.filter((a) => a.id !== id);
  if (before === store.articles.length) return false;
  await writeLocalStore(store);
  return true;
}

export async function upsertTestimonial(
  item: Omit<PatientTestimonial, "id" | "consentedAt"> & { id?: string; consentedAt?: string }
): Promise<PatientTestimonial> {
  const record: PatientTestimonial = {
    id: item.id || `tst-${crypto.randomUUID().slice(0, 8)}`,
    patientName: item.patientName,
    locality: item.locality,
    consultationArea: item.consultationArea,
    quote: item.quote,
    approved: item.approved,
    consentedAt: item.consentedAt || new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("patient_testimonials").upsert({
      id: record.id,
      approved: record.approved,
      data: record,
      consented_at: record.consentedAt,
    });
    if (error) throw new Error(error.message);
    return record;
  }

  const store = await readLocalStore();
  const idx = store.testimonials.findIndex((t) => t.id === record.id);
  if (idx >= 0) store.testimonials[idx] = record;
  else store.testimonials.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("patient_testimonials").delete().eq("id", id);
    return !error;
  }
  const store = await readLocalStore();
  const before = store.testimonials.length;
  store.testimonials = store.testimonials.filter((t) => t.id !== id);
  if (before === store.testimonials.length) return false;
  await writeLocalStore(store);
  return true;
}

export async function saveMediaRecord(media: Omit<ClinicMedia, "id" | "uploadedAt">): Promise<ClinicMedia> {
  const record: ClinicMedia = {
    id: `media-${media.slot}`,
    slot: media.slot,
    url: media.url,
    alt: media.alt,
    uploadedAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.from("clinic_media").upsert({
      id: record.id,
      slot: record.slot,
      url: record.url,
      alt: record.alt,
      uploaded_at: record.uploadedAt,
    });
    if (error) throw new Error(error.message);
    return record;
  }

  const store = await readLocalStore();
  store.media = store.media.filter((m) => m.slot !== media.slot);
  store.media.push(record);
  await writeLocalStore(store);
  return record;
}

export async function deleteMediaRecord(slot: string): Promise<ClinicMedia | null> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseAdminClient();
    const { data } = await supabase
      .from("clinic_media")
      .select("id, slot, url, alt, uploaded_at")
      .eq("slot", slot)
      .maybeSingle();
    if (!data) return null;
    await supabase.from("clinic_media").delete().eq("slot", slot);
    return {
      id: data.id,
      slot: data.slot as MediaSlot,
      url: data.url,
      alt: data.alt as LocalizedText,
      uploadedAt: data.uploaded_at,
    };
  }

  const store = await readLocalStore();
  const existing = store.media.find((m) => m.slot === slot);
  if (!existing) return null;
  store.media = store.media.filter((m) => m.slot !== slot);
  await writeLocalStore(store);
  return existing;
}
