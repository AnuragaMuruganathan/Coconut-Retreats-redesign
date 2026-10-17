import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { nav, site } from "@/content/site";
import { Badge } from "./Logo";
import { IslandCircleForm } from "./IslandCircleForm";
import { MaskIcon } from "./ui";
import { WhatsAppIcon } from "./WhatsAppIcon";

const social = [
  {
    href: site.instagram,
    label: "Instagram",
    icon: <MaskIcon src="/icons/instagram.svg" className="size-9" />,
  },
  {
    href: site.facebook,
    label: "Facebook",
    icon: <MaskIcon src="/icons/facebook.svg" className="size-9" />,
  },
  {
    href: site.whatsapp,
    label: "WhatsApp",
    icon: <WhatsAppIcon className="size-9" />,
  },
];

const plan = [
  { href: site.bookingUrl, label: "Book a Retreat" },
  { href: "/retreats#packages", label: "Holiday Packages" },
  { href: "/getting-here", label: "Travel Tips" },
  { href: site.mapsUrl, label: "Get Directions" },
];

const contact = [
  { href: site.mapsUrl, icon: MapPin, lines: site.address },
  { href: site.phoneHref, icon: Phone, lines: [site.phone] },
  { href: site.whatsapp, icon: MessageCircle, lines: ["Chat on WhatsApp"] },
];

const external = (href: string) => href.startsWith("http");

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  const cls =
    "inline-flex min-h-11 items-center whitespace-nowrap 2xl:text-lg transition-opacity duration-200 hover:opacity-70 lg:min-h-9";
  return external(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-3 text-sm font-bold uppercase tracking-[0.3em] after:mt-3 after:block after:h-px after:w-10 after:bg-cream/70">
      {children}
    </h2>
  );
}

/** Hand-drawn leaf sprig, used as the tagline flourish and as faint corner foliage. */
function Sprig({ className = "" }: { className?: string }) {
  const leaf = "M0 0C7-10 7-27 0-38C-7-27-7-10 0 0Z";
  const leaves: [number, number, number][] = [
    [30, 140, -18],
    [38, 128, 78],
    [44, 112, -14],
    [54, 100, 80],
    [58, 82, -10],
    [70, 72, 82],
    [74, 54, -4],
    [86, 46, 84],
    [96, 30, 34],
  ];
  return (
    <svg
      viewBox="0 0 120 160"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path
        d="M18 158C40 120 66 72 100 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {leaves.map(([x, y, r]) => (
        <path
          key={`${x}-${y}`}
          d={leaf}
          transform={`translate(${x} ${y}) rotate(${r})`}
        />
      ))}
    </svg>
  );
}

