import { site, socials } from "@/data/content";
import { iconMap, ArrowRightIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

const parts = site.name.trim().split(" ");
const first = parts[0];
const last = parts.slice(1).join(" ");

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pt-28 pb-20"
    >
      {/* Tiny role meta */}
      <Reveal>
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
          <span className="h-px w-10 bg-[var(--muted)]/40" />
          {site.title}
        </p>
      </Reveal>

      {/* Enormous name — surname is outline so the sky shows through it */}
      <Reveal delay={80}>
        <h1 className="mt-10 font-heading font-bold uppercase leading-[0.8] tracking-tight text-[clamp(3.5rem,15vw,12rem)]">
          <span className="block [text-shadow:0_0_55px_rgba(120,140,255,0.28)]">{first}</span>
          <span className="block text-outline">
            {last}
            <span
              className="ml-1"
              style={{ WebkitTextStroke: "0", color: "var(--accent-2)" }}
            >
              .
            </span>
          </span>
        </h1>
      </Reveal>

      {/* Thin baseline: one line + actions */}
      <Reveal delay={160}>
        <div className="mt-14 flex flex-col gap-8 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-base leading-relaxed text-[var(--muted)]">
            {site.heroTagline}
          </p>

          <div className="flex items-center gap-7">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 text-base font-medium"
            >
              View work
              <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/20 transition-colors duration-300 group-hover:border-[var(--foreground)]">
                <span className="absolute inset-0 scale-0 rounded-full bg-[var(--foreground)] transition-transform duration-300 ease-out group-hover:scale-100" />
                <ArrowRightIcon
                  width={18}
                  height={18}
                  className="relative z-10 text-[var(--foreground)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[var(--background)]"
                />
              </span>
            </a>
            <div className="flex items-center gap-2">
              {socials.map((s) => {
                const Icon = iconMap[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.icon === "mail" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[var(--muted)] transition-all hover:border-[var(--accent)]/50 hover:text-[var(--foreground)]"
                  >
                    <Icon width={16} height={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
