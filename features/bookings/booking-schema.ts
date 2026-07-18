import { z } from "zod";

export const EVENT_TYPES = [
  "Wedding",
  "Birthday",
  "Graduation",
  "Corporate event",
  "School event",
  "Community event",
  "Cultural celebration",
  "Other",
] as const;

export const CONTACT_METHODS = ["Text message", "Phone call", "Email"] as const;

export const VENUE_TYPES = [
  "Event venue",
  "Private residence",
  "School or campus",
  "Church or community center",
  "Corporate office",
  "Park or public space",
  "Not selected yet",
  "Other",
] as const;

export const SETTING_TYPES = ["Indoor", "Outdoor", "Both", "Not sure"] as const;

export const BUDGET_RANGES = [
  "Under $500",
  "$500–$999",
  "$1,000–$1,999",
  "$2,000–$3,499",
  "$3,500+",
  "I need guidance",
] as const;

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().default("");

export const bookingInputSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.string().trim().toLowerCase().email("Enter a valid email address.").max(200),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine((value) => value.replace(/\D/g, "").length >= 10, "Enter a valid phone number."),
  preferredContact: z.enum(CONTACT_METHODS),
  bestContactTime: optionalText(80),
  organizationName: optionalText(160),

  eventType: z.enum(EVENT_TYPES),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Select an event date."),
  alternateDate: z.union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]).optional().default(""),
  dateFlexible: z.boolean().default(false),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, "Select a start time."),
  endTime: z.string().regex(/^\d{2}:\d{2}$/, "Select an end time."),
  guestCount: z.coerce.number().int().min(1).max(5000),
  guestAgeRange: optionalText(120),

  venueName: optionalText(160),
  city: z.string().trim().min(2, "Enter the event city or ZIP code.").max(120),
  venueType: z.enum(VENUE_TYPES),
  settingType: z.enum(SETTING_TYPES),
  setupTime: optionalText(20),
  powerAvailable: z.enum(["Yes", "No", "Not sure"]),
  accessNotes: optionalText(1500),
  venueContact: optionalText(200),
  insuranceRequired: z.enum(["Yes", "No", "Not sure"]),

  services: z.array(z.string().trim().min(1).max(80)).min(1, "Select at least one service.").max(10),
  packagePreference: optionalText(120),
  budgetRange: z.enum(BUDGET_RANGES),
  musicStyle: optionalText(500),
  mustPlay: optionalText(500),
  doNotPlay: optionalText(500),
  cleanMusic: z.enum(["Yes", "No", "Some portions", "Not sure"]),
  culturalDetails: optionalText(1000),
  mcNeeds: optionalText(120),
  themeColors: optionalText(300),
  keyMoments: optionalText(1200),
  eventVision: optionalText(2000),
  logisticsNotes: optionalText(1500),

  howHeard: optionalText(120),
  consent: z.literal(true, { error: "Contact permission is required." }),
  marketingConsent: z.boolean().default(false),
  website: optionalText(200),
  formStartedAt: z.coerce.number().int().positive(),
  idempotencyKey: z.string().uuid(),
});

export type BookingInput = z.infer<typeof bookingInputSchema>;

export type BookingResponse =
  | {
      ok: true;
      data: { referenceCode: string };
      requestId: string;
    }
  | {
      ok: false;
      error: {
        code: string;
        message: string;
        fieldErrors?: Record<string, string[]>;
      };
      requestId: string;
    };

export const INQUIRY_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "quoted",
  "accepted",
  "declined",
  "archived",
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];
