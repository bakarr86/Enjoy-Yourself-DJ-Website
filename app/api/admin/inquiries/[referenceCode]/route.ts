import { eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { bookingInquiries, inquiryActivity } from "@/db/schema";
import { INQUIRY_STATUSES } from "@/features/bookings/booking-schema";
import { getAuthorizedOwner } from "@/lib/admin-auth";

const updateSchema = z.object({ status: z.enum(INQUIRY_STATUSES) });

export async function PATCH(request: Request, { params }: { params: Promise<{ referenceCode: string }> }) {
  const user = await getAuthorizedOwner();
  if (!user) return Response.json({ ok: false, error: { message: "Unauthorized." } }, { status: 401 });
  const { referenceCode } = await params;
  const parsed = updateSchema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ ok: false, error: { message: "Select a valid status." } }, { status: 400 });
  const db = await getDb();
  await db.batch([
    db.update(bookingInquiries).set({ status: parsed.data.status, updatedAt: sql`CURRENT_TIMESTAMP` }).where(eq(bookingInquiries.referenceCode, referenceCode)),
    db.insert(inquiryActivity).values({ inquiryReferenceCode: referenceCode, activityType: "status_changed", summary: `Status changed to ${parsed.data.status}.`, actorEmail: user.email }),
  ]);
  return Response.json({ ok: true, data: { status: parsed.data.status } });
}
