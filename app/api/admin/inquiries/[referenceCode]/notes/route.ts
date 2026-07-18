import { z } from "zod";
import { getDb } from "@/db";
import { inquiryActivity, inquiryNotes } from "@/db/schema";
import { getAuthorizedOwner } from "@/lib/admin-auth";

const noteSchema = z.object({ body: z.string().trim().min(2).max(2000) });

export async function POST(request: Request, { params }: { params: Promise<{ referenceCode: string }> }) {
  const user = await getAuthorizedOwner();
  if (!user) return Response.json({ ok: false, error: { message: "Unauthorized." } }, { status: 401 });
  const { referenceCode } = await params;
  const parsed = noteSchema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ ok: false, error: { message: "Enter a note between 2 and 2,000 characters." } }, { status: 400 });
  const db = await getDb();
  await db.batch([
    db.insert(inquiryNotes).values({ inquiryReferenceCode: referenceCode, authorEmail: user.email, body: parsed.data.body }),
    db.insert(inquiryActivity).values({ inquiryReferenceCode: referenceCode, activityType: "note_added", summary: "A private note was added.", actorEmail: user.email }),
  ]);
  return Response.json({ ok: true });
}
