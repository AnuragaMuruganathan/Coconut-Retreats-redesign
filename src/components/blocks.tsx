import Image from "next/image";
import Link from "next/link";
import { Check, Plus, Star } from "lucide-react";
import { formatPrice, sharedIncludes, site, testimonials, type Package } from "@/content/site";
import { Button } from "./ui";

/** Short image banner for inner pages: one title, one line. */
export function PageHero({
  image,
  title,
  text,
  position = "center",
}: {
  image: string;
  title: string;
  text: string;
  position?: string;
}) {
  return (
    <section className="relative isolate flex min-h-[44svh] items-end overflow-hidden text-cream md:min-h-[52svh]">
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brown/90 via-brown/45 to-brown/5" />
      <div className="mx-auto w-full max-w-[100rem] px-4 pb-10 md:px-6 md:pb-12">
        <h1 className="font-display text-5xl leading-[1.02] text-balance md:text-7xl">{title}</h1>
        <p className="mt-3 max-w-xl text-lg">{text}</p>
      </div>
    </section>
  );
}

/** What every package includes, listed once instead of on every card. */
export function SharedIncludes() {
  return (
    <div className="mb-4 bg-brown p-5 text-cream md:mb-6 md:flex md:items-center md:gap-8 md:p-6">
      <h3 className="shrink-0 font-display text-2xl md:text-3xl">Every package includes</h3>
      <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2 md:mt-0 md:flex md:flex-wrap">
        {sharedIncludes.map((item) => (
          <li key={item} className="flex gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PackageCard({ pkg }: { pkg: Package }) {
  const extras = pkg.includes.filter((item) => !sharedIncludes.includes(item));
  return (
    <article id={pkg.id} className="flex flex-col bg-cream text-brown">
      <div className="grid grid-cols-2 gap-1">
        {pkg.images.map((src) => (
          <div key={src} className="relative aspect-[3/2] overflow-hidden">
            <Image src={src} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="font-display text-3xl leading-tight">{pkg.title}</h3>
        <p className="mt-1">{pkg.tagline}</p>
        <p className="mt-4 flex flex-wrap items-baseline gap-x-2 border-y border-brown/20 py-3">
          <span className="text-sm">{pkg.nights} nights · from</span>
          <span className="whitespace-nowrap">
            <span className="font-display text-2xl">{formatPrice(pkg.price)}</span>
            <span className="text-sm"> per person</span>
          </span>
        </p>
        <p className="mt-4 text-sm font-bold">Plus</p>
        <ul className="mt-2 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
          {extras.map((item) => (
            <li key={item} className="flex gap-2">
              <Plus className="mt-1 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">
          Optional extras: {pkg.optional}. Additional fees apply.
        </p>
        <div className="mt-auto pt-5">
          <Button href={site.bookingUrl} className="w-full">
            Book this retreat
          </Button>
        </div>
      </div>
    </article>
  );
}

export function PackageTeaser({ pkg }: { pkg: Package }) {
  return (
    <Link href={`/retreats#${pkg.id}`} className="group flex bg-cream sm:flex-col">
      <div className="relative min-h-28 w-2/5 shrink-0 overflow-hidden sm:aspect-[4/3] sm:min-h-0 sm:w-auto">
        <Image
          src={pkg.images[0]}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 40vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-2xl leading-tight">{pkg.title}</h3>
        <p className="mt-auto pt-3 text-sm">
          {pkg.nights} nights · from <strong className="whitespace-nowrap">{formatPrice(pkg.price)}</strong>
        </p>
      </div>
    </Link>
  );
}

export function Testimonials() {
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
      {testimonials.map((t) => (
        <li key={t.name} className="flex w-[85%] shrink-0 snap-start flex-col bg-sand/60 p-5 sm:w-auto">
          <div className="flex items-center gap-3">
            <Image src={t.image} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
            <div>
              <p className="font-bold">{t.name}</p>
              <p className="flex text-gold-deep" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </p>
            </div>
          </div>
          <blockquote className="mt-3 leading-relaxed">“{t.quote}”</blockquote>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({
  title = "Your island escape starts here",
  image = "/images/meditation-beach.jpg",
  position = "center",
}: {
  title?: string;
  image?: string;
  position?: string;
}) {
  return (
    <section className="cta-band relative isolate overflow-hidden text-cream md:flex md:h-[var(--cta-h)] md:items-center">
      <Image src={image} alt="" fill sizes="100vw" className="-z-10 object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0 -z-10 bg-brown/60" />
      <div className="mx-auto flex w-full max-w-[100rem] flex-col items-start justify-between gap-6 px-4 py-8 md:flex-row md:items-center md:px-6 md:py-9">
        <h2 className="font-display text-4xl leading-tight text-balance md:text-5xl">{title}</h2>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button href={site.bookingUrl} variant="light">
            Book now
          </Button>
          <Button href={site.whatsapp} variant="outlineLight">
            WhatsApp us
          </Button>
        </div>
      </div>
    </section>
  );
}
