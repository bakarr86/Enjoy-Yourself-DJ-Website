import Link from "next/link";
import { requireOwner } from "@/lib/admin-auth";
import { listInquiries, parseServices } from "@/features/inquiries/inquiry-repository";

export const dynamic = "force-dynamic";

function displayDate(value: string) {
  if (!value) return "Not set";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" })
    .format(new Date(`${value}T12:00:00`));
}

export default async function AdminDashboardPage() {
  const user = await requireOwner("/admin");
  const inquiries = await listInquiries();
  const now = new Date().toISOString().slice(0, 10);
  const stats = {
    new: inquiries.filter((item) => item.status === "new").length,
    followUp: inquiries.filter((item) => item.followUpAt && item.followUpAt <= now).length,
    quoted: inquiries.filter((item) => item.status === "quoted").length,
    upcoming: inquiries.filter((item) => item.status === "accepted" && item.eventDate >= now).length,
  };

  return (
    <main className="admin-page">
      <section className="admin-shell">
        <header className="admin-heading">
          <div><p className="eyebrow">Owner dashboard</p><h1>Welcome back, {user.fullName?.split(" ")[0] ?? "Bakarr"}.</h1><p>Manage new E.Y.E. inquiries and keep every follow-up connected to the event.</p></div>
          <div className="admin-heading-actions"><Link className="button button-primary" href="/admin/inquiries">View all inquiries</Link><a className="button button-quiet" href="/signout-with-chatgpt?return_to=/">Sign out</a></div>
        </header>

        <div className="admin-stat-grid">
          <article><span>New inquiries</span><strong>{stats.new}</strong><small>Needs first response</small></article>
          <article><span>Follow-ups due</span><strong>{stats.followUp}</strong><small>Due today or earlier</small></article>
          <article><span>Quotes pending</span><strong>{stats.quoted}</strong><small>Waiting on customer</small></article>
          <article><span>Upcoming accepted</span><strong>{stats.upcoming}</strong><small>Confirmed workflow</small></article>
        </div>

        <section className="admin-card">
          <div className="admin-card-heading"><div><p className="eyebrow">Latest activity</p><h2>Recent inquiries</h2></div><Link href="/admin/inquiries">Open inquiry manager →</Link></div>
          {inquiries.length === 0 ? (
            <div className="admin-empty"><h3>No inquiries yet.</h3><p>New booking requests will appear here automatically.</p></div>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Customer</th><th>Event</th><th>Date</th><th>Services</th><th>Status</th><th /></tr></thead>
                <tbody>{inquiries.slice(0, 8).map((item) => (
                  <tr key={item.referenceCode}>
                    <td><strong>{item.fullName}</strong><small>{item.referenceCode}</small></td>
                    <td>{item.eventType}<small>{item.city}</small></td>
                    <td>{displayDate(item.eventDate)}</td>
                    <td>{parseServices(item.servicesJson).slice(0, 2).join(", ")}</td>
                    <td><span className={`status-pill status-${item.status}`}>{item.status}</span></td>
                    <td><Link href={`/admin/inquiries/${item.referenceCode}`}>Review →</Link></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}
