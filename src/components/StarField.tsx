"use client";

import { useEffect, useRef } from "react";

type Pt = { x: number; y: number };
type Shoot = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  life: number;
  max: number;
  pts: Pt[];
  scale: number;
  canSplit: boolean;
  splitAt: number;
};
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number };

export function StarField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    const shoots: Shoot[] = [];
    const sparks: Spark[] = [];

    const mouse = { x: -9999, y: -9999, lastX: -9999, lastY: -9999 };
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const smoothstep = (e0: number, e1: number, x: number) => {
      const u = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
      return u * u * (3 - 2 * u);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnShoot = () => {
      const fromLeft = Math.random() < 0.5;
      const speed = rand(7, 11);
      const angle = rand(0.32, 0.62);
      shoots.push({
        x: fromLeft ? rand(0, width * 0.6) : rand(width * 0.4, width),
        y: rand(-40, height * 0.3),
        vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
        vy: Math.sin(angle) * speed,
        speed,
        life: 0,
        max: rand(1.8, 2.6),
        pts: [],
        scale: 1,
        canSplit: Math.random() < 0.85,
        splitAt: rand(0.55, 0.95),
      });
    };

    const drawShoot = (sh: Shoot, alpha: number) => {
      const pts = sh.pts;
      for (let j = 1; j < pts.length; j++) {
        const r = j / (pts.length - 1); // 0 tail, 1 head
        const a = alpha * r * r;
        if (a <= 0.01) continue;
        const cr = Math.round(150 + (255 - 150) * r);
        const cg = Math.round(200 + (255 - 200) * r);
        ctx.strokeStyle = `rgba(${cr}, ${cg}, 255, ${a})`;
        ctx.lineWidth = (0.4 + r * 3.2) * sh.scale;
        ctx.beginPath();
        ctx.moveTo(pts[j - 1].x, pts[j - 1].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.stroke();
      }

      ctx.shadowBlur = 18 * sh.scale;
      ctx.shadowColor = "rgba(200, 225, 255, 0.95)";
      const rad = 11 * sh.scale;
      const g = ctx.createRadialGradient(sh.x, sh.y, 0, sh.x, sh.y, rad);
      g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
      g.addColorStop(0.4, `rgba(205, 228, 255, ${alpha * 0.6})`);
      g.addColorStop(1, "rgba(180, 215, 255, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sh.x, sh.y, rad, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.beginPath();
      ctx.arc(sh.x, sh.y, 2.1 * sh.scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    let raf = 0;
    let running = true;
    let last = performance.now();
    let clock = 0;
    let nextShoot = rand(0.2, 0.8);

    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock += dt;

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (clock >= nextShoot) {
        spawnShoot();
        nextShoot = clock + rand(0.7, 1.8);
      }

      for (let i = shoots.length - 1; i >= 0; i--) {
        const sh = shoots[i];
        sh.life += dt;
        sh.vy += 0.05; // gravity bends the arc
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.pts.push({ x: sh.x, y: sh.y });
        if (sh.pts.length > 26) sh.pts.shift();

        // Split into 2-3 smaller comets shortly after appearing.
        if (sh.canSplit && sh.life >= sh.splitAt) {
          const n = Math.random() < 0.5 ? 2 : 3;
          const baseAng = Math.atan2(sh.vy, sh.vx);
          for (let k = 0; k < n; k++) {
            const a2 = baseAng + rand(-0.42, 0.42);
            const spd = sh.speed * rand(0.6, 0.95);
            shoots.push({
              x: sh.x,
              y: sh.y,
              vx: Math.cos(a2) * spd,
              vy: Math.sin(a2) * spd,
              speed: spd,
              life: 0.05,
              max: rand(1.0, 1.6),
              pts: [{ x: sh.x, y: sh.y }],
              scale: sh.scale * rand(0.5, 0.68),
              canSplit: false,
              splitAt: 999,
            });
          }
          shoots.splice(i, 1);
          continue;
        }

        const t = sh.life / sh.max;
        const alpha = smoothstep(0, 0.1, t) * (1 - smoothstep(0.72, 1, t)) * 0.95;
        drawShoot(sh, alpha);

        const off = sh.y > height + 80 || sh.x < -80 || sh.x > width + 80;
        if (sh.life > sh.max) {
          shoots.splice(i, 1);
        } else if (off) {
          sh.pts.shift();
          if (sh.pts.length === 0) shoots.splice(i, 1);
        }
      }

      // Cursor stardust — small dots, wide spread
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += dt;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.96;
        sp.vy *= 0.96;
        const t = sp.life / sp.max;
        if (t >= 1) {
          sparks.splice(i, 1);
          continue;
        }
        const a = (1 - t) * 0.9;
        ctx.shadowBlur = 6;
        ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
        ctx.fillStyle = `rgba(245, 248, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (1 - t * 0.4), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      const dx = mouse.x - mouse.lastX;
      const dy = mouse.y - mouse.lastY;
      if (dx * dx + dy * dy < 36) return;
      mouse.lastX = mouse.x;
      mouse.lastY = mouse.y;
      if (sparks.length > 480) return;
      for (let i = 0; i < 6; i++) {
        const ang = Math.random() * Math.PI * 2;
        const sp = rand(1.2, 6.6); // ~3x spread area, same small dots
        sparks.push({
          x: mouse.x,
          y: mouse.y,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp,
          life: 0,
          max: rand(0.7, 1.2),
          size: rand(0.8, 1.8),
        });
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(frame);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-20" />
  );
}
