"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./logo";

const links = [
  ["Services", "/services"],
  ["Packages", "/packages"],
  ["About", "/about"],
  ["Gallery", "/gallery"],
  ["Book", "/book"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const solidHeader = pathname === "/book" || pathname.startsWith("/booking/") || pathname.startsWith("/admin");

  return (
    <header className={solidHeader ? "site-header site-header-solid" : "site-header"}>
      <div className="header-inner">
        <Logo />
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
          <span className="sr-only">Toggle menu</span>
        </button>
        <nav id="primary-navigation" className={open ? "primary-nav is-open" : "primary-nav"}>
          {links.map(([label, href]) => (
            <Link
              className={pathname === href || pathname.startsWith(`${href}/`) ? "is-active" : undefined}
              href={href}
              key={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a className="header-phone" href="tel:+14044913731">
            <span>Call us</span>
            404-491-3731
          </a>
        </nav>
      </div>
    </header>
  );
}
