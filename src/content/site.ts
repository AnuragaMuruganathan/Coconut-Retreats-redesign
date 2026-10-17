export const site = {
  name: "Coconut Retreats Lembongan",
  tagline: "Holiday Retreats in Paradise",
  location: "Nusa Lembongan – Bali",
  description:
    "Surf, yoga, family and group retreats on Nusa Lembongan, Bali. Ocean-view stays, daily yoga, surf coaching and island adventures.",
  bookingUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfGlpw4AsdX7glKIwDkLhD_UkiwjTzbbT-kqp3P25NBP3rErQ/viewform?usp=pp_url",
  phone: "+62 821 1322 0655",
  phoneHref: "tel:+6282113220655",
  whatsapp: "https://wa.me/6282113220655",
  instagram: "https://www.instagram.com/coconutretreats.lembongan/",
  facebook: "https://www.facebook.com/coconutretreats.lembongan",
  mapsUrl: "https://maps.app.goo.gl/eHe72M1n2pyvBsud8",
  mapsEmbed:
    "https://www.google.com/maps?q=Coconut+Retreats+Lembongan,+Jungutbatu,+Nusa+Lembongan,+Bali&z=15&output=embed",
  /** Departure point for the fast boat, used on Getting Here. */
  harbourMapsUrl: "https://www.google.com/maps/search/?api=1&query=Sanur+Harbour+Bali",
  address: ["Jungutbatu street", "Nusa Lembongan, Bali"],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/retreats", label: "Retreats" },
  { href: "/getting-here", label: "Getting Here" },
  { href: "/contact", label: "Contact" },
] as const;

export const promos = [
  {
    title: "Early Bird Discount",
    tag: "Limited time",
    text: "Book early and save. Limited time only, T&Cs apply.",
    image: "/images/promo-early-bird.jpg",
    cta: "Book early",
  },
  {
    title: "Book for 2, Get a Free Spa Treatment",
    tag: "Spa offer",
    text: "Bring a friend and one of you gets a complimentary massage in our open-air, ocean-view spa.",
    image: "/images/promo-spa.jpg",
    cta: "Claim offer",
  },
];

export const retreatTypes = [
  {
    title: "Surf Retreats",
    text: "Beginner to intermediate surfers.",
    image: "/images/surf-white-wave.jpg",
    href: "/retreats#surf",
  },
  {
    title: "Yoga Retreats",
    text: "Calm, affordable daily classes.",
    image: "/images/yoga-beach.jpg",
    href: "/retreats#yoga",
  },
  {
    title: "Family & Group",
    text: "Private villas & custom trips. Enquire.",
    image: "/images/boat-group.jpg",
    href: "/contact",
  },
];

export type Package = {
  id: string;
  title: string;
  tagline: string;
  nights: number;
  /** Price per person in IDR. */
  price: number;
  images: [string, string];
  includes: string[];
  optional: string;
};

const base = [
  "Return airport/hotel transfer",
  "English-speaking host",
];

