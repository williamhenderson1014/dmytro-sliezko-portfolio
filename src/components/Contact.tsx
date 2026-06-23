import { site, socials, availability } from "@/data/content";
import { iconMap, ArrowUpRightIcon, ArrowRightIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { Stagger } from "@/components/Stagger";

export function Contact() {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Project inquiry")}`;

  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-8 sm:p-14">
            {/* Glow */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-64 opacity-70"
              style={{
                background:
                  "radial-gradient(60% 100% at 50% 0%, rgba(99,102,241,0.18), transparent 70%)",
              }}
            />

            <Stagger className="relative" step={100}>
              {/* Status */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                  </span>
                  {availability.status}
                </span>
                <span className="h-1 w-1 rounded-full bg-[var(--muted)]/40" />
                <span>{availability.response}</span>
              </div>

              {/* Oversized CTA = email link */}
              <a href={mailto} className="group mt-7 block w-fit">
                <h2 className="font-heading text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[0.95] tracking-tight">
                  Let&apos;s build
                  <br />
                  <span className="inline-flex items-center gap-4">
                    something
                    <ArrowRightIcon
                      width={52}
                      height={52}
                      className="text-[var(--accent-2)] transition-transform duration-300 group-hover:translate-x-3 sm:h-16 sm:w-16"
                    />
                  </span>
                </h2>
              </a>

              <p className="mt-6 max-w-md leading-relaxed text-[var(--muted)]">
                Have a project in mind or want to discuss an idea? Pick whichever channel suits you —
                I usually reply within a day.
              </p>

              {/* Channel cards */}
              <Stagger className="mt-10 grid gap-3 sm:grid-cols-2" step={70}>
                {socials.map((s) => {
                  const Icon = iconMap[s.icon];
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.icon === "mail" ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-all hover:border-[var(--accent)]/40 hover:bg-white/[0.05]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-[var(--muted)] transition-colors group-hover:border-[var(--accent)]/40 group-hover:text-[var(--accent-2)]">
                        <Icon width={18} height={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                          {s.label}
                        </span>
                        <span className="block truncate text-[var(--foreground)]">{s.handle}</span>
                      </span>
                      <ArrowUpRightIcon
                        width={18}
                        height={18}
                        className="ml-auto shrink-0 -translate-x-1 text-[var(--muted)] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-[var(--foreground)] group-hover:opacity-100"
                      />
                    </a>
                  );
                })}
              </Stagger>
            </Stagger>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
