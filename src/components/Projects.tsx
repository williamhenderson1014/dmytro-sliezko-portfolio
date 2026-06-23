import Image from "next/image";
import { projects } from "@/data/content";
import { Reveal } from "@/components/Reveal";
import { Stagger } from "@/components/Stagger";
import { CheckIcon, ArrowUpRightIcon } from "@/components/icons";

const total = projects.length;

function domainOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent-2)]">
            Selected Work
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Projects I&apos;ve built
          </h2>
        </Reveal>

        <div className="mt-16 space-y-20 sm:space-y-28">
          {projects.map((p, i) => {
            const flipped = i % 2 === 1;
            return (
                <article key={p.name} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                  {/* Screenshot in browser frame */}
                  <Reveal className={flipped ? "lg:order-2" : undefined}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${p.name}`}
                    className="group block overflow-hidden rounded-2xl border border-white/10 transition-colors hover:border-[var(--accent)]/40"
                  >
                    <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                      <span className="flex gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                      </span>
                      <span className="ml-2 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-xs text-[var(--muted)]">
                        {domainOf(p.url)}
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      {p.image && (
                        <Image
                          src={p.image}
                          alt={`${p.name} screenshot`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      )}
                    </div>
                  </a>
                  </Reveal>

                  {/* Details */}
                  <Stagger step={80} className={flipped ? "lg:order-1" : undefined}>
                    <div className="flex items-center gap-3 font-mono text-xs">
                      <span className="text-[var(--accent-2)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[var(--muted)]/40">/ {String(total).padStart(2, "0")}</span>
                      <span className="h-1 w-1 rounded-full bg-[var(--muted)]/40" />
                      <span className="uppercase tracking-[0.18em] text-[var(--muted)]">
                        {p.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                      {p.name}
                    </h3>

                    <p className="mt-4 leading-relaxed text-[var(--muted)]">{p.description}</p>

                    <ul className="mt-6 space-y-2.5">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3 text-sm">
                          <CheckIcon
                            width={16}
                            height={16}
                            className="mt-0.5 shrink-0 text-[var(--accent-2)]"
                          />
                          <span className="text-[var(--foreground)]/85">{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-[var(--muted)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex items-center gap-6">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-3 text-sm font-medium"
                      >
                        Visit site
                        <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/20 transition-colors duration-300 group-hover:border-[var(--foreground)]">
                          <span className="absolute inset-0 scale-0 rounded-full bg-[var(--foreground)] transition-transform duration-300 ease-out group-hover:scale-100" />
                          <ArrowUpRightIcon
                            width={18}
                            height={18}
                            className="relative z-10 text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--background)]"
                          />
                        </span>
                      </a>
                      <span className="font-mono text-xs text-[var(--muted)]">
                        {p.role}
                      </span>
                    </div>
                  </Stagger>
                </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
