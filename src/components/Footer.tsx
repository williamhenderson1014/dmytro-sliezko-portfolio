import { site, socials, availability } from "@/data/content";
import { iconMap, ArrowRightIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-8">
        {/* Top */}
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-5 max-w-xs leading-relaxed text-[var(--muted)]">
              {site.heroTagline}
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map((s) => {
                const Icon = iconMap[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.icon === "mail" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[var(--muted)] transition-all hover:border-[var(--accent)]/50 hover:text-[var(--foreground)]"
                  >
                    <Icon width={17} height={17} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigate */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-2)]">
              Navigate
            </p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-2 text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                  >
                    {l.label}
                    <ArrowRightIcon
                      width={14}
                      height={14}
                      className="-translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-2)]">
              Get in touch
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 block break-all text-[var(--foreground)] transition-colors hover:text-[var(--accent-2)]"
            >
              {site.email}
            </a>
            <div className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              {availability.status}
            </div>
          </div>
        </div>

        {/* Signature wordmark */}
        <div className="pointer-events-none mt-14 select-none overflow-hidden">
          <p className="font-heading text-[clamp(3rem,15vw,12rem)] font-bold leading-[0.8] tracking-tight text-white/[0.035]">
            {site.name}
          </p>
        </div>

        {/* Legal bar */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 transition-colors hover:text-[var(--foreground)]"
          >
            Back to top
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
