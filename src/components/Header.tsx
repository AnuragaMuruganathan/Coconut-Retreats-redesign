"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { Wordmark } from "./Logo";
import { NewTabHint } from "./ui";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // While the mobile menu is open: Escape closes it and the page behind stops scrolling.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-brown/10 bg-cream/95 text-brown backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[100rem] items-center justify-between px-4 md:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="Coconut Retreats home" onClick={close} className="justify-self-start">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-bold uppercase tracking-[0.18em] underline-offset-[6px] transition-opacity duration-200 hover:opacity-70 ${
                  active ? "underline decoration-1" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden justify-self-end lg:block">
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center bg-brown px-5 text-sm font-bold uppercase tracking-[0.2em] text-cream transition-colors duration-200 hover:bg-brown-deep"
          >
            Book now
            <NewTabHint />
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <>
          {/* Tapping the dimmed page closes the menu. Absolute, not fixed: the header's
              backdrop-filter makes it the containing block for fixed children. */}
          <div
            className="absolute inset-x-0 top-full h-[100svh] bg-ink/40 lg:hidden"
            aria-hidden="true"
            onClick={close}
          />
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full overscroll-contain border-t border-brown/10 bg-cream shadow-lg lg:hidden"
          >
            <ul className="mx-auto flex max-w-[100rem] flex-col px-4 py-2">
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={close}
                      className={`flex min-h-12 items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] ${
                        active ? "underline decoration-1 underline-offset-[6px]" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li className="py-3">
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-center bg-brown text-sm font-bold uppercase tracking-[0.2em] text-cream"
                >
                  Book now
                  <NewTabHint />
                </a>
              </li>
            </ul>
          </nav>
        </>
      )}
    </header>
  );
}
