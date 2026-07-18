import { and, count, eq, gte } from "drizzle-orm";
import { getDb } from "@/db";
import {
  bookingInquiries,
  inquiryActivity,
  notificationOutbox,
} from "@/db/schema";
import {
  bookingInputSchema,
  type BookingResponse,
} from "@/features/bookings/booking-schema";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

function bookingReference() {
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  return `EYE-${date}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
}

function sqliteTimestamp(date: Date) {
  return date.toISOString().slice(0, 19).replace("T", " ");
}

async function sha256(value: string) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function failure(
  requestId: string,
  status: number,
  code: string,
  message: string,
  fieldErrors?: Record<string, string[]>,
) {
  const body: BookingResponse = {
    ok: false,
    error: { code, message, fieldErrors },
    requestId,
  };
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  const requestId = crypto.randomUUID();

  try {
    const rawPayload: unknown = await request.json();
    const parsed = bookingInputSchema.safeParse(rawPayload);

    if (!parsed.success) {
      const flattened = parsed.error.flatten();
      return failure(
        requestId,
        400,
        "VALIDATION_ERROR",
        "Please review the highlighted booking information.",
        flattened.fieldErrors as Record<string, string[]>,
      );
    }

    const payload = parsed.data;
    if (payload.website) {
      const body: BookingResponse = {
        ok: true,
        data: { referenceCode: bookingReference() },
        requestId,
      };
      return Response.json(body, { status: 201 });
    }

    if (Date.now() - payload.formStartedAt < 1_500) {
      return failure(requestId, 429, "FORM_TOO_FAST", "Please wait a moment and submit again.");
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const requestedDate = new Date(`${payload.eventDate}T00:00:00`);
    if (requestedDate < today) {
      return failure(requestId, 400, "PAST_EVENT_DATE", "Please select today or a future event date.", {
        eventDate: ["Select today or a future date."],
      });
    }

    const clientIp = request.headers.get("cf-connecting-ip") ?? "unknown";
    const ipHash = await sha256(`eye-booking:${clientIp}`);
    const cutoff = sqliteTimestamp(new Date(Date.now() - RATE_LIMIT_WINDOW_MS));
    const db = await getDb();

    const [duplicate] = await db
      .select({ referenceCode: bookingInquiries.referenceCode })
      .from(bookingInquiries)
      .where(eq(bookingInquiries.idempotencyKey, payload.idempotencyKey))
      .limit(1);

    if (duplicate) {
      const body: BookingResponse = {
        ok: true,
        data: { referenceCode: duplicate.referenceCode },
        requestId,
      };
      return Response.json(body, { status: 200 });
    }

    const [recent] = await db
      .select({ total: count() })
      .from(bookingInquiries)
      .where(and(eq(bookingInquiries.ipHash, ipHash), gte(bookingInquiries.createdAt, cutoff)));

    if ((recent?.total ?? 0) >= RATE_LIMIT_MAX) {
      return failure(
        requestId,
        429,
        "RATE_LIMITED",
        "We received several requests from this connection. Please call 404-491-3731 if you need immediate help.",
      );
    }

    const referenceCode = bookingReference();
    const notificationPayload = JSON.stringify({
      referenceCode,
      fullName: payload.fullName,
      eventType: payload.eventType,
      eventDate: payload.eventDate,
      phone: payload.phone,
      email: payload.email,
    });

    await db.batch([
      db.insert(bookingInquiries).values({
        referenceCode,
        idempotencyKey: payload.idempotencyKey,
        ipHash,
        fullName: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        preferredContact: payload.preferredContact,
        bestContactTime: payload.bestContactTime,
        organizationName: payload.organizationName,
        eventType: payload.eventType,
        eventDate: payload.eventDate,
        alternateDate: payload.alternateDate,
        dateFlexible: payload.dateFlexible,
        startTime: payload.startTime,
        endTime: payload.endTime,
        guestCount: payload.guestCount,
        guestAgeRange: payload.guestAgeRange,
        venueName: payload.venueName,
        city: payload.city,
        venueType: payload.venueType,
        settingType: payload.settingType,
        setupTime: payload.setupTime,
        powerAvailable: payload.powerAvailable,
        accessNotes: payload.accessNotes,
        venueContact: payload.venueContact,
        insuranceRequired: payload.insuranceRequired,
        servicesJson: JSON.stringify(payload.services),
        packagePreference: payload.packagePreference,
        budgetRange: payload.budgetRange,
        musicStyle: payload.musicStyle,
        mustPlay: payload.mustPlay,
        doNotPlay: payload.doNotPlay,
        cleanMusic: payload.cleanMusic,
        culturalDetails: payload.culturalDetails,
        mcNeeds: payload.mcNeeds,
        themeColors: payload.themeColors,
        keyMoments: payload.keyMoments,
        eventVision: payload.eventVision,
        logisticsNotes: payload.logisticsNotes,
        howHeard: payload.howHeard,
        consent: payload.consent,
        marketingConsent: payload.marketingConsent,
      }),
      db.insert(inquiryActivity).values({
        inquiryReferenceCode: referenceCode,
        activityType: "inquiry_created",
        summary: "Booking inquiry submitted through the website.",
      }),
      db.insert(notificationOutbox).values({
        eventType: "owner_booking_alert",
        destination: "owner",
        templateKey: "new-booking-inquiry",
        payloadJson: notificationPayload,
      }),
      db.insert(notificationOutbox).values({
        eventType: "customer_booking_confirmation",
        destination: payload.email,
        templateKey: "booking-request-received",
        payloadJson: notificationPayload,
      }),
    ]);

    const body: BookingResponse = {
      ok: true,
      data: { referenceCode },
      requestId,
    };
    return Response.json(body, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    if (message.includes("no such table") || message.includes("no column named")) {
      return failure(
        requestId,
        503,
        "STORAGE_NOT_READY",
        "Booking storage is being updated. Please call 404-491-3731 for immediate help.",
      );
    }

    return failure(
      requestId,
      500,
      "BOOKING_SAVE_FAILED",
      "We could not save your request. Please call 404-491-3731.",
    );
  }
}
