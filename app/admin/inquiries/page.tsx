import Link from "next/link";
import { requireOwner } from "@/lib/admin-auth";
import { listInquiries, parseServices } from "@/features/inquiries/inquiry-repository";
import { INQUIRY_STATUSES, type InquiryStatus } from "@/features/bookings/booking-schema";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  await requireOwner("/admin/inquiries");
  const params = await searchParams;
  const query = (params.q ?? "").trim().toLowerCase();
  const status = INQUIRY_STATUSES.includes(params.status as InquiryStatus) ? params.status : "";
  const inquiries = (await listInquiries(250)).filter((item) => {
    const matchesStatus = !status || item.status === status;
    const haystack = `${item.fullName} ${item.email} ${item.phone} ${item.referenceCode} ${item.eventType} ${item.city}`.toLowerCase();
    return matchesStatus && (!query || haystack.includes(query));
  });

  return (
    <main className="admin-page">
      <section className="admin-shell">
        <header className="admin-subheading"><div><Link href="/admin">← Dashboard</Link><p className="eyebrow">Lead manager</p><h1>Booking inquiries</h1></div><a className="button button-quiet" href="/book">Open booking form</a></header>
        <form className="admin-filters">
          <label><span>Search</span><input name="q" defaultValue={params.q} placeholder="Name, email, phone, reference…" /></label>
          <label><span>Status</span><select name="status" defaultValue={status}><option value="">All statuses</option>{INQUIRY_STATUSES.map((value) => <option value={value} key={value}>{value}</option>)}</select></label>
          <button className="button button-primary" type="submit">Apply filters</button>
          <Link href="/admin/inquiries">Clear</Link>
        </form>
        <section className="admin-card">
          <div className="admin-card-heading"><div><p className="eyebrow">Results</p><h2>{inquiries.length} {inquiries.length === 1 ? "inquiry" : "inquiries"}</h2></div></div>
          {inquiries.length === 0 ? <div className="admin-empty"><h3>No matching inquiries.</h3><p>Try clearing the search or status filter.</p></div> : (
            <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Customer</th><th>Event</th><th>Contact</th><th>Services</th><th>Status</th><th /></tr></thead><tbody>{inquiries.map((item) => (
              <tr key={item.referenceCode}>
                <td><strong>{item.fullName}</strong><small>{item.referenceCode}</small></td>
                <td>{item.eventType}<small>{item.eventDate} • {item.city}</small></td>
                <td>{item.preferredContact}<small>{item.phone}</small></td>
                <td>{parseServices(item.servicesJson).join(", ")}</td>
                <td><span className={`status-pill status-${item.status}`}>{item.status}</span></td>
                <td><Link href={`/admin/inquiries/${item.referenceCode}`}>Review →</Link></td>
              </tr>
            ))}</tbody></table></div>
          )}
        </section>
      </section>
    </main>
  );
}
