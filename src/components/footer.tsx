import Link from "next/link";
import { site } from "@/lib/site";
import { FacebookIcon, Logo } from "./brand";
import { Container } from "./ui";

const links = [
  { label: "The Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Service Area", href: "/#area" },
  { label: "Request a Quote", href: "/#quote" },
];

export function Footer() {
  return (
    <footer className="border-t border-graphite bg-ink pt-20 pb-28 lg:pb-10">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="full" className="-ml-2" />
            <p className="mt-5 max-w-xs font-serif text-lg leading-snug text-steel italic">{site.tagline}</p>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Barkley Carpentry on Facebook"
              className="mt-6 inline-grid size-11 place-items-center rounded-full border border-graphite text-steel transition-colors hover:border-leaf hover:text-leaf"
            >
              <FacebookIcon />
            </a>
          </div>
          <FooterCol title="Explore">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-leaf">{l.label}</Link>
              </li>
            ))}
          </FooterCol>
          <FooterCol title="Contact">
            <li><a href={site.phoneHref} className="hover:text-leaf">{site.phoneIntl}</a></li>
            <li><a href={`mailto:${site.email}`} className="text-[14px] [overflow-wrap:anywhere] hover:text-leaf">{site.email}</a></li>
            <li>
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postal}
            </li>
          </FooterCol>
          <FooterCol title="Hours">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span className="text-bone">{h.time}</span>
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-graphite pt-8 text-sm text-steel/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© Barkley Carpentry. Built by hand in Pilot Point, Texas.</p>
          <Link href="/privacy" prefetch={false} className="hover:text-leaf">Privacy Policy</Link>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.28em] text-bone uppercase">{title}</p>
      <ul className="mt-5 space-y-3 text-[15px] text-steel">{children}</ul>
    </div>
  );
}
