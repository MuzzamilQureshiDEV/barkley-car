/**
 * Single source of truth for Barkley Carpentry content.
 * Swap the Unsplash placeholder photos for real project photos by dropping files in
 * /public/work/ and changing `src` to e.g. "/work/live-edge-mantel.jpg".
 */

export const site = {
  name: "Barkley Carpentry",
  owner: "Aaron",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://barkleycarpentry.com",
  tagline: "Live-edge and bespoke woodwork, built by hand in Pilot Point, Texas.",
  phoneDisplay: "469.907.3928",
  phoneIntl: "+1 469-907-3928",
  phoneHref: "tel:+14699073928",
  smsHref: "sms:+14699073928",
  whatsappHref: "https://wa.me/14699073928",
  email: "barkleycarpentry2025@gmail.com",
  address: {
    street: "509 W. McKinney St.",
    city: "Pilot Point",
    region: "TX",
    postal: "76258",
  },
  geo: { lat: 33.3965, lng: -96.9603 },
  facebook: "https://www.facebook.com/BarkleyCarpentry",
  googleReviews: "https://www.google.com/search?q=Barkley+Carpentry+Pilot+Point+TX#lrd=reviews",
  rating: { value: 5.0, count: 4 },
  hours: [
    { days: "Mon – Fri", time: "9am – 5pm" },
    { days: "Saturday", time: "9am – 12pm" },
    { days: "Sunday", time: "Closed" },
  ],
} as const;

export const nav = [
  { label: "The Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Service Area", href: "#area" },
  { label: "Reviews", href: "#reviews" },
] as const;

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop`;

export const photos = {
  hero: u("1600210491892-03d54c0aaf87"),
  difference: u("1503387762-592deb58ef4e"),
  about: u("1601058268499-e52658b8bb88"),
};

export type Category = "Interior" | "Outdoor" | "Built-ins";

export type Project = {
  title: string;
  category: Category;
  src: string;
  alt: string;
  /** Tall tiles span two rows in the masonry grid. */
  tall?: boolean;
  /** Spans both columns on the 2-column (mobile/tablet) grid to close the last row. */
  wide?: boolean;
};

export const projects: Project[] = [
  { title: "Live-edge mantel", category: "Interior", src: u("1600210491892-03d54c0aaf87"), alt: "Living room with a custom live-edge fireplace mantel and timber ceiling beams", tall: true },
  { title: "Live-edge counter & shelves", category: "Interior", src: u("1604578762246-41134e37f9cc"), alt: "Solid live-edge timber counter with matching floating shelves" },
  { title: "Media built-in", category: "Built-ins", src: u("1616046229478-9901c5536a45"), alt: "Custom wooden media console built into a living room wall" },
  { title: "Timber slat bedroom wall", category: "Interior", src: u("1617104678098-de229db51175"), alt: "Dark bedroom with a full-height timber slat accent wall", tall: true },
  { title: "Cedar patio cover", category: "Outdoor", src: u("1558036117-15d82a90b9b1"), alt: "Cedar patio cover attached to a timber-frame home at sunset" },
  { title: "Hardwood deck", category: "Outdoor", src: u("1600573472550-8090b5e0745e"), alt: "Hardwood deck and open stair leading to a backyard pool" },
  { title: "Cedar pergola", category: "Outdoor", src: u("1600585154340-be6161a56a0c"), alt: "Backyard at dusk with a cedar pergola and warm lighting", tall: true },
  { title: "Entertainment wall", category: "Built-ins", src: u("1600607687939-ce8a6c25118c"), alt: "Living room entertainment wall clad in warm timber paneling" },
  { title: "Picture-frame wall molding", category: "Interior", src: u("1616486338812-3dadae4b4ace"), alt: "Bright living room with picture-frame wall molding" },
  { title: "Wall-to-wall home office desk", category: "Built-ins", src: u("1593062096033-9a26b09da705"), alt: "Solid wood wall-to-wall desk in a moody home office" },
  { title: "Home theater riser", category: "Built-ins", src: u("1600121848594-d8644e57abab"), alt: "Home theater room with built-in cabinetry and seating riser" },
  { title: "Above-ground pool deck", category: "Outdoor", src: u("1512917774080-9991f1c4c750"), alt: "Pool deck surrounding a backyard pool", wide: true },
];

export const services = [
  {
    key: "live-edge",
    title: "Live-Edge & Custom Woodwork",
    body: "Floating shelves, live-edge counters, theater risers and one-off pieces.",
  },
  {
    key: "mantels",
    title: "Mantels & Surrounds",
    body: "Custom and live-edge mantels and fireplace surrounds.",
  },
  {
    key: "walls",
    title: "Accent Walls",
    body: "Timber slat walls, picture-frame molding, wainscoting and entertainment walls.",
  },
  {
    key: "built-ins",
    title: "Built-ins & Cabinets",
    body: "Home office desks, media walls, bookcases, mudrooms and refinishing.",
  },
  {
    key: "outdoor",
    title: "Decks, Pergolas & Cedar Covers",
    body: "Decks, pool decks, pergolas and patio covers.",
  },
  {
    key: "trim",
    title: "Trim & Finish Carpentry",
    body: "Wall molding, crown, casing and baseboard.",
  },
] as const;

/**
 * TODO before launch: paste each reviewer's Google review text VERBATIM.
 * Do not paraphrase or invent review text.
 */
export const reviews = [
  { name: "Robert", text: "[Paste Robert's Google review here, word for word.]", theme: "Craftsmanship" },
  { name: "Seun", text: "[Paste Seun's Google review here, word for word.]", theme: "Communication" },
  { name: "Alecia", text: "[Paste Alecia's Google review here, word for word.]", theme: "Attention to detail" },
  { name: "Barb", text: "[Paste Barb's Google review here, word for word.]", theme: "Fair pricing" },
] as const;

export const towns = [
  { name: "Pilot Point", x: 316, y: 61, home: true },
  { name: "Celina", x: 507, y: 142 },
  { name: "Aubrey", x: 288, y: 166 },
  { name: "Prosper", x: 490, y: 243 },
  { name: "Little Elm", x: 340, y: 326 },
  { name: "Argyle", x: 73, y: 373 },
] as const;

export const workTypes = [
  "Mantel",
  "Built-ins",
  "Accent wall",
  "Live-edge piece",
  "Deck or pergola",
  "Something else",
] as const;
