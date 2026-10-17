import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { packages, promos, retreatTypes, site } from "@/content/site";
import { Button, NewTabHint, Section, SectionTitle, TextLink } from "@/components/ui";
import { CtaBand, PackageTeaser, Testimonials } from "@/components/blocks";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[78svh] items-center justify-center overflow-hidden text-center text-cream md:min-h-[calc(100svh-4rem)]">
        <Image
          src="/images/hero-aerial.jpg"
          alt="Surfers paddling over turquoise reef off Nusa Lembongan"
          fill
          preload
          sizes="100vw"
          className="-z-10 object-cover"
        />
        {/* Darker centre keeps the headline readable over white surf foam */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(22_22_22/0.5)_0%,rgb(22_22_22/0.3)_55%,rgb(22_22_22/0.15)_100%)]" />
        <div className="px-4 py-16">
          <h1 className="ornate font-display text-[clamp(3.5rem,13vw,9.5rem)] leading-[0.92] uppercase drop-shadow-sm">
            Coconut <br />
            Retreats
          </h1>
          <p className="mt-5 font-display text-3xl text-balance md:text-5xl">{site.tagline}</p>
          <p className="mt-3 text-lg font-bold uppercase tracking-[0.2em] md:text-xl">{site.location}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={site.bookingUrl} variant="light" className="w-full max-w-xs sm:w-auto sm:min-w-56 md:min-h-13 md:text-base">
              Book now
            </Button>
            <Button href="/retreats" variant="outlineLight" className="w-full max-w-xs sm:w-auto sm:min-w-56 md:min-h-13 md:text-base">
              View retreats
            </Button>
          </div>
        </div>
      </section>

      {/* Promos */}
      <Section tone="sand">
        <SectionTitle>Promos & Offers</SectionTitle>
        <div className="grid gap-4 md:grid-cols-2">
          {promos.map((p) => (
            <article key={p.title} className="flex flex-col bg-cream">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={p.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-4 top-4 bg-cream px-3 py-1 text-[13px] font-bold uppercase tracking-[0.18em]">
                  {p.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="font-display text-3xl leading-tight">{p.title}</h3>
                <p className="mt-2">{p.text}</p>
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-4 text-sm font-bold uppercase tracking-[0.2em] underline decoration-1 underline-offset-[6px] transition-opacity duration-200 hover:opacity-70"
                >
                  {p.cta}
                  <NewTabHint />
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Retreat types */}
      <Section>
        <SectionTitle action={<TextLink href="/retreats">All retreats</TextLink>}>
          Authentic Island Retreats for Every Traveler
        </SectionTitle>
        <div className="grid gap-4 md:grid-cols-3">
          {retreatTypes.map((r) => (
            <Link
              key={r.title}
              href={r.href}
              className="group relative isolate flex aspect-[4/3] items-end overflow-hidden p-5 text-cream md:aspect-[4/5]"
            >
              <Image
                src={r.image}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="-z-10 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brown/85 via-brown/20 to-transparent" />
              <div>
                <h3 className="font-display text-4xl md:text-3xl lg:text-4xl">{r.title}</h3>
                <p className="mt-1 flex items-center gap-2">
                  {r.text}
                  <ArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Packages */}
      <Section tone="sand">
        <SectionTitle action={<TextLink href="/retreats#packages">Compare packages</TextLink>}>
          Retreat Packages
        </SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {packages.map((p) => (
            <PackageTeaser key={p.id} pkg={p} />
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <SectionTitle className="justify-center text-center">Testimonials</SectionTitle>
        <Testimonials />
      </Section>

      <CtaBand />
    </>
  );
}
