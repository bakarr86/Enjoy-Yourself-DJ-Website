import Link from "next/link";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            Enjoy Yourself Entertainment brings music, interaction, lighting, and event support together around one goal: everybody enjoying themselves.
          </p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <Link href="/services">Services</Link>
          <Link href="/packages">Packages</Link>
          <Link href="/about">About us</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/book">Start a booking</Link>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <a href="tel:+14044913731">404-491-3731</a>
          <span>Serving Metro Atlanta</span>
          <span>Weddings • Parties • Corporate</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Enjoy Yourself Entertainment LLC</span>
        <span>Professional. Inclusive. Ready to celebrate.</span>
      </div>
    </footer>
  );
}
