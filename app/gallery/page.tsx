import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Gallery", description: "See the atmosphere behind Enjoy Yourself Entertainment event experiences." };

export default function GalleryPage() {
  return <main><PageHero eyebrow="Gallery" title="The room should look as good as it feels." description="A first look at the people, energy, lighting, and teamwork behind the experience." />
    <section className="section shell gallery-grid"><figure className="gallery-wide"><Image src="/images/eey-hero.png" alt="DJ and guests at an upscale event" fill sizes="100vw" /><figcaption>DJ + event atmosphere</figcaption></figure><figure className="gallery-tall"><Image src="/images/eey-team.png" alt="Entertainment staff coordinating event equipment" fill sizes="(max-width: 800px) 100vw, 50vw" /><figcaption>One coordinated team</figcaption></figure><article className="gallery-card purple"><span>01</span><h2>Sound that moves with the room.</h2></article><article className="gallery-card gold"><span>02</span><h2>Lighting that changes the atmosphere.</h2></article></section>
    <section className="inline-cta shell"><div><p className="eyebrow">Picture your event here</p><h2>Now tell us what you’re planning.</h2></div><Link className="button button-primary" href="/book">Start a booking ↗</Link></section>
  </main>;
}

