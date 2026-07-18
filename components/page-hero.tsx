import Link from "next/link";

export function PageHero({
  eyebrow,
  title,
  description,
  cta = true,
}: {
  eyebrow: string;
  title: string;
  description: string;
  cta?: boolean;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-orb" aria-hidden="true" />
      <div className="shell page-hero-inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-copy">{description}</p>
        {cta && (
          <div className="button-row">
            <Link className="button button-primary" href="/book">
              Start your booking <span aria-hidden="true">↗</span>
            </Link>
            <a className="button button-quiet" href="tel:+14044913731">
              Call 404-491-3731
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
