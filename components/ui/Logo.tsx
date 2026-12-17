import Link from "next/link";

export function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round((size * 178) / 158)} viewBox="0 0 158 178" aria-hidden="true" style={{ display: "block" }}>
      <defs>
        <linearGradient id="lm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ecd2b5" />
          <stop offset="0.55" stopColor="#c8935f" />
          <stop offset="1" stopColor="#8d5b34" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="37" height="38" fill="url(#lm)" />
      <polygon points="0,48 37,48 37,110 127,2 158,22 34,178 0,148" fill="url(#lm)" />
    </svg>
  );
}

export default function Logo({ size = 22 }: { size?: number }) {
  return (
    <Link href="/" aria-label="Immovation Startseite" className="inline-flex items-center gap-2.5 display" style={{ fontSize: size, letterSpacing: "-0.045em", lineHeight: 1 }}>
      <LogoMark size={Math.round(size * 1.05)} />
      immovation
    </Link>
  );
}
