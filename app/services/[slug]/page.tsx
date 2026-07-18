import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: `${service.name} Services`,
    description: `${service.description} Plan ${service.name} with Enjoy Yourself Entertainment in Metro Atlanta.`,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <main>
      <section className="service-detail-hero">
        <Image src={service.image} alt={service.imageAlt} fill priority sizes="100vw" />
        <div className="service-detail-overlay" />
        <div className="shell service-detail-hero-copy">
          <p className="eyebrow">Enjoy Yourself Entertainment • {service.number}</p>
          <h1>{service.name}</h1>
          <p>{service.description}</p>
          <div className="button-row"><Link className="button button-primary" href={`/book?service=${service.slug}`}>Request {service.shortName} <span>↗</span></Link><a className="button button-ghost" href="tel:+14044913731">Call 404-491-3731</a></div>
        </div>
      </section>

      <section className="section shell service-detail-grid">
        <div><p className="eyebrow">The E.Y.E. approach</p><h2>Built around the people in the room.</h2><p className="service-detail-lead">{service.details}</p><p>Enjoy Yourself Entertainment coordinates the service with your schedule, venue, crowd, and important moments. Final recommendations are customized after we review your booking request.</p></div>
        <aside><p className="eyebrow">Included direction</p><ul>{service.highlights.map((item) => <li key={item}>{item}</li>)}</ul></aside>
      </section>

      <section className="service-ideal"><div className="shell"><p className="eyebrow">A strong fit for</p><div className="service-ideal-grid">{service.idealFor.map((item, index) => <article key={item}><span>0{index + 1}</span><h3>{item}</h3></article>)}</div></div></section>

      <section className="closing-cta"><div className="closing-glow" /><div className="shell"><p className="eyebrow">Plan it with Enjoy Yourself Entertainment</p><h2>Let’s make this service fit your event.</h2><p>Share the date, venue, crowd, and experience you have in mind.</p><Link className="button button-primary" href={`/book?service=${service.slug}`}>Check your date <span>↗</span></Link></div></section>
    </main>
  );
}
