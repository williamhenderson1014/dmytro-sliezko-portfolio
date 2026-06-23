import Image from "next/image";
import { about, site } from "@/data/content";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Stagger } from "@/components/Stagger";
import { CountUp } from "@/components/CountUp";
import { ArrowRightIcon } from "@/components/icons";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Engineer, end to end">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16">
        {/* Portrait */}
        <Reveal>
          <div className="relative mx-auto w-full max-w-xs lg:sticky lg:top-28 lg:mx-0 lg:max-w-none">
            {/* Soft glow */}
            <div className="absolute -inset-6 -z-10 rounded-[5rem_1.5rem_5rem_1.5rem] bg-gradient-to-br from-[var(--accent)]/22 to-[var(--accent-2)]/12 blur-3xl" />
            {/* Luminous gradient frame */}
            <div className="group relative rounded-[5rem_1.5rem_5rem_1.5rem] bg-gradient-to-br from-[var(--accent)]/70 via-white/10 to-[var(--accent-2)]/70 p-px">
              <div className="overflow-hidden rounded-[5rem_1.5rem_5rem_1.5rem]">
                <div className="relative aspect-[615/701]">
                  <Image
                    src={site.avatar}
                    alt={site.name}
                    fill
                    sizes="(max-width: 1024px) 20rem, 30vw"
                    className="object-cover object-top grayscale transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  {/* Caption */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-white/85">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                      Remote · Worldwide
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <div>
          {/* Lead */}
          <Stagger step={90}>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent-2)]">
              / profile
            </p>
            <p className="mt-5 font-heading text-2xl leading-snug text-[var(--foreground)] sm:text-[1.75rem]">
              {about.paragraphs[0]}
            </p>
            {about.paragraphs.slice(1).map((p, i) => (
              <p key={i} className="mt-4 leading-relaxed text-[var(--muted)]">
                {p}
              </p>
            ))}
          </Stagger>

          {/* How I work — numbered manifesto */}
          <Reveal className="mt-12 block">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent-2)]">
              / how I work
            </p>
          </Reveal>
          <Stagger as="ul" step={90} className="mt-5 border-t border-white/10">
            {about.approach.map((a, i) => (
              <li
                key={a}
                className="group flex items-center gap-4 border-b border-white/10 py-4 transition-colors hover:bg-white/[0.02]"
              >
                <span className="font-mono text-xs tabular-nums text-[var(--muted)]/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[var(--foreground)]/90 transition-transform duration-300 group-hover:translate-x-1">
                  {a}
                </span>
                <ArrowRightIcon
                  width={16}
                  height={16}
                  className="ml-auto text-[var(--accent-2)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </li>
            ))}
          </Stagger>

          {/* Stats — animated serif numerals */}
          <Stagger step={120} className="mt-12 grid grid-cols-3 divide-x divide-white/10">
            {about.stats.map((s) => {
              const m = s.value.match(/(\d+)(.*)/);
              const num = m ? parseInt(m[1], 10) : 0;
              const suffix = m ? m[2] : "";
              return (
                <div key={s.label} className="px-4 first:pl-0">
                  <div className="font-heading text-4xl font-semibold gradient-text sm:text-5xl">
                    <CountUp value={num} suffix={suffix} />
                  </div>
                  <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                    {s.label}
                  </div>
                </div>
              );
            })}
          </Stagger>
        </div>
      </div>
    </Section>
  );
}
