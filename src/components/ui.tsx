import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Tone = "cream" | "sand" | "linen" | "brown";

const tones: Record<Tone, string> = {
  cream: "bg-cream text-brown",
  sand: "bg-sand text-brown",
  linen: "bg-linen text-brown",
  brown: "bg-brown text-cream",
};

/** One spacing token for every section: keeps the vertical rhythm tight and even. */
export function Section({
  tone = "cream",
  className = "",
  children,
  ...rest
}: { tone?: Tone } & ComponentProps<"section">) {
  return (
    <section className={`${tones[tone]} py-12 md:py-16 ${className}`} {...rest}>
      <div className="mx-auto w-full max-w-[100rem] px-4 md:px-6">{children}</div>
    </section>
  );
}

export function SectionTitle({
  children,
  action,
  className = "",
}: {
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 md:mb-8 ${className}`}>
      <h2 className="font-display text-4xl leading-[1.05] text-balance md:text-5xl">{children}</h2>
      {action}
    </div>
  );
}

const btn =
  "inline-flex min-h-11 items-center justify-center gap-2 px-6 font-sans text-sm font-bold uppercase tracking-[0.2em] transition-colors duration-200 cursor-pointer";

const variants = {
  solid: "bg-brown text-cream hover:bg-brown-deep",
  light: "bg-cream text-brown hover:bg-sand",
  outline: "border border-current hover:bg-brown hover:text-cream hover:border-brown",
  outlineLight: "border border-cream text-cream hover:bg-cream hover:text-brown",
};

export function Button({
  href,
  variant = "solid",
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
}) {
  const cls = `${btn} ${variants[variant]} ${className}`;
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <NewTabHint />
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center font-sans text-sm font-bold uppercase tracking-[0.2em] underline decoration-1 underline-offset-[6px] transition-opacity duration-200 hover:opacity-70"
    >
      {children}
    </Link>
  );
}

/** Screen-reader note for links that open outside the site. */
export function NewTabHint() {
  return <span className="sr-only"> (opens in new tab)</span>;
}

export function MaskIcon({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`mask-icon inline-block ${className}`}
      style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }}
    />
  );
}
