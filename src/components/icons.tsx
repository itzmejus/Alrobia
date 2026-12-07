import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function Bean(props: P) {
  return (
    <svg viewBox="0 0 24 32" {...props}>
      <ellipse cx="12" cy="16" rx="10" ry="14" fill="currentColor" />
      <path d="M12 3c-4 5 4 9 0 13s4 9 0 13" stroke="rgba(0,0,0,.35)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// Directional arrows mirror automatically on right-to-left pages.
export function Arrow({ className = "", ...props }: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.5} {...props} className={`rtl:-scale-x-100 ${className}`}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight({ className = "", ...props }: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.5} {...props} className={`rtl:-scale-x-100 ${className}`}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function Pin(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.5} {...props}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function Instagram(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.5} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </svg>
  );
}

export function TikTok(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.5} {...props}>
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.4 2.6 2.3 4.5 5 4.8" />
    </svg>
  );
}

export function Facebook(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.5} {...props}>
      <path d="M15 3h-2a4 4 0 0 0-4 4v3H7v3.5h2V21h3.5v-7.5H15l.5-3.5h-3V7.5c0-.6.4-1 1-1H15Z" />
    </svg>
  );
}
