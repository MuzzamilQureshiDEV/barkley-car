/**
 * Recreation of the Barkley Carpentry house/roof mark: steel roofline, green window.
 * Replace with the official logo file (e.g. /public/logo.svg) when available.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 48 44" className="h-9 w-auto shrink-0" aria-hidden>
        <path d="M3 21 24 3l21 18" fill="none" stroke="#C9CCD1" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M34 11.5V5h5v10.8" fill="none" stroke="#C9CCD1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 20v21h30V20" fill="none" stroke="#F5F3EF" strokeWidth="3" strokeLinejoin="round" />
        <rect x="18" y="20" width="12" height="12" rx="1" fill="#2BD42B" />
        <path d="M24 20v12M18 26h12" stroke="#0B0B0B" strokeWidth="1.6" />
      </svg>
      <span className="leading-none">
        <span className="block font-serif text-[19px] font-semibold tracking-tight text-bone">Barkley</span>
        <span className="mt-1 block text-[9.5px] font-semibold uppercase tracking-[0.42em] text-steel">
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
