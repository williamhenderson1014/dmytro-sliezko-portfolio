import {
  siNextdotjs,
  siReact,
  siNodedotjs,
  siTypescript,
  siPython,
  siGraphql,
  siShopify,
  siSwift,
  siKotlin,
  siDocker,
  siPostgresql,
  siRedis,
  siTailwindcss,
  siStripe,
} from "simple-icons";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { SparkleIcon } from "@/components/icons";

type SimpleIcon = { title: string; hex: string; path: string };
type Tech = { label: string; path: string; color: string };

const t = (icon: SimpleIcon, label?: string): Tech => ({
  label: label ?? icon.title,
  path: icon.path,
  // Pure-black brand marks are invisible on a dark bg — show them white.
  color: icon.hex.toLowerCase() === "000000" ? "ffffff" : icon.hex,
});

const innerRing: Tech[] = [
  t(siNextdotjs),
  t(siReact),
  t(siNodedotjs),
  t(siTypescript),
  t(siPython),
  t(siGraphql),
];
const outerRing: Tech[] = [
  t(siShopify),
  t(siSwift),
  t(siKotlin),
  t(siDocker),
  t(siPostgresql),
  t(siRedis),
  t(siTailwindcss, "Tailwind"),
  t(siStripe),
];

function Ring({
  items,
  radius,
  spin,
  duration,
}: {
  items: Tech[];
  radius: number;
  spin: "orbit" | "orbit-rev";
  duration: number;
}) {
  const counter = spin === "orbit" ? "orbit-rev" : "orbit";
  return (
    <div
      className="orbit-anim absolute inset-0"
      style={{ animation: `${spin} ${duration}s linear infinite` }}
    >
      {items.map((tech, i) => {
        const a = ((Math.PI * 2) / items.length) * i - Math.PI / 2;
        const x = 50 + radius * Math.cos(a);
        const y = 50 + radius * Math.sin(a);
        return (
          <div
            key={tech.label}
            className="absolute"
            style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
          >
            <span
              className="orbit-anim group inline-flex items-center gap-2 rounded-full border border-white/10 bg-[var(--surface)]/80 px-3 py-1.5 text-[11px] shadow-lg shadow-black/20 backdrop-blur transition-all hover:scale-110 hover:border-[var(--brand)]/60 hover:bg-[var(--surface)] sm:text-xs"
              style={
                {
                  animation: `${counter} ${duration}s linear infinite`,
                  "--brand": `#${tech.color}`,
                } as React.CSSProperties
              }
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
                className="h-3.5 w-3.5 shrink-0 text-[var(--foreground)]/70 transition-colors duration-300 group-hover:text-[var(--brand)]"
              >
                <path d={tech.path} />
              </svg>
              <span className="whitespace-nowrap text-[var(--foreground)]/90">{tech.label}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Expertise" title="What I work with">
      <Reveal>
        <div className="orbit-stage relative mx-auto aspect-square w-full max-w-[34rem]">
          {/* Backdrop glow */}
          <div className="absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.12),transparent_65%)]" />

          {/* Gradient dashed orbital paths */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="orbit-stroke" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <circle
              className="orbit-anim"
              style={{ transformOrigin: "50% 50%", animation: "orbit 90s linear infinite" }}
              cx="50"
              cy="50"
              r="22"
              stroke="url(#orbit-stroke)"
              strokeWidth="0.3"
              strokeDasharray="0.8 2.6"
            />
            <circle
              className="orbit-anim"
              style={{ transformOrigin: "50% 50%", animation: "orbit-rev 120s linear infinite" }}
              cx="50"
              cy="50"
              r="40"
              stroke="url(#orbit-stroke)"
              strokeWidth="0.3"
              strokeDasharray="0.6 3"
            />
          </svg>

          {/* Center core */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="absolute -inset-7 -z-10 rounded-full bg-gradient-to-br from-[var(--accent)]/35 to-[var(--accent-2)]/20 blur-2xl" />
            <div className="rounded-full bg-gradient-to-br from-[var(--accent)]/70 via-white/10 to-[var(--accent-2)]/70 p-px">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--background)]/85 backdrop-blur">
                <SparkleIcon
                  width={28}
                  height={28}
                  className="drop-shadow-[0_0_10px_rgba(99,102,241,0.6)]"
                />
              </div>
            </div>
          </div>

          {/* Orbiting tech */}
          <Ring items={innerRing} radius={22} spin="orbit" duration={52} />
          <Ring items={outerRing} radius={40} spin="orbit-rev" duration={74} />
        </div>
      </Reveal>

      <p className="mt-8 text-center font-mono text-xs text-[var(--muted)]/70">
        hover to pause · {innerRing.length + outerRing.length} core technologies
      </p>
    </Section>
  );
}
