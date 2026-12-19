import { cn } from "@/lib/utils";

/* The Aceraa "A": a solid A whose crossbar is a rising swoosh.
   Drawn as SVG so it stays sharp and inherits colour. */
export function AMark({ className, title = "Aceraa" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("size-6", className)} role="img" aria-label={title}>
      <mask id="a-counter">
        <rect width="100" height="100" fill="#fff" />
        <path d="M49.5 29 L59.6 51.2 L80 42.6 L80.9 45 Q52 58.5 26.8 81.5 Z" fill="#000" />
      </mask>
      <path
        mask="url(#a-counter)"
        fill="currentColor"
        d="M42.5 0 H56 Q59.5 0 61 3.2 L99.2 90.4 Q101.4 100 94 100 H86.6 Q83.4 100 82 97 L65.8 64.8 Q46.5 74.5 32.6 96.6 Q30.4 100 26.5 100 H6.2 Q-1.4 100 1 92.4 L38 3.2 Q39.4 0 42.5 0 Z"
      />
    </svg>
  );
}

/* Wordmark: the first letter set in italic serif, the rest condensed,
   echoing the brand logotype. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline leading-none", className)} role="img" aria-label="Aceraa">
      <span aria-hidden className="font-serif text-[1.18em] italic">
        A
      </span>
      <span aria-hidden className="display tracking-[0.02em] uppercase">
        ceraa
      </span>
    </span>
  );
}
