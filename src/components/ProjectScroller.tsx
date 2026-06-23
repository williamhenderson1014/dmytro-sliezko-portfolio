"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/data/content";

function domainOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

const total = projects.length;

export function ProjectScroller() {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({
    down: false,
    startX: 0,
    startScroll: 0,
    moved: false,
    captured: false,
    pointerId: 0,
  });
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const scrollToIndex = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[i] as HTMLElement | undefined;
    if (child) {
      track.scrollTo({ left: child.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
  }, []);

  // Scroll by one card-width (+ gap), independent of the active-index math.
  const nudge = useCallback((dir: number) => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.children[0] as HTMLElement | undefined;
    const second = track.children[1] as HTMLElement | undefined;
    const gap =
      first && second ? second.offsetLeft - (first.offsetLeft + first.clientWidth) : 24;
    const step = (first?.clientWidth ?? track.clientWidth) + gap;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let idx = 0;
      let best = Infinity;
      Array.from(track.children).forEach((c, i) => {
        const el = c as HTMLElement;
        const elCenter = el.offsetLeft - track.offsetLeft + el.clientWidth / 2;
        const d = Math.abs(elCenter - center);
        if (d < best) {
          best = d;
          idx = i;
        }
      });
      setActive(idx);
      setAtStart(track.scrollLeft <= 4);
      setAtEnd(track.scrollLeft >= track.scrollWidth - track.clientWidth - 4);
    };
    // Translate vertical mouse-wheel into horizontal scroll within the track.
    const onWheel = (e: WheelEvent) => {
      // Leave horizontal/trackpad gestures alone.
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;
      const atLeftEdge = track.scrollLeft <= 0;
      const atRightEdge = track.scrollLeft >= maxScroll - 1;
      // Release to normal page scroll once we reach the edge in that direction.
      if ((e.deltaY < 0 && atLeftEdge) || (e.deltaY > 0 && atRightEdge)) return;
      e.preventDefault();
      track.scrollLeft += e.deltaY;
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("wheel", onWheel, { passive: false });
    onScroll();
    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("wheel", onWheel);
    };
  }, []);

  // Click-and-drag to scroll (mouse only — touch keeps native swipe).
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const track = trackRef.current;
    if (!track) return;
    drag.current = {
      down: true,
      startX: e.clientX,
      startScroll: track.scrollLeft,
      moved: false,
      captured: false,
      pointerId: e.pointerId,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const track = trackRef.current;
    const d = drag.current;
    if (!track || !d.down) return;
    const dx = e.clientX - d.startX;
    // Only treat as a drag (and capture) once past the threshold — keeps plain clicks clickable.
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      d.captured = true;
      track.setPointerCapture(d.pointerId);
      setDragging(true);
    }
    if (d.moved) {
      track.scrollLeft = d.startScroll - dx;
    }
  };

  const endDrag = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    if (d.captured) {
      trackRef.current?.releasePointerCapture?.(e.pointerId);
      d.captured = false;
    }
    setDragging(false);
  };

  // Swallow the click that follows a real drag so it doesn't open a link.
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  return (
    <div>
      {/* Track */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className={`no-scrollbar flex gap-6 overflow-x-auto px-6 pb-2 lg:px-[max(1.5rem,calc((100%-72rem)/2))] ${
          dragging
            ? "cursor-grabbing select-none scroll-auto snap-none"
            : "cursor-grab snap-x snap-mandatory scroll-smooth"
        }`}
      >
        {projects.map((project, i) => {
          const shortRole = project.role.split("—")[0].trim();
          const isActive = i === active;
          return (
            <article
              key={project.name}
              className={`w-[clamp(280px,74vw,680px)] shrink-0 snap-center transition-all duration-500 ${
                isActive ? "opacity-100" : "scale-[0.93] opacity-40"
              }`}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.name}`}
                draggable={false}
                className="group relative block aspect-[16/11] overflow-hidden rounded-2xl border border-white/10 transition-colors hover:border-[var(--accent)]/50"
              >
                {/* Screenshot */}
                {project.image && (
                  <Image
                    src={project.image}
                    alt={`${project.name} screenshot`}
                    fill
                    draggable={false}
                    sizes="(max-width: 680px) 74vw, 680px"
                    className="pointer-events-none select-none object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                )}

                {/* Scrims */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-black/10" />
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Ghost index */}
                <span className="absolute right-5 top-2 select-none font-bold leading-none text-white/10 text-[5rem] sm:text-[7rem]">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Domain chip */}
                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-xs text-white/80 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                  {domainOf(project.url)}
                </span>

                {/* Bottom content */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-2)]">
                    {shortRole}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold text-white sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-relaxed text-white/65">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs text-white/80 backdrop-blur"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:opacity-100 sm:-translate-y-1 sm:group-hover:translate-y-0">
                    Visit site
                    <span className="text-[var(--accent-2)]">→</span>
                  </span>
                </div>
              </a>
            </article>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mx-auto mt-8 flex max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          {projects.map((p, i) => (
            <button
              key={p.name}
              onClick={() => scrollToIndex(i)}
              aria-label={`Go to ${p.name}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-7 bg-[var(--accent-2)]" : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="mr-1 font-mono text-xs text-[var(--muted)]">
            {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <button
            onClick={() => nudge(-1)}
            disabled={atStart}
            aria-label="Previous project"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[var(--foreground)] transition-all hover:border-[var(--accent)]/50 disabled:cursor-not-allowed disabled:opacity-30"
          >
            ←
          </button>
          <button
            onClick={() => nudge(1)}
            disabled={atEnd}
            aria-label="Next project"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[var(--foreground)] transition-all hover:border-[var(--accent)]/50 disabled:cursor-not-allowed disabled:opacity-30"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
