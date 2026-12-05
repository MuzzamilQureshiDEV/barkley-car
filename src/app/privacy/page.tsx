import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "@/components/brand";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Barkley Carpentry handles the information you send through this website.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <header className="border-b border-graphite">
        <Container className="flex h-[72px] items-center">
          <Link href="/" aria-label="Barkley Carpentry home">
            <Logo />
          </Link>
        </Container>
      </header>
      <main className="grain py-20">
        <Container className="max-w-3xl">
          <h1 className="font-serif text-5xl text-bone">Privacy Policy</h1>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-steel [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-bone">
            <p>
              Barkley Carpentry (&ldquo;we&rdquo;) runs this website to tell you about our custom woodwork and to let you
              request a quote. This page explains what we collect and what we do with it.
            </p>
            <h2>What we collect</h2>
            <p>
              Only what you type into our quote forms: your name, phone number and, if you choose, your email, town, the
              type of work and a message.
            </p>
            <h2>How we use it</h2>
            <p>
              We use it to reply to your enquiry and prepare a quote. We do not sell or share it with anyone for
              marketing.
            </p>
            <h2>How long we keep it</h2>
            <p>As long as needed to answer your enquiry and carry out any work you hire us for.</p>
            <h2>Your choices</h2>
            <p>
              To see, correct or delete what you sent us, email{" "}
              <a className="text-leaf underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>{" "}
              or call {site.phoneDisplay}.
            </p>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
