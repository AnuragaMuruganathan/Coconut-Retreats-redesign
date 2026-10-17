/** Circled WhatsApp glyph matching the original outlined social icons. */
export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none" stroke="currentColor">
      <circle cx="24" cy="24" r="21.5" strokeWidth="2.5" />
      <path
        strokeWidth="2.2"
        strokeLinejoin="round"
        d="M14 34l1.6-5.2A10.4 10.4 0 1 1 19.4 32.6Z"
      />
      <path
        fill="currentColor"
        stroke="none"
        d="M20.3 18.6c.3-.6.6-.6.9-.6h.7c.2 0 .5 0 .7.6l1 2.3c.1.3 0 .6-.2.8l-.6.7c-.2.2-.2.4 0 .7.7 1.1 1.7 2.1 2.9 2.7.3.1.5.1.7-.1l.7-.9c.2-.3.5-.3.8-.2l2.2 1.1c.3.1.5.3.4.7-.1.9-.9 1.9-1.9 2-1 .2-2.3-.1-4.1-1-2.6-1.3-4.3-4-4.5-4.4-.4-.6-1-2-.6-3.3.2-.5.5-.9.9-1.1Z"
      />
    </svg>
  );
}
