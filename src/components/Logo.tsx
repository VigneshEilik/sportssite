import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="svlg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF5B24" />
          <stop offset="1" stopColor="#C6FF35" />
        </linearGradient>
      </defs>
      <path d="M6 10 L30 4 L42 14 L38 38 L14 44 L4 32 Z" fill="url(#svlg)" />
      <path d="M17 18 Q17 14 22 14 H28 M17 18 Q17 23 22 23 H25 Q30 23 30 28 Q30 33 25 33 H17" stroke="#080808" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="SV SPORTS home">
      <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[-12deg]" />
      <span className={`display text-2xl tracking-wide ${dark ? "text-ink" : "text-white"}`}>
        SV<span className="text-flame">.</span>SPORTS
      </span>
    </Link>
  );
}
