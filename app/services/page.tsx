import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Event Entertainment Services",
  description: "Explore Enjoy Yourself Entertainment DJ and MC, karaoke, music bingo, photo booth, and uplighting services across Metro Atlanta.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Enjoy Yourself Entertainment services"
        title="Pick the energy. We’ll connect the pieces."
        description="Book one focused E.Y.E. service or combine music, interaction, photos, and lighting into one coordinated event experience."
      />
      <section className="section shell service-showcase">
        {services.map((service, index) => (
          <article className={index % 2 ? "service-showcase-card is-reversed" : "service-showcase-card"} id={service.slug} key={service.slug}>
            <Link className="service-showcase-image" href={`/services/${service.slug}`} aria-label={`Explore ${service.name} from Enjoy Yourself Entertainment`}>
              <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 800px) 100vw, 54vw" />
              <span>{service.number}</span>
            </Link>
            <div className="service-showcase-copy">
              <p className="eyebrow">E.Y.E. service {service.number}</p>
              <h2>{service.name}</h2>
              <p>{service.description}</p>
              <ul>{service.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="service-showcase-links">
                <Link className="text-link" href={`/services/${service.slug}`}>Explore {service.shortName} <span>→</span></Link>
                <Link href={`/book?service=${service.slug}`}>Request this service ↗</Link>
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="section-dark"><div className="shell split-heading"><div><p className="eyebrow">Enjoy Yourself Entertainment can help</p><h2>Start with the event—not the equipment.</h2></div><div><p>Tell E.Y.E. about the crowd, venue, schedule, and feeling you want. We’ll recommend the service combination that makes sense.</p><Link className="button button-primary" href="/book">Build my E.Y.E. event plan</Link></div></div></section>
    </main>
  );
}
