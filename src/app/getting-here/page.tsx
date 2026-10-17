import type { Metadata } from "next";
import { Car, Check, MapPin, Anchor, Ship } from "lucide-react";
import { facts, site, travelSteps, travelTips } from "@/content/site";
import { Button, Section, SectionTitle } from "@/components/ui";
import { PageHero } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Getting Here",
  description: "How to reach Nusa Lembongan by fast boat from Sanur, plus travel tips and island facts.",
  openGraph: { images: ["/images/lembongan-beach.jpg"] },
};

const stepIcons = [Car, Anchor, Ship, MapPin];

export default function GettingHerePage() {
  return (
    <>
      <PageHero
        image="/images/lembongan-beach.jpg"
        title="How to Get to Nusa Lembongan"
        text="A short fast-boat ride from Bali to your island retreat."
        position="center 42%"
      />

      {/* Route */}
      <Section tone="sand">
        <SectionTitle
          action={
            <Button href={site.harbourMapsUrl} variant="outline">
              Sanur Harbour in Maps
            </Button>
          }
        >
          By Fast Boat
        </SectionTitle>
        <ol className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {travelSteps.map((s, i) => {
            const Icon = stepIcons[i];
            return (
              <li key={s.title} className="relative flex gap-4 bg-cream p-5 sm:block">
                <span className="absolute right-4 top-3 font-display text-5xl text-brown/20" aria-hidden="true">
                  {i + 1}
                </span>
                <Icon className="size-8 shrink-0 text-brown" aria-hidden="true" />
                <div className="pr-8 sm:pr-0">
                  <h3 className="font-bold text-lg sm:mt-4">{s.title}</h3>
                  <p className="mt-1 text-sm">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-4 bg-brown p-5 text-cream md:flex md:items-center md:gap-10 md:p-6">
          <h2 className="shrink-0 font-display text-3xl">Travel Tips</h2>
          <ul className="mt-3 flex flex-col gap-x-10 gap-y-2 md:mt-0 md:flex-row md:flex-wrap">
            {travelTips.map((t) => (
              <li key={t} className="flex items-center gap-3">
                <Check className="size-5 shrink-0 text-gold" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Facts */}
      <Section>
        <SectionTitle>Facts About Nusa Lembongan</SectionTitle>
        <div className="grid gap-4 md:grid-cols-3">
          {facts.map((f) => (
            <article key={f.title} className="bg-sand/60 p-5 md:p-6">
              <h3 className="text-lg font-bold">{f.title}</h3>
              <p className="mt-2 leading-relaxed">{f.text}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
