import type { Metadata } from "next";
import Image from "next/image";
import { Users, Waves, Award, Sparkles, HeartHandshake, Sun } from "lucide-react";
import { packages } from "@/content/site";
import { Section, SectionTitle } from "@/components/ui";
import { CtaBand, PackageCard, PageHero, SharedIncludes } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Retreats",
  description: "Surf, yoga and surf & yoga holiday packages on Nusa Lembongan, Bali. All year round.",
  openGraph: { images: ["/images/surf-boards-crew.jpg"] },
};

const surfPoints = [
  { icon: Waves, text: "First-timers to seasoned riders" },
  { icon: Award, text: "Experienced surf coaches" },
  { icon: Users, text: "A community of like-minded travelers" },
];

const yogaPoints = [
  { icon: Sun, text: "Classes for every level" },
  { icon: HeartHandshake, text: "Certified, caring instructors" },
  { icon: Sparkles, text: "Breathwork and mindfulness" },
];

function Points({ items }: { items: typeof surfPoints }) {
  return (
    <ul className="mt-6 grid gap-3">
      {items.map(({ icon: Icon, text }) => (
        <li key={text} className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brown text-cream">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          {text}
        </li>
      ))}
    </ul>
  );
}

export default function RetreatsPage() {
  return (
    <>
      <PageHero
        image="/images/surf-boards-crew.jpg"
        title="Our Retreats"
        text="Surf, yoga, or both. Every package is available all year round."
        position="center 30%"
      />

      {/* Surf */}
      <Section tone="sand" id="surf">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Fixed ratio so the large tile and the two stacked tiles always share one height */}
          <div className="grid aspect-[3/2] grid-cols-3 grid-rows-2 gap-2">
            <div className="relative col-span-2 row-span-2 overflow-hidden">
              <Image src="/images/surf-group.jpg" alt="Coconut Retreats surf group on the beach" fill sizes="(min-width: 768px) 33vw, 66vw" className="object-cover" />
            </div>
            <div className="relative overflow-hidden">
              <Image src="/images/coach.jpg" alt="Surf coach with a guest" fill sizes="(min-width: 768px) 17vw, 33vw" className="object-cover" />
            </div>
            <div className="relative overflow-hidden">
              <Image src="/images/boat-group.jpg" alt="Surf crew on a boat trip to the breaks" fill sizes="(min-width: 768px) 17vw, 33vw" className="object-cover" />
            </div>
          </div>
          <div>
            <SectionTitle className="!mb-4">Ride, Relax, Repeat</SectionTitle>
            <p className="text-lg">A custom surf experience built around you, on the breaks of Nusa Lembongan.</p>
            <Points items={surfPoints} />
          </div>
        </div>
      </Section>

      {/* Yoga */}
      <Section id="yoga">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="md:order-2 grid grid-cols-3 gap-2">
            {[
              ["/images/yoga-kids.jpg", "Parent and child yoga", "55% center"],
              ["/images/yoga-sound-bowl.jpg", "Sound bowl relaxation", "28% center"],
              ["/images/yoga-beach.jpg", "Beach yoga at sunrise", "62% center"],
            ].map(([src, alt, position]) => (
              <div key={src} className="relative aspect-[3/4] overflow-hidden">
                <Image src={src} alt={alt} fill sizes="(min-width: 768px) 17vw, 33vw" className="object-cover" style={{ objectPosition: position }} />
              </div>
            ))}
          </div>
          <div>
            <SectionTitle className="!mb-4">Embrace Serenity, Cultivate Balance</SectionTitle>
            <p className="text-lg">Yoga for everyone, with personal attention in a grounding island setting.</p>
            <Points items={yogaPoints} />
          </div>
        </div>
      </Section>

      {/* Packages */}
      <Section tone="sand" id="packages">
        <SectionTitle>Holiday Packages</SectionTitle>
        <SharedIncludes />
        <div className="grid gap-4 lg:grid-cols-2">
          {packages.map((p) => (
            <PackageCard key={p.id} pkg={p} />
          ))}
        </div>
      </Section>

      <CtaBand title="Want a custom package?" image="/images/hero-aerial.jpg" />
    </>
  );
}
