import Link from "next/link";

export function LogoMark({ size = 24, light = false }: { size?: number; light?: boolean }) {
  return (
    <svg width={size} height={Math.round((size * 178) / 158)} viewBox="0 0 158 178" aria-hidden="true" style={{ display: "block" }}>
      <defs>
        <linearGradient id={light ? "lmL" : "lmD"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light ? "#f3e6d6" : "#c39563"} />
          <stop offset="1" stopColor={light ? "#a8743f" : "#6d4426"} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="37" height="38" fill={`url(#${light ? "lmL" : "lmD"})`} />
      <polygon points="0,48 37,48 37,110 127,2 158,22 34,178 0,148" fill={`url(#${light ? "lmL" : "lmD"})`} />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Immovation Startseite" className="inline-flex items-center gap-3">
      <LogoMark size={26} light={light} />
      <span className="flex flex-col leading-none">
        <span className="display text-[22px]" style={{ letterSpacing: "-0.03em" }}>Immovation</span>
        <span className="mt-[3px] text-[9.5px] font-semibold uppercase tracking-[0.22em] opacity-60">GmbH i. G.</span>
      </span>
    </Link>
  );
}
