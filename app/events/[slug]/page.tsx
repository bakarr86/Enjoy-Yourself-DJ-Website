import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { eventExperiences, getEventExperience } from "@/data/events";

export function generateStaticParams() {
  return eventExperiences.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventExperience(slug);
  if (!event) return {};
  return { title: event.name, description: event.description };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEventExperience(slug);
  if (!event) notFound();

  return (
    <main>
      <PageHero eyebrow={`${event.name} • Metro Atlanta`} title={event.headline} description={event.description} />
      <section className="section shell event-detail-grid">
        <div>
          <p className="eyebrow">{event.kicker}</p>
          <h2>We plan around the moments—not just the hours.</h2>
          <p className="event-lead">The booking form gives us the basics. Then we shape the music, announcements, interaction, and supporting services around the people attending.</p>
        </div>
        <div className="moment-list">
          {event.moments.map((moment, index) => <div key={moment}><span>0{index + 1}</span><strong>{moment}</strong></div>)}
        </div>
      </section>
      <section className="event-recommendations">
        <div className="shell">
          <p className="eyebrow">Recommended starting mix</p>
          <div className="recommendation-row">{event.recommended.map((service) => <span key={service}>{service}</span>)}</div>
          <div className="event-recommendation-copy"><h2>Use this as a starting point.</h2><p>We’ll adjust the final recommendation after learning the venue, schedule, crowd, and budget.</p><Link className="button button-primary" href={`/book?event=${event.slug}`}>Plan my {event.name.toLowerCase()} event ↗</Link></div>
        </div>
      </section>
    </main>
  );
}

