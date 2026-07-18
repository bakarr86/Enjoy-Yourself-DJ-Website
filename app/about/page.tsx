import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "About Us", description: "Meet the company and coordinated event team behind Enjoy Yourself Entertainment." };

export default function AboutPage() {
  return <main>
    <PageHero eyebrow="About Enjoy Yourself Entertainment" title="The name is also our promise." description="We build organized, welcoming event experiences so hosts and guests can be present, participate, and enjoy themselves." />
    <section className="section shell story-grid"><div><p className="eyebrow">Our story</p><h2>Entertainment works best when the whole room feels included.</h2></div><div className="story-copy"><p>Enjoy Yourself Entertainment was created around a simple idea: a great event should feel effortless to the people celebrating it.</p><p>We bring DJ and MC support, karaoke, music bingo, photo booth experiences, uplighting, and event coordination together under one company. Each person has a role, but everyone works toward the same result—a room that feels connected.</p><p>From Metro Atlanta weddings and graduations to corporate, school, community, and cultural events, we shape the music and interaction around the people in front of us.</p></div></section>
    <section className="about-team-image shell"><Image src="/images/eey-team.png" alt="Enjoy Yourself Entertainment staff working together before an event" fill sizes="100vw" /></section>
    <section className="section shell values-grid"><article><span>01</span><h3>Read the room</h3><p>Every crowd is different. We adjust the energy, music, and level of interaction to match the moment.</p></article><article><span>02</span><h3>Respect the details</h3><p>Clear communication, clean setups, timing, venue needs, and backup plans matter as much as the playlist.</p></article><article><span>03</span><h3>Celebrate everybody</h3><p>We create inclusive experiences across generations, cultures, music tastes, and event types.</p></article></section>
    <section className="inline-cta shell"><div><p className="eyebrow">Have an event in mind?</p><h2>Let’s build around your guests.</h2></div><Link className="button button-primary" href="/book">Check your date ↗</Link></section>
  </main>;
}

