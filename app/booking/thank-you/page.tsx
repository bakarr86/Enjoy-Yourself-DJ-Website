import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Booking Request Received",
  description: "Your Enjoy Yourself Entertainment booking request has been received.",
};

export default async function BookingThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const reference = typeof ref === "string" && /^EYE-[A-Z0-9-]+$/.test(ref) ? ref : "Your reference is in our system";

  return (
    <main className="booking-page thank-you-page">
      <section className="booking-success shell" role="status">
        <span className="success-icon" aria-hidden="true">✓</span>
        <p className="eyebrow">Request received</p>
        <h1>Now we can build the right experience.</h1>
        <p>Your booking reference is <strong>{reference}</strong>. E.Y.E. will review the date, venue, and services before confirming availability and preparing a quote.</p>
        <div className="next-steps">
          <article><span>01</span><strong>We review your request</strong><p>We check the event details and availability.</p></article>
          <article><span>02</span><strong>We contact you</strong><p>We clarify the experience, schedule, and venue needs.</p></article>
          <article><span>03</span><strong>You receive a quote</strong><p>You can review the recommended services before committing.</p></article>
        </div>
        <div className="button-row thank-you-actions">
          <Link className="button button-quiet" href="/">Return home</Link>
          <a className="button button-primary" href="tel:+14044913731">Need us sooner? Call 404-491-3731</a>
        </div>
      </section>
    </main>
  );
}
