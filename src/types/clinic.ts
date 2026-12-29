export type Language = "en" | "gu";

export interface LocalizedText {
  en: string;
  gu: string;
}

export type ConsultationType =
  | "clinic"
  | "online"
  | "home_visit"
  | "emergency_visit";

export type ServiceCategory =
  | "general"
  | "skin_hair"
  | "child"
  | "homoeopathy"
  | "weight_management";

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export type MediaSlot =
  | "logo"
  | "doctor_portrait"
  | "clinic_exterior"
  | "clinic_reception"
  | "clinic_consultation";

export interface OpeningHour {
  dayKey:
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday";
  day: LocalizedText;
  isOpen: boolean;
  morningSlot: string;
  eveningSlot: string;
}

export interface ClinicSettings {
  clinicName: LocalizedText;
  doctorName: LocalizedText;
  qualification: string;
  registrationNumber: string;
  speciality: LocalizedText;
  address: LocalizedText;
  landmark: LocalizedText;
  cityState: LocalizedText;
  phoneDisplay: string; // empty string => not configured yet ("[Add later]")
  whatsappNumber: string; // digits only e.g. "91XXXXXXXXXX", empty => not configured
  email: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  homeVisitNote: LocalizedText;
  emergencyNotice: LocalizedText;
  hoursNote: LocalizedText;
  openingHours: OpeningHour[];
  weightManagementComingSoon: boolean;
  announcement: LocalizedText;
}

export interface ConsultationFee {
  id: ConsultationType;
  label: LocalizedText;
  amount: number;
  currency: string;
  duration: LocalizedText;
  description: LocalizedText;
  note?: LocalizedText;
}

export interface ClinicService {
  id: string;
  category: ServiceCategory;
  name: LocalizedText;
  description: LocalizedText;
  icon: string;
  isVisible: boolean;
  comingSoon?: boolean;
  sortOrder: number;
}

export interface HealthArticle {
  id: string;
  slug: string;
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: {
    en: string[];
    gu: string[];
  };
  readTimeMinutes: number;
  published: boolean;
  publishedAt: string;
  updatedAt: string;
}

export interface PatientTestimonial {
  id: string;
  patientName: string;
  locality: string;
  consultationArea: LocalizedText;
  quote: LocalizedText;
  approved: boolean;
  consentedAt: string;
}

export interface AppointmentRequest {
  id: string;
  referenceCode: string;
  patientName: string;
  age: number;
  mobile: string;
  consultationType: ConsultationType;
  preferredDate: string;
  preferredTime: string;
  area?: string;
  notes?: string;
  status: AppointmentStatus;
  language: Language;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LabTestEnquiry {
  id: string;
  referenceCode: string;
  patientName: string;
  mobile: string;
  requestedTests: string;
  homeCollection: boolean;
  preferredDate: string;
  notes?: string;
  status: "pending" | "contacted" | "completed" | "cancelled";
  createdAt: string;
}

export interface ClinicMedia {
  id: string;
  slot: MediaSlot;
  url: string;
  alt: LocalizedText;
  uploadedAt: string;
}

export interface FaqItem {
  id: string;
  category: "general" | "appointments" | "homoeopathy" | "visits";
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ClinicStoreData {
  settings: ClinicSettings;
  fees: ConsultationFee[];
  services: ClinicService[];
  articles: HealthArticle[];
  testimonials: PatientTestimonial[];
  media: ClinicMedia[];
  appointments: AppointmentRequest[];
  labEnquiries: LabTestEnquiry[];
}

export interface PublicClinicPayload {
  mode: "demo" | "supabase";
  settings: ClinicSettings;
  fees: ConsultationFee[];
  services: ClinicService[];
  articles: HealthArticle[];
  testimonials: PatientTestimonial[]; // strictly approved only
  media: ClinicMedia[];
}
