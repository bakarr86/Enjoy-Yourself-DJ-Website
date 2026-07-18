import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link className="brand" href="/" aria-label="Enjoy Yourself Entertainment home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 72 48" role="img">
          <path d="M4 24C13 9 24 4 36 4s23 5 32 20c-9 15-20 20-32 20S13 39 4 24Z" />
          <circle cx="36" cy="24" r="10" />
          <path className="brand-spark" d="M57 3v8M53 7h8" />
        </svg>
        <strong>E.Y.E.</strong>
      </span>
      {!compact && (
        <span className="brand-name">
          <span>Enjoy Yourself</span>
          <span>Entertainment</span>
        </span>
      )}
    </Link>
  );
}
