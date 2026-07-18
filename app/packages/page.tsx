import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { packages } from "@/data/packages";

export const metadata: Metadata = {
  title: "Event Packages",
  description: "Explore coordinated DJ, MC, photo booth, and uplighting package starting points for Metro Atlanta events.",
};

export default function PackagesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Package starting points"
        title="Choose the experience—not a pile of equipment."
        description="Every event is quoted around the date, location, hours, guest count, and services. These packages give us a smart place to start."
      />
      <section className="section shell package-page-grid">
        {packages.map((item, index) => (
          <article className={item.featured ? "package-card is-featured" : "package-card"} key={item.name}>
            {item.featured && <span className="popular-tag">Most complete starting point</span>}
            <span className="service-number">0{index + 1}</span>
            <p className="eyebrow">{item.label}</p>
            <h2>{item.name}</h2>
            <p className="package-description">{item.description}</p>
            <ul>{item.includes.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <div className="package-best"><span>Best for</span><strong>{item.bestFor}</strong></div>
            <Link className="button button-primary" href={`/book?package=${index + 1}`}>Request a custom quote ↗</Link>
          </article>
        ))}
      </section>
      <section className="package-note shell">
        <strong>Need karaoke or music bingo?</strong>
        <p>Interactive services can stand alone or be added to the right package after we understand the crowd and schedule.</p>
        <Link className="text-link" href="/services">View every service <span>→</span></Link>
      </section>
    </main>
  );
}

