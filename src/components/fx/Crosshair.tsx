"use client";

import { useEffect, useRef } from "react";

/**
 * Crosshair cursor for mouse users. The dot tracks exactly; the ring trails slightly and locks
 * onto links and buttons. Disabled on touch devices and for reduced motion.
 */
export function Crosshair() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    const html = document.documentElement;
    html.setAttribute("data-crosshair", "");

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let target: Element | null = null;
    let raf = 0;
    let shown = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        rx = x;
        ry = y;
        dot.current?.style.setProperty("opacity", "1");
        ring.current?.style.setProperty("opacity", "1");
      }
      target = (e.target as Element | null)?.closest("a, button, [role='button'], input, select, textarea, label, [data-cursor]") ?? null;
    };
    const onLeave = () => {
      shown = false;
      dot.current?.style.setProperty("opacity", "0");
      ring.current?.style.setProperty("opacity", "0");
    };
    const onDown = () => ring.current?.style.setProperty("--press", "0.8");
    const onUp = () => ring.current?.style.setProperty("--press", "1");

    const loop = () => {
      rx += (x - rx) * 0.25;
      ry += (y - ry) * 0.25;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) {
        let size = 34;
        let cx = rx;
        let cy = ry;
        if (target) {
          const r = target.getBoundingClientRect();
          // Lock onto small targets; just grow over big ones.
          if (r.width < 220 && r.height < 90) {
            size = Math.max(r.width, r.height) + 14;
            cx = r.left + r.width / 2;
            cy = r.top + r.height / 2;
          } else {
            size = 48;
          }
        }
        ring.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(var(--press, 1))`;
        ring.current.style.width = `${size}px`;
        ring.current.style.height = `${size}px`;
        ring.current.dataset.locked = target ? "1" : "0";
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      html.removeAttribute("data-crosshair");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] opacity-0 transition-[width,height,opacity,border-color] duration-150 ease-out data-[locked='1']:border-neon"
        style={{ border: "1.5px solid rgb(255 255 255 / 0.55)", width: 34, height: 34 }}
      >
        {/* tick marks */}
        <span className="absolute left-1/2 top-[-6px] h-[6px] w-[1.5px] -translate-x-1/2 bg-neon" />
        <span className="absolute bottom-[-6px] left-1/2 h-[6px] w-[1.5px] -translate-x-1/2 bg-neon" />
        <span className="absolute left-[-6px] top-1/2 h-[1.5px] w-[6px] -translate-y-1/2 bg-neon" />
        <span className="absolute right-[-6px] top-1/2 h-[1.5px] w-[6px] -translate-y-1/2 bg-neon" />
      </div>
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[3px] -mt-[3px] size-[6px] rounded-full bg-neon opacity-0 shadow-[0_0_10px_var(--color-neon)]"
      />
    </>
  );
}
