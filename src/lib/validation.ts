import { z } from "zod";

export const appointmentRequestSchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, "Please enter the patient's full name.")
    .max(100, "Name must be under 100 characters."),
  age: z.coerce
    .number()
    .int("Age must be a whole number.")
    .min(0, "Age cannot be negative.")
    .max(120, "Please enter a valid age."),
  mobile: z
    .string()
    .trim()
    .transform((val) => val.replace(/[^\d]/g, "").slice(-10))
    .refine((val) => /^[6-9]\d{9}$/.test(val), {
      message: "Please enter a valid 10-digit Indian mobile number.",
    }),
  consultationType: z.enum([
    "clinic",
    "online",
    "home_visit",
    "emergency_visit",
  ]),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid preferred date."),
  preferredTime: z
    .string()
    .trim()
    .min(2, "Please select a preferred time slot.")
    .max(60),
  area: z.string().trim().max(150).optional().default(""),
  notes: z.string().trim().max(500).optional().default(""),
  language: z.enum(["en", "gu"]).optional().default("en"),
});

export const labEnquirySchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, "Please enter the patient's name.")
    .max(100),
  mobile: z
    .string()
    .trim()
    .transform((val) => val.replace(/[^\d]/g, "").slice(-10))
    .refine((val) => /^[6-9]\d{9}$/.test(val), {
      message: "Please enter a valid 10-digit Indian mobile number.",
    }),
  requestedTests: z
    .string()
    .trim()
    .min(3, "Please mention the tests or health package you are enquiring about.")
    .max(400),
  homeCollection: z.boolean().optional().default(true),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid preferred date."),
  notes: z.string().trim().max(400).optional().default(""),
});

export const localizedTextSchema = z.object({
  en: z.string().trim().min(1).max(2000),
  gu: z.string().trim().min(1).max(2000),
});

export const feeUpdateSchema = z.array(
  z.object({
    id: z.enum(["clinic", "online", "home_visit", "emergency_visit"]),
    label: localizedTextSchema,
    amount: z.coerce.number().int().min(0).max(50000),
    currency: z.string().default("INR"),
    duration: localizedTextSchema,
    description: localizedTextSchema,
    note: localizedTextSchema.optional(),
  })
);

export const serviceSchema = z.object({
  category: z.enum([
    "general",
    "skin_hair",
    "child",
    "homoeopathy",
    "weight_management",
  ]),
  name: localizedTextSchema,
  description: localizedTextSchema,
  icon: z.string().trim().min(1).max(40).default("Stethoscope"),
  isVisible: z.boolean().default(true),
  comingSoon: z.boolean().optional().default(false),
  sortOrder: z.coerce.number().int().min(0).max(999).default(10),
});

export const articleSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only."),
  category: localizedTextSchema,
  title: localizedTextSchema,
  excerpt: localizedTextSchema,
  content: z.object({
    en: z.array(z.string().trim().min(1)).min(1),
    gu: z.array(z.string().trim().min(1)).min(1),
  }),
  readTimeMinutes: z.coerce.number().int().min(1).max(30).default(4),
  published: z.boolean().default(false),
});

export const testimonialSchema = z.object({
  patientName: z.string().trim().min(2).max(80),
  locality: z.string().trim().min(2).max(100),
  consultationArea: localizedTextSchema,
  quote: localizedTextSchema,
  approved: z.boolean().default(false),
});

export const appointmentPatchSchema = z.object({
  status: z.enum(["pending", "confirmed", "cancelled", "completed"]).optional(),
  adminNotes: z.string().trim().max(500).optional(),
});

export const labPatchSchema = z.object({
  status: z.enum(["pending", "contacted", "completed", "cancelled"]),
});

export const openingHourSchema = z.object({
  dayKey: z.enum([
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ]),
  day: localizedTextSchema,
  isOpen: z.boolean(),
  morningSlot: z.string().trim().max(60),
  eveningSlot: z.string().trim().max(60),
});

export const settingsUpdateSchema = z.object({
  phoneDisplay: z.string().trim().max(30).optional().default(""),
  whatsappNumber: z
    .string()
    .trim()
    .transform((v) => v.replace(/[^\d]/g, ""))
    .optional()
    .default(""),
  email: z
    .string()
    .trim()
    .max(120)
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
      message: "Please enter a valid email address or leave blank.",
    })
    .optional()
    .default(""),
  address: localizedTextSchema,
  landmark: localizedTextSchema,
  cityState: localizedTextSchema,
  googleMapsUrl: z.string().trim().max(500).optional().default(""),
  googleMapsEmbedUrl: z.string().trim().max(700).optional().default(""),
  homeVisitNote: localizedTextSchema,
  emergencyNotice: localizedTextSchema,
  hoursNote: localizedTextSchema,
  announcement: z.object({
    en: z.string().trim().max(300).default(""),
    gu: z.string().trim().max(300).default(""),
  }),
  weightManagementComingSoon: z.boolean().default(true),
  openingHours: z.array(openingHourSchema).length(7),
});
