import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { site, photos } from "@/lib/site";
import { Providers } from "@/components/providers";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = "Custom Carpentry Pilot Point TX | Live-Edge Mantels & Built-ins | Barkley Carpentry";
const description =
  "Bespoke live-edge mantels, built-ins, accent walls, home offices, decks and pergolas, built by hand in Pilot Point, TX. Serving Prosper, Celina, Aubrey, Little Elm, Argyle and North Denton County.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Barkley Carpentry" },
  description,
  keywords: [
    "custom carpentry Pilot Point TX",
    "live edge mantel Prosper TX",
    "built-ins Celina TX",
    "accent wall Pilot Point",
    "cedar pergola North Denton County",
    "custom woodwork Aubrey TX",
    "home office built-in Little Elm",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description,
    images: [{ url: `${photos.hero}&w=1200&h=630&q=70`, width: 1200, height: 630 }],
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${site.url}/#business`,
  name: site.name,
  description,
  url: site.url,
  image: `${photos.hero}&w=1200&q=70`,
  telephone: site.phoneIntl,
  email: site.email,
  priceRange: "$$",
  founder: { "@type": "Person", name: site.owner },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postal,
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  areaServed: ["Pilot Point", "Prosper", "Celina", "Aubrey", "Little Elm", "Argyle", "Denton County"].map(
    (name) => ({ "@type": "Place", name: `${name}, TX` }),
  ),
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "12:00" },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating.value,
    reviewCount: site.rating.count,
  },
  sameAs: [site.facebook],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} antialiased`}>
      <body className="min-h-dvh bg-ink text-bone">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
