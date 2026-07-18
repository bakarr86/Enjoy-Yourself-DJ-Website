import Image from "next/image";
import Link from "next/link";
import { eventExperiences } from "@/data/events";
import { packages } from "@/data/packages";
import { services } from "@/data/services";

export default function Home() {
  return (
    <main>
      <section className="home-hero">
        <Image className="home-hero-image" src="/images/eey-hero-team.png" alt="Black, White, and Mexican Enjoy Yourself Entertainment employees working together at an upscale event" fill priority sizes="100vw" />
        <div className="home-hero-overlay" />
        <div className="shell home-hero-content">
          <p className="eyebrow">Enjoy Yourself Entertainment • Metro Atlanta</p>
          <h1>Your event deserves <em>more</em> than a playlist.</h1>
          <p>Enjoy Yourself Entertainment brings music, moments, and guest interaction together through one coordinated team—so you can stop managing the room and start enjoying it.</p>
          <div className="button-row">
            <Link className="button button-primary" href="/book">Check your date <span aria-hidden="true">↗</span></Link>
            <a className="button button-ghost" href="tel:+14044913731">Call 404-491-3731</a>
          </div>
          <div className="hero-proof" aria-label="Event types served"><span>Weddings</span><span>Graduations</span><span>Corporate</span><span>Community</span></div>
        </div>
        <a className="hero-scroll" href="#services"><span>Explore</span><b aria-hidden="true">↓</b></a>
      </section>

      <section className="marquee" aria-label="Services at a glance"><div>DJ + MC <i>◆</i> PHOTO BOOTH <i>◆</i> KARAOKE <i>◆</i> MUSIC BINGO <i>◆</i> UPLIGHTING <i>◆</i></div></section>

      <section className="section shell" id="services">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">One team. Five ways to raise the energy.</p><h2>Build the experience around your people.</h2></div>
          <p>Choose one service or combine them into a smoother, more memorable event with fewer vendors to manage.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.slug}>
              <span className="service-number">{service.number}</span>
              <div><h3>{service.name}</h3><p>{service.description}</p></div>
              <Link href="/services" aria-label={`Learn more about ${service.name}`}>Learn more <span>↗</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="event-finder">
        <div className="shell">
          <div className="section-heading split-heading">
            <div><p className="eyebrow">Made for more than one kind of crowd</p><h2>What are you planning?</h2></div>
            <p>Start with the event type to see how the music, hosting, and guest experience can fit the occasion.</p>
          </div>
          <div className="event-link-grid">
            {eventExperiences.map((event, index) => (
              <Link href={`/events/${event.slug}`} key={event.slug}>
                <span>0{index + 1}</span><strong>{event.name}</strong><i aria-hidden="true">↗</i>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="team-feature">
        <div className="team-image-wrap"><Image className="team-image" src="/images/eey-team.png" alt="A diverse entertainment crew preparing DJ, lighting, and photo booth equipment" fill sizes="(max-width: 900px) 100vw, 55vw" /></div>
        <div className="team-copy">
          <p className="eyebrow">Enjoy Yourself Entertainment is the team</p><h2>Different roles.<br />One coordinated experience.</h2>
          <p>Our crew works across music, hosting, lighting, photo experiences, and event operations. That means fewer handoffs for you and a more connected experience for your guests.</p>
          <Link className="text-link" href="/about">Meet the company <span>→</span></Link>
        </div>
      </section>

      <section className="section shell home-packages">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">Package starting points</p><h2>One team can handle more of the room.</h2></div>
          <div><p>Begin with a focused DJ experience or combine sound, atmosphere, and photos. Final quotes are customized.</p><Link className="text-link" href="/packages">Compare packages <span>→</span></Link></div>
        </div>
        <div className="home-package-grid">
          {packages.map((item, index) => (
            <article className={item.featured ? "home-package-card is-featured" : "home-package-card"} key={item.name}>
              <span>0{index + 1}</span><p>{item.label}</p><h3>{item.name}</h3><strong>{item.bestFor}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell process-section">
        <div className="section-heading"><p className="eyebrow">Simple from the first conversation</p><h2>A clear path from idea to event day.</h2></div>
        <div className="process-grid">
          <article><span>01</span><h3>Tell us the vision</h3><p>Share the date, venue, crowd, must-have services, and the feeling you want guests to remember.</p></article>
          <article><span>02</span><h3>Review your plan</h3><p>We confirm availability, recommend the right experience, and send a clear quote for review.</p></article>
          <article><span>03</span><h3>Enjoy your event</h3><p>Our team handles the entertainment flow while you stay present with the people who matter.</p></article>
        </div>
      </section>

      <section className="closing-cta"><div className="closing-glow" /><div className="shell"><p className="eyebrow">Let’s make the room feel alive</p><h2>What are we celebrating?</h2><p>Start with the booking questions. We’ll help shape the rest.</p><Link className="button button-primary" href="/book">Start your booking <span>↗</span></Link></div></section>
    </main>
  );
}
