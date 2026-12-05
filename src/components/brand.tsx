import Image from "next/image";

/**
 * Official Barkley Carpentry logo (public/brand/).
 * - "compact": emblem (hammers + rooflines) with the wordmark set in type, for the header.
 * - "full": the complete badge logo, for the footer.
 */
export function Logo({ variant = "compact", className = "" }: { variant?: "compact" | "full"; className?: string }) {
  if (variant === "full") {
    return (
      <Image
        src="/brand/logo-full.png"
        alt="Barkley Carpentry"
        width={496}
        height={280}
        className={`h-auto w-[220px] ${className}`}
      />
    );
  }
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image src="/brand/emblem.png" alt="" width={230} height={96} preload className="h-10 w-auto shrink-0" />
      <span className="leading-none">
        <span className="block text-[17px] font-extrabold tracking-[0.12em] text-leaf uppercase">Barkley</span>
        <span className="mt-1 block text-[9.5px] font-semibold tracking-[0.38em] text-steel uppercase">
          Carpentry
        </span>
      </span>
    </span>
  );
}

export function FacebookIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  );
}

export function GoogleIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.7 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.6-2.8z" />
      <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.1 7.1l3.6 2.8C6.6 7.3 9.1 5.4 12 5.4z" />
    </svg>
  );
}