export const packages: Package[] = [
  {
    id: "6-day-surf-yoga",
    title: "6-Day Surf & Yoga Retreat",
    tagline: "Our most complete stay: surf, yoga, massage and snorkeling",
    nights: 5,
    price: 10850000,
    images: ["/images/surf-girl-barrel.jpg", "/images/yoga-pavilion.jpg"],
    includes: [
      ...base,
      "5 nights cozy guest house",
      "Daily breakfast (vegan option)",
      "Daily beachside lunch",
      "Daily yoga class",
      "Surf lesson with coach",
      "Balinese & deep tissue massage",
      "Snorkeling excursion",
      "Bicycle rental",
      "Cherished keepsake",
    ],
    optional: "Extra surf or yoga, scuba or free dive",
  },
  {
    id: "5-day-yoga",
    title: "5-Day Yoga Retreat",
    tagline: "Rejuvenate your mind, body and spirit",
    nights: 4,
    price: 8900000,
    images: ["/images/yoga-ganesha.jpg", "/images/meditation-beach.jpg"],
    includes: [
      ...base,
      "4 nights cozy guest house",
      "Daily breakfast (vegan option)",
      "Daily beachside lunch",
      "Daily yoga class",
      "Balinese & deep tissue massage",
      "Snorkeling excursion",
      "Bicycle rental",
      "Cherished keepsake",
    ],
    optional: "Extra yoga or surf, scuba or free dive",
  },
  {
    id: "4-day-surf-yoga",
    title: "4-Day Surf & Yoga Retreat",
    tagline: "A short taste of both, on the board and on the mat",
    nights: 3,
    price: 7850000,
    images: ["/images/surf-girl-whitewash.jpg", "/images/yoga-man.jpg"],
    includes: [
      ...base,
      "3 nights cozy guest house",
      "Daily breakfast (vegan option)",
      "Daily beachside lunch",
      "Daily yoga class",
      "Surf lesson with coach",
      "Balinese or deep tissue massage",
      "Bicycle rental",
      "Cherished keepsake",
    ],
    optional: "Snorkeling, extra surf or yoga, scuba or free dive",
  },
  {
    id: "4-day-surf",
    title: "4-Day Surf Retreat",
    tagline: "Cozy comfort on a budget",
    nights: 3,
    price: 7300000,
    images: ["/images/surf-trio.jpg", "/images/surf-white-wave.jpg"],
    includes: [
      ...base,
      "3 nights cozy guest house",
      "Daily breakfast (vegan option)",
      "Surf lesson with coach",
      "Balinese or deep tissue massage",
      "Bicycle rental",
      "Cherished keepsake",
    ],
    optional: "Snorkeling, extra surf or yoga",
  },
];

export const testimonials = [
  {
    name: "Piera & Kyle",
    image: "/images/t-piera-kyle-face.jpg",
    quote:
      "Nothing short of magical. A holistic escape for mind, body and soul. We can’t wait to return!",
  },
  {
    name: "Ollie",
    image: "/images/t-ollie-face.jpg",
    quote:
      "Villas or budget stay, you’re guaranteed the best time: surf, snorkeling and flowing on your yoga mat.",
  },
  {
    name: "Maria",
    image: "/images/t-maria.jpg",
    quote:
      "Surf lessons tailored to our level, calming yoga and a snorkeling trip we’ll never forget.",
  },
  {
    name: "Lucy",
    image: "/images/t-lucy-face.jpg",
    quote:
      "My custom package was perfect and so much fun. Thank you Rosa for being the best! Highly recommended!",
  },
];

export const travelSteps = [
  { title: "Pickup in Bali", text: "We collect you from the airport or your hotel. Included in every package." },
  { title: "Sanur Harbour", text: "Fast boats leave from Jl. Pantai Matahari Terbit." },
  { title: "30–40 min crossing", text: "Large, safe fast boats with qualified captains." },
  { title: "Arrive in Jungutbatu", text: "Boats land on Jungutbatu beach, where the retreat is based." },
];

export const travelTips = [
  "Wear suitable clothing and footwear",
  "Pre-book your boat",
  "Not every fast boat has a toilet",
  "Expect a wet landing on the beach",
];

export const facts = [
  {
    title: "Tropical Paradise",
    text: "15 km off Bali’s east coast, one of three Nusa Islands with Penida and Ceningan: clear turquoise water and white sand.",
  },
  {
    title: "Surfer’s Haven",
    text: "Breaks for every level, including famous Playgrounds and Lacerations.",
  },
  {
    title: "Diverse Marine Life",
    text: "Coral reefs, manta rays and tropical fish for snorkelers and divers.",
  },
];

/** Inclusions every package shares, shown once above the package cards. */
export const sharedIncludes = packages[0].includes.filter((item) =>
  packages.every((p) => p.includes.includes(item)),
);

const idr = new Intl.NumberFormat("id-ID");
export const formatPrice = (n: number) => `IDR ${idr.format(n)}`;
