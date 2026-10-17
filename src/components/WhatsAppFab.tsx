import { site } from "@/content/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Mobile-only quick contact: most retreat enquiries arrive on WhatsApp. */
export function WhatsAppFab() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in new tab)"
      className="fixed right-4 z-40 flex size-14 items-center justify-center rounded-full bg-brown text-cream shadow-lg shadow-ink/20 transition-colors duration-200 hover:bg-brown-deep lg:hidden"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <WhatsAppIcon className="size-9" />
    </a>
  );
}
