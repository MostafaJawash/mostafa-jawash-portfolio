"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  /** Depth 0.15 (far) … 1 (near): drives size, brightness, speed and parallax. */
  z: number;
  vx: number;
  vy: number;
  twinkle: number;
  twinkleSpeed: number;
  /** Eased push-away offset from the cursor. */
  ox: number;
  oy: number;
};

type Meteor = { x: number; y: number; vx: number; vy: number; life: number };

const LINK_RADIUS = 150;
const PUSH_RADIUS = 110;

/**
 * Full-screen animated star field behind the page:
 * stars drift upward and twinkle, shift with mouse and scroll (parallax),
 * step aside from the cursor and link to it like a constellation,
 * plus an occasional shooting star. Static when reduced motion is requested.
 */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let meteors: Meteor[] = [];
    let nextMeteor = performance.now() + 3000;
    let frame = 0;

    // Cursor position, and the smoothed parallax offset that follows it.
    const mouse = { x: -9999, y: -9999, active: false };
    const parallax = { x: 0, y: 0 };

    const makeStar = (): Star => {
      const z = 0.15 + Math.random() ** 2 * 0.85;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        vx: (Math.random() - 0.5) * 0.06 * z,
        vy: -(0.03 + Math.random() * 0.12) * z,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.6 + Math.random() * 1.8,
        ox: 0,
        oy: 0,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      // Layout-viewport size. (window.innerWidth can report a zoomed-out width on phones,
      // and a canvas that wide would itself make the page scroll sideways.)
      width = document.documentElement.clientWidth;
      height = document.documentElement.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(260, Math.max(80, (width * height) / 6500)));
      // Keep existing stars (mobile browser bars resize the window while scrolling).
      stars = stars.slice(0, count);
      while (stars.length < count) stars.push(makeStar());
    };

    const wrap = (value: number, max: number) => ((value % max) + max) % max;

    const draw = (now: number) => {
      const dark = document.documentElement.classList.contains("dark");
      const rgb = dark ? "226, 240, 255" : "14, 116, 144";
      const accent = dark ? "34, 211, 238" : "8, 145, 178";
      const t = now / 1000;
      const scroll = window.scrollY;

      ctx.clearRect(0, 0, width, height);

      // Soft spotlight that follows the cursor.
      if (mouse.active) {
        const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260);
        glow.addColorStop(0, `rgba(${accent}, ${dark ? 0.09 : 0.07})`);
        glow.addColorStop(1, `rgba(${accent}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(mouse.x - 260, mouse.y - 260, 520, 520);
      }

      const targetX = mouse.active ? (mouse.x / width - 0.5) * -40 : 0;
      const targetY = mouse.active ? (mouse.y / height - 0.5) * -40 : 0;
      parallax.x += (targetX - parallax.x) * 0.04;
      parallax.y += (targetY - parallax.y) * 0.04;

      for (const s of stars) {
        if (!reduceMotion) {
          s.x = wrap(s.x + s.vx, width);
          s.y = wrap(s.y + s.vy, height);
        }

        // Screen position: drift + mouse parallax + scroll parallax (near stars move more).
        let x = wrap(s.x + parallax.x * s.z, width);
        let y = wrap(s.y + parallax.y * s.z - scroll * 0.12 * s.z, height);

        // Gently push stars away from the cursor.
        let pushX = 0;
        let pushY = 0;
        if (mouse.active) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < PUSH_RADIUS && dist > 0.1) {
            const force = (1 - dist / PUSH_RADIUS) * 26 * s.z;
            pushX = (dx / dist) * force;
            pushY = (dy / dist) * force;
          }
        }
        s.ox += (pushX - s.ox) * 0.1;
        s.oy += (pushY - s.oy) * 0.1;
        x += s.ox;
        y += s.oy;

        const twinkle = reduceMotion ? 0.8 : 0.55 + 0.45 * Math.sin(t * s.twinkleSpeed + s.twinkle);
        const alpha = (dark ? 0.25 + 0.75 * s.z : 0.15 + 0.45 * s.z) * twinkle;
        const r = 0.35 + s.z * 1.35;

        // Constellation lines between the cursor and nearby stars.
        if (mouse.active) {
          const dist = Math.hypot(x - mouse.x, y - mouse.y);
          if (dist < LINK_RADIUS) {
            ctx.strokeStyle = `rgba(${accent}, ${(1 - dist / LINK_RADIUS) * 0.35 * s.z})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(x, y);
            ctx.stroke();
          }
        }

        if (s.z > 0.8) {
          ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.18})`;
          ctx.beginPath();
          ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (reduceMotion) return;

      // Occasional shooting star.
      if (dark && now > nextMeteor) {
        const fromLeft = Math.random() < 0.5;
        meteors.push({
          x: fromLeft ? Math.random() * width * 0.5 : width * (0.5 + Math.random() * 0.5),
          y: Math.random() * height * 0.4,
          vx: (fromLeft ? 1 : -1) * (7 + Math.random() * 4),
          vy: 3 + Math.random() * 2,
          life: 1,
        });
        nextMeteor = now + 5000 + Math.random() * 7000;
      }
      meteors = meteors.filter((m) => m.life > 0);
      for (const m of meteors) {
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.012;
        const tail = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14);
        tail.addColorStop(0, `rgba(255, 255, 255, ${0.9 * m.life})`);
        tail.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.strokeStyle = tail;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14);
        ctx.stroke();
      }

      frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    // Redraw once on theme change / scroll when the loop isn't running (reduced motion).
    const redrawStatic = () => reduceMotion && draw(performance.now());

    resize();
    if (reduceMotion) {
      draw(performance.now());
    } else {
      frame = requestAnimationFrame(draw);
    }

    const themeObserver = new MutationObserver(redrawStatic);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const onResize = () => {
      resize();
      redrawStatic();
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", redrawStatic, { passive: true });
    if (finePointer && !reduceMotion) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", redrawStatic);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 size-full" style={{ zIndex: -1 }} />;
}
