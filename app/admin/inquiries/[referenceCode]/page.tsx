import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminInquiryActions } from "@/components/admin-inquiry-actions";
import { requireOwner } from "@/lib/admin-auth";
import {
  getInquiry,
  getInquiryActivity,
  getInquiryNotes,
  parseServices,
} from "@/features/inquiries/inquiry-repository";

export const dynamic = "force-dynamic";

function Detail({ label, value }: { label: string; value: string | number | boolean | null | undefined }) {
  const displayed = typeof value === "boolean" ? (value ? "Yes" : "No") : value;
  return <div className="inquiry-detail"><dt>{label}</dt><dd>{displayed || "Not provided"}</dd></div>;
}

export default async function AdminInquiryDetailPage({ params }: { params: Promise<{ referenceCode: string }> }) {
  const { referenceCode } = await params;
  await requireOwner(`/admin/inquiries/${referenceCode}`);
  const inquiry = await getInquiry(referenceCode);
  if (!inquiry) notFound();
  const [notes, activity] = await Promise.all([
    getInquiryNotes(referenceCode),
    getInquiryActivity(referenceCode),
  ]);
  const services = parseServices(inquiry.servicesJson);

  return (
    <main className="admin-page">
      <section className="admin-shell">
        <header className="admin-subheading inquiry-title">
          <div><Link href="/admin/inquiries">← All inquiries</Link><p className="eyebrow">{inquiry.referenceCode}</p><h1>{inquiry.fullName}</h1><p>{inquiry.eventType} • {inquiry.eventDate} • {inquiry.city}</p></div>
          <span className={`status-pill status-${inquiry.status}`}>{inquiry.status}</span>
        </header>

        <div className="inquiry-layout">
          <div className="inquiry-main">
            <section className="admin-card inquiry-section"><h2>Contact</h2><dl className="inquiry-detail-grid"><Detail label="Name" value={inquiry.fullName} /><Detail label="Organization" value={inquiry.organizationName} /><Detail label="Email" value={inquiry.email} /><Detail label="Phone" value={inquiry.phone} /><Detail label="Preferred contact" value={inquiry.preferredContact} /><Detail label="Best time" value={inquiry.bestContactTime} /></dl><div className="quick-contact"><a className="button button-primary" href={`tel:${inquiry.phone}`}>Call customer</a><a className="button button-quiet" href={`mailto:${inquiry.email}`}>Send email</a></div></section>

            <section className="admin-card inquiry-section"><h2>Event</h2><dl className="inquiry-detail-grid"><Detail label="Event type" value={inquiry.eventType} /><Detail label="Event date" value={inquiry.eventDate} /><Detail label="Alternate date" value={inquiry.alternateDate} /><Detail label="Date flexible" value={inquiry.dateFlexible} /><Detail label="Time" value={`${inquiry.startTime}–${inquiry.endTime}`} /><Detail label="Guest count" value={inquiry.guestCount} /><Detail label="Guest ages" value={inquiry.guestAgeRange} /></dl></section>

            <section className="admin-card inquiry-section"><h2>Venue and logistics</h2><dl className="inquiry-detail-grid"><Detail label="Venue" value={inquiry.venueName} /><Detail label="Location" value={inquiry.city} /><Detail label="Venue type" value={inquiry.venueType} /><Detail label="Setting" value={inquiry.settingType} /><Detail label="Setup time" value={inquiry.setupTime} /><Detail label="Power" value={inquiry.powerAvailable} /><Detail label="Insurance" value={inquiry.insuranceRequired} /><Detail label="Venue contact" value={inquiry.venueContact} /><Detail label="Access" value={inquiry.accessNotes} /><Detail label="Other logistics" value={inquiry.logisticsNotes} /></dl></section>

            <section className="admin-card inquiry-section"><h2>Entertainment plan</h2><div className="inquiry-service-tags">{services.map((service) => <span key={service}>{service}</span>)}</div><dl className="inquiry-detail-grid"><Detail label="Package" value={inquiry.packagePreference} /><Detail label="Budget" value={inquiry.budgetRange} /><Detail label="Music" value={inquiry.musicStyle} /><Detail label="Clean music" value={inquiry.cleanMusic} /><Detail label="Must play" value={inquiry.mustPlay} /><Detail label="Do not play" value={inquiry.doNotPlay} /><Detail label="MC needs" value={inquiry.mcNeeds} /><Detail label="Theme/colors" value={inquiry.themeColors} /><Detail label="Cultural details" value={inquiry.culturalDetails} /><Detail label="Key moments" value={inquiry.keyMoments} /><Detail label="Desired experience" value={inquiry.eventVision} /></dl></section>

            <section className="admin-card inquiry-section"><h2>Notes and activity</h2><div className="timeline-list">{notes.map((note) => <article key={`note-${note.id}`}><span>Private note</span><strong>{note.authorEmail}</strong><p>{note.body}</p><time>{note.createdAt}</time></article>)}{activity.map((item) => <article key={`activity-${item.id}`}><span>{item.activityType.replaceAll("_", " ")}</span><strong>{item.actorEmail}</strong><p>{item.summary}</p><time>{item.createdAt}</time></article>)}</div></section>
          </div>
          <AdminInquiryActions referenceCode={inquiry.referenceCode} currentStatus={inquiry.status} />
        </div>
      </section>
    </main>
  );
}
