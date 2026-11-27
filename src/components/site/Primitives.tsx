import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Hand-drawn marker underline under a word. */
export const Marked = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={cn("relative inline-block whitespace-nowrap", className)}>
    <span className="relative z-10">{children}</span>
    <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none" className="absolute -bottom-2 left-[-4%] h-[0.45em] w-[108%] text-spec-3">
      <path d="M3 15 C 60 7, 120 19, 180 10 S 270 8, 297 13" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      <path d="M18 19 C 90 14, 170 21, 285 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".6" />
    </svg>
  </span>
);

/** Thin light arc leaving a prism — the only place the spectrum appears. */
export const SpectrumArc = ({ className }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 600 300" fill="none" className={className}>
    {["spec-1", "spec-2", "spec-3", "spec-4"].map((c, i) => (
      <path key={c} d={`M0 ${300 - i * 6} C 160 ${120 - i * 8}, 380 ${40 - i * 6}, 600 ${60 + i * 10}`}
        stroke={`hsl(var(--${c}))`} strokeWidth="1.5" opacity=".75" />
    ))}
  </svg>
);

export const SpectrumLine = ({ className }: { className?: string }) => (
  <div aria-hidden className={cn("flex h-[3px] w-24", className)}>
    <span className="flex-1 bg-spec-1" /><span className="flex-1 bg-spec-2" />
    <span className="flex-1 bg-spec-3" /><span className="flex-1 bg-spec-4" />
  </div>
);

export const PhotoPlaceholder = ({ label, className }: { label: string; className?: string }) => (
  <div role="img" aria-label={label}
    className={cn("flex items-end rounded-lg border border-dashed border-current/30 bg-current/5 p-4", className)}>
    <span className="label-caps text-xs opacity-60">Foto · {label}</span>
  </div>
);

export const Reveal = ({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" | "li" }) => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("is-visible"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <Tag ref={ref as any} className={cn("reveal", className)}>{children}</Tag>;
};

const SPECTRUM_STOPS = [
  { h: 262, s: 80, l: 78 },
  { h: 150, s: 55, l: 70 },
  { h: 48, s: 95, l: 68 },
  { h: 335, s: 80, l: 75 },
];

const spectrumAt = (t: number) => {
  const p = t * (SPECTRUM_STOPS.length - 1);
  const i = Math.min(Math.floor(p), SPECTRUM_STOPS.length - 2);
  const f = p - i;
  const a = SPECTRUM_STOPS[i];
  const b = SPECTRUM_STOPS[i + 1];
  return {
    h: a.h + (b.h - a.h) * f,
    s: a.s + (b.s - a.s) * f,
    l: a.l + (b.l - a.l) * f,
  };
};

const RAYS = Array.from({ length: 46 }, (_, i) => {
  const t = i / 45;
  const { h, s, l } = spectrumAt(t);
  const x0 = 10 + t * 9;
  const y0 = 151 - t * 5;
  const endY = 42 + t * 186;
  const cy = 126 + t * 52;
  return {
    d: `M${x0} ${y0} Q 208 ${cy}, 418 ${endY}`,
    color: `hsl(${h.toFixed(1)} ${s.toFixed(0)}% ${l.toFixed(0)}%)`,
  };
});

/** Light leaving a prism: a single beam fanning out into a soft spectrum. */
export const PrismRefraction = ({ className }: { className?: string }) => {
  const raw = useId();
  const uid = raw.replace(/[^a-zA-Z0-9_-]/g, "");
  const glow = `prism-glow-${uid}`;
  const core = `prism-core-${uid}`;
  const fade = `prism-fade-${uid}`;
  const mask = `prism-mask-${uid}`;
  return (
    <svg aria-hidden viewBox="0 0 420 260" fill="none" className={className}>
      <defs>
        <filter id={glow} x="-25%" y="-40%" width="150%" height="180%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <radialGradient id={core} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="0.45" stopColor="#fff" stopOpacity=".45" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        {/* the beam dissolves before the frame, so nothing is cut off in a hard line */}
        <linearGradient id={fade} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.08" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.86" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={mask}>
          <rect x="-40" y="-40" width="500" height="340" fill={`url(#${fade})`} />
        </mask>
      </defs>

      <g mask={`url(#${mask})`}>
        <g filter={`url(#${glow})`} opacity=".5">
          {RAYS.map((r, i) => (
            <path key={`glow-${i}`} d={r.d} stroke={r.color} strokeWidth="13" strokeLinecap="round" />
          ))}
        </g>

        <g>
          {RAYS.map((r, i) => (
            <path key={`ray-${i}`} d={r.d} stroke={r.color} strokeWidth="3" strokeLinecap="round" opacity=".85" />
          ))}
        </g>
      </g>

      <ellipse cx="16" cy="149" rx="30" ry="22" fill={`url(#${core})`} />
    </svg>
  );
};
