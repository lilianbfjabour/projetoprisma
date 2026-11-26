import { useEffect, useRef, type ReactNode } from "react";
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

/** Prism: a white beam enters a triangle and leaves split into thin spectrum rays. */
export const PrismRefraction = ({ className }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 420 260" fill="none" className={className}>
    <line x1="0" y1="150" x2="148" y2="122" stroke="hsl(var(--foreground))" strokeWidth="2" />
    {["spec-1", "spec-2", "spec-3", "spec-4"].map((c, i) => (
      <line key={c} x1="232" y1={128 + i * 4} x2="420" y2={96 + i * 34} stroke={`hsl(var(--${c}))`} strokeWidth="3" />
    ))}
    <path d="M190 40 L270 190 L110 190 Z" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinejoin="round" fill="hsl(var(--card) / 0.6)" />
    <line x1="148" y1="122" x2="232" y2="134" stroke="hsl(var(--foreground) / 0.35)" strokeWidth="1.5" />
  </svg>
);
