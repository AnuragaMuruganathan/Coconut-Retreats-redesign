import type { Metadata } from "next";
import { CalendarCheck, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { Button, MaskIcon, NewTabHint, Section } from "@/components/ui";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book your retreat or get in touch with Coconut Retreats in Jungutbatu, Nusa Lembongan.",
  openGraph: { images: ["/images/surf-group.jpg"] },
};

const channels = [
  {
    icon: <CalendarCheck className="size-7" aria-hidden="true" />,
    title: "Book Online",
    text: "Send your dates through our booking form.",
    href: site.bookingUrl,
    cta: "Open form",
  },
  {
    icon: <WhatsAppIcon className="size-7" />,
    title: "WhatsApp",
    text: "Message us with any question.",
    href: site.whatsapp,
    cta: "Chat now",
  },
  {
    icon: <MaskIcon src="/icons/instagram.svg" className="size-7" />,
    title: "Instagram",
    text: "Photos from the island and our retreats.",
    href: site.instagram,
    cta: "Follow",
  },
  {
    icon: <MaskIcon src="/icons/facebook.svg" className="size-7" />,
    title: "Facebook",
    text: "News and offers from the island.",
    href: site.facebook,
    cta: "Visit",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="grid bg-brown text-cream lg:grid-cols-2">
        <div className="flex flex-col justify-center px-4 py-12 md:px-12 md:py-16 lg:pl-[max(1.5rem,calc((100vw-100rem)/2+1.5rem))]">
          <h1 className="font-display text-5xl leading-[1.02] md:text-7xl">Contact & Booking</h1>
          <p className="mt-3 text-lg text-cream/90">Tell us your dates and we&apos;ll plan the rest.</p>
          <ul className="mt-8 grid gap-4 text-lg">
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:underline underline-offset-4">
                <MapPin className="mt-1 size-5 shrink-0" aria-hidden="true" />
                <span>
                  {site.name}
                  <br />
                  <span className="text-cream/85">{site.address.join(", ")}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="flex min-h-11 items-center gap-3 hover:underline underline-offset-4">
                <Phone className="size-5 shrink-0" aria-hidden="true" />
                {site.phone}
              </a>
            </li>
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={site.bookingUrl} variant="light">
              Book now
            </Button>
            <Button href={site.mapsUrl} variant="outlineLight">
              Get directions
            </Button>
          </div>
        </div>
        <iframe
          title="Map of Coconut Retreats, Jungutbatu, Nusa Lembongan"
          src={site.mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[360px] w-full border-0 lg:h-full lg:min-h-[520px]"
        />
      </section>

      <Section tone="sand">
        <ul className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {channels.map((c) => (
            <li key={c.title}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col bg-cream p-5 transition-colors duration-200 hover:bg-brown hover:text-cream"
              >
                {c.icon}
                <h2 className="mt-4 font-display text-3xl">{c.title}</h2>
                <p className="mt-1 text-sm">{c.text}</p>
                <span className="mt-auto self-start pt-4 text-sm font-bold uppercase tracking-[0.2em] underline underline-offset-[6px]">
                  {c.cta}
                </span>
                <NewTabHint />
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
