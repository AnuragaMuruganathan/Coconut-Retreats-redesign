import { MaskIcon } from "./ui";

/** Header wordmark: original palm illustration + display type. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <MaskIcon src="/icons/palm.png" className="h-9 w-5" />
      <span className="font-display text-2xl leading-none">Coconut Retreats</span>
    </span>
  );
}

/** Round badge logo recreated from the original footer mark. */
export function Badge({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex size-36 shrink-0 items-center justify-center ${className}`}>
      <MaskIcon src="/icons/circle.svg" className="absolute inset-0 h-full w-full" />
      <span className="relative flex flex-col items-center">
        <MaskIcon src="/icons/palm.png" className="h-12 w-7" />
        <span className="font-script -mt-1 text-[26px] leading-none">Coconut retreats</span>
        <span className="mt-1 text-[10px] font-bold tracking-[0.3em]">LEMBONGAN</span>
      </span>
    </span>
  );
}
