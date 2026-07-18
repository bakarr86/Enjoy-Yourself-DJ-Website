import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";

export const metadata: Metadata = { title: "Book Your Event", description: "Request availability and a custom event quote from Enjoy Yourself Entertainment." };

export default function BookPage() {
  return <main className="booking-page"><section className="booking-intro shell"><div><p className="eyebrow">Request availability</p><h1>Let’s build an event people remember.</h1><p>Share the essentials now. We’ll confirm availability, recommend the right experience, and send a reviewable quote.</p></div><aside><span>Prefer to talk?</span><a href="tel:+14044913731">404-491-3731</a><p>No charge is made through this form.</p></aside></section><section className="booking-shell shell"><BookingForm /></section></main>;
}

