"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import pain from "@/assets/works/pain-of-inaction.jpg";

/**
 * Full-bleed "Pain of Inaction" under a layer of darkness. The pointer is the
 * light: a soft radial mask follows it (eased), so visitors literally reach
 * for the light the drawing is about. Touch / reduced-motion get a slow drift.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("is-tracking");
    const target = { x: 0.72, y: 0.3 };
    const pos = { ...target };
    let raf = 0;
    const tick = () => {
      pos.x += (target.x - pos.x) * 0.08;
      pos.y += (target.y - pos.y) * 0.08;
      el.style.setProperty("--x", `${(pos.x * 100).toFixed(2)}%`);
      el.style.setProperty("--y", `${(pos.y * 100).toFixed(2)}%`);
      raf = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = (e.clientX - r.left) / r.width;
      target.y = (e.clientY - r.top) / r.height;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" ref={ref} className="hero" aria-label="Introduction">
      <div className="hero__art">
        <Image src={pain} alt="" fill preload sizes="100vw" quality={85} placeholder="blur" className="hero__img" />
        <div className="hero__dark" aria-hidden />
      </div>

      <div className="hero__inner wrap">
        <p className="eyebrow hero__eyebrow">
          <span className="dot" aria-hidden /> Charcoal &amp; graphite · Nigeria → worldwide
        </p>
        <h1 className="hero__title">
          <span className="line">Tochukwu</span>
          <span className="line line--indent">
            <em>Kevin</em>
          </span>
        </h1>
        <div className="hero__foot">
          <p className="hero__lede">
            Hyperrealist drawings about silence, healing and the light we hesitate to reach for. Every highlight is paper left untouched; every shadow,
            hours of charcoal.
          </p>
          <div className="hero__actions">
            <a href="#works" className="btn btn--light">
              <span>View the work</span>
              <i className="btn__arrow btn__arrow--down" aria-hidden>↓</i>
            </a>
            <a href="#commissions" className="btn btn--ghost">
              <span>Commissions open</span>
              <i className="btn__arrow" aria-hidden>→</i>
            </a>
          </div>
        </div>
      </div>

      <p className="hero__hint" aria-hidden>
        <span className="hero__hint-fine">Move to bring the light</span>
        <span className="hero__hint-touch">Pain of Inaction, 2026</span>
      </p>
      <a href="#award" className="hero__badge">
        <span className="hero__badge-k">2nd Place</span>
        <span>American Art Awards 2026</span>
      </a>
    </section>
  );
}
