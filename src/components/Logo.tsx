import { site } from "@/data/content";
import { SparkleIcon } from "@/components/icons";

const parts = site.name.trim().split(" ");
const first = parts[0];
const last = parts.slice(1).join(" ");

export function Logo({
  onClick,
  className = "",
}: {
  onClick?: () => void;
  className?: string;
}) {
  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label={`${site.name} — home`}
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <SparkleIcon
        width={20}
        height={20}
        className="shrink-0 drop-shadow-[0_0_6px_rgba(99,102,241,0.5)] transition-transform duration-500 ease-out group-hover:rotate-[100deg]"
      />
      <span className="text-[17px] leading-none tracking-tight text-[var(--foreground)]">
        <span className="font-semibold">{first}</span>{" "}
        <span className="font-normal text-[var(--foreground)]/75">{last}</span>
      </span>
    </a>
  );
}