function Birds({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 70"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M150 10q6-6 12 0q6-6 12 0" />
      <path d="M118 34q8-8 16 0q8-8 16 0" />
      <path d="M10 46q5-5 10 0q5-5 10 0" />
      <path d="M58 60q6-6 12 0q6-6 12 0" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="site-footer relative isolate flex flex-col overflow-hidden bg-linen text-cream">
      {/* Landscape: tagline over soft hills, with the brown footer rising as a wave */}
      <div className="relative h-32 shrink-0 md:h-auto md:max-h-[19rem] md:min-h-32 md:flex-1 md:shrink">
        <svg
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d="M0 95C180 70 320 120 470 150 640 182 820 112 1010 118 1210 124 1320 58 1440 70V260H0Z"
            className="fill-sand/40"
          />
          <path
            d="M0 160C260 176 470 200 760 178 1010 158 1200 190 1440 172V260H0Z"
            className="fill-sand/60"
          />
          <path
            d="M0 214C250 188 520 150 820 160 1050 168 1160 178 1300 210 1380 228 1420 240 1440 246V261H0Z"
            className="fill-brown-deep"
          />
        </svg>

        <div className="relative mx-auto h-full max-w-[100rem] px-4 md:px-6">
          <div className="flex items-start gap-1 pt-3 text-brown md:pt-4">
            <p className="font-script -rotate-6 text-[1.75rem] leading-[1.05] md:text-[2.25rem]">
              More than a retreat,
              <br />
              <span className="pl-10 md:pl-16">a return to you.</span>
              <span
                aria-hidden="true"
                className="mt-2 ml-14 block h-0.5 w-28 rounded-full bg-brown/70 md:ml-20 md:w-36"
              />
            </p>
            <Sprig className="-mt-2 hidden h-20 w-16 shrink-0 sm:block text-brown/45 md:h-24 md:w-20" />
          </div>
          <Birds className="absolute top-6 right-[22%] hidden w-36 text-brown/40 md:block lg:top-8" />
        </div>
      </div>

      {/* Palms straddle the wave, fading into the brown */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[2%] flex items-start md:right-[4%]"
      >
        <MaskIcon
          src="/icons/palm.png"
          className="h-40 w-24 bg-linear-to-b from-sand to-sand/0 text-transparent md:h-64 md:w-36"
        />
        <MaskIcon
          src="/icons/palm.png"
          className="-ml-12 mt-20 h-48 w-28 max-md:hidden bg-linear-to-b from-sand/90 to-sand/0 text-transparent"
        />
      </div>

      <div className="relative flex flex-1 flex-col bg-brown-deep">
        <Sprig className="pointer-events-none absolute -bottom-6 -left-10 h-80 w-60 -rotate-12 text-cream/[0.05]" />
        <Sprig className="pointer-events-none absolute -right-8 bottom-10 h-72 w-56 scale-x-[-1] rotate-12 text-cream/[0.05]" />

        <div className="relative mx-auto grid w-full max-w-[100rem] flex-1 content-center grid-cols-2 gap-x-6 gap-y-8 px-4 pt-2 pb-8 xl:pb-6 sm:gap-x-10 md:px-6 xl:grid-cols-[1.4fr_auto_auto_auto_1.2fr] xl:gap-x-0 xl:pt-0">
          <div className="col-span-2 flex flex-col items-center gap-x-6 text-center xl:col-span-1 xl:flex-row xl:items-start xl:pr-6 2xl:pr-10 xl:text-left">
            <Badge className="text-cream" />
            <div className="flex flex-col items-center xl:items-start">
              <p className="mt-3 max-w-xs leading-relaxed text-cream/90 xl:mt-0 2xl:text-lg">
                A serene island retreat offering yoga, ocean adventures and
                soulful stays in Nusa Lembongan, Bali.
              </p>
              <ul className="mt-3 flex gap-1 xl:-ml-1.5">
                {social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} (opens in new tab)`}
                      className="flex size-11 items-center justify-center transition-opacity duration-200 hover:opacity-70"
                    >
                      {s.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <nav aria-label="Explore" className="xl:px-6 2xl:px-10">
            <Heading>Explore</Heading>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <FooterLink href={n.href}>{n.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav
            aria-label="Plan your trip"
            className="xl:border-l xl:border-cream/20 xl:px-6 2xl:px-10"
          >
            <Heading>Plan</Heading>
            <ul>
              {plan.map((n) => (
                <li key={n.label}>
                  <FooterLink href={n.href}>{n.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 sm:col-span-1 xl:border-l xl:border-cream/20 xl:px-6 2xl:px-10">
            <Heading>Contact</Heading>
            <ul className="space-y-2">
              {contact.map(({ href, icon: Icon, lines }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(external(href) && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="group flex items-center gap-4"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-cream/15 transition-colors duration-200 group-hover:bg-cream/25">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="leading-snug 2xl:text-lg group-hover:underline group-hover:underline-offset-4">
                      {lines.map((l, i) => (
                        <span key={l} className="block whitespace-nowrap">
                          {i === 0 ? (
                            l
                          ) : (
                            <span className="text-cream/85">{l}</span>
                          )}
                        </span>
                      ))}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 xl:border-l xl:border-cream/20 xl:pl-6 2xl:pl-10">
            <Heading>Join our island circle</Heading>
            <p className="max-w-sm leading-relaxed text-cream/90 2xl:text-lg">
              Get retreat updates, wellness tips and special offers.
            </p>
            <IslandCircleForm />
          </div>
        </div>

        <div className="relative border-t border-cream/20">
          <div className="mx-auto max-w-[100rem] px-4 py-4 text-center md:px-6">
            <p className="text-[13px] text-cream/80">
              © 2026 {site.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
