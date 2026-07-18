import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { bookingInquiries, inquiryActivity, inquiryNotes } from "@/db/schema";

export async function listInquiries(limit = 100) {
  const db = await getDb();
  return db
    .select()
    .from(bookingInquiries)
    .orderBy(desc(bookingInquiries.createdAt))
    .limit(limit);
}

export async function getInquiry(referenceCode: string) {
  const db = await getDb();
  const [inquiry] = await db
    .select()
    .from(bookingInquiries)
    .where(eq(bookingInquiries.referenceCode, referenceCode))
    .limit(1);
  return inquiry ?? null;
}

export async function getInquiryNotes(referenceCode: string) {
  const db = await getDb();
  return db
    .select()
    .from(inquiryNotes)
    .where(eq(inquiryNotes.inquiryReferenceCode, referenceCode))
    .orderBy(desc(inquiryNotes.createdAt));
}

export async function getInquiryActivity(referenceCode: string) {
  const db = await getDb();
  return db
    .select()
    .from(inquiryActivity)
    .where(eq(inquiryActivity.inquiryReferenceCode, referenceCode))
    .orderBy(desc(inquiryActivity.createdAt));
}

export function parseServices(value: string): string[] {
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}
