"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { works } from "@/content/site";
import { Reveal } from "./Reveal";

export function Works() {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const open = (i: number, el: HTMLElement) => {
    opener.current = el;
    setIndex(i);
  };
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + works.length) % works.length)), []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const html = document.documentElement;
    if (index !== null && !d.open) {
      d.showModal();
      html.classList.add("lightbox-open");
    } else if (index === null && d.open) {
      d.close();
    }
    if (index === null) {
      html.classList.remove("lightbox-open");
      opener.current?.focus();
    }
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const w = index === null ? null : works[index];

  return (
    <section id="works" className="section works">
      <div className="wrap">
        <div className="section__head">
          <Reveal as="p" className="eyebrow">
            (01) Selected works
          </Reveal>
          <Reveal as="h2" className="h2" delay={80}>
            Drawn slowly, <em>on purpose.</em>
          </Reveal>
          <Reveal as="p" className="section__lede" delay={160}>
            Personal pieces, private commissions and tributes. Tap any drawing for the story behind it.
          </Reveal>
        </div>

        <ul className="works__grid">
          {works.map((work, i) => (
            <Reveal as="li" key={work.slug} className={`work work--${work.slug}`} delay={(i % 3) * 90}>
              <button className="work__btn" onClick={(e) => open(i, e.currentTarget)} aria-label={`Open ${work.title}`}>
                <span className="work__frame">
                  <Image
                    src={work.image}
                    alt={work.alt}
                    placeholder="blur"
                    sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 40vw"
                    className="work__img"
                  />
                  <span className="work__view" aria-hidden>
                    Read the story
                  </span>
                </span>
                <span className="work__meta">
                  <span className="work__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="work__title">{work.title}</span>
                  <span className="work__sub">
                    {work.year ? `${work.kind} · ${work.year}` : work.kind}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
          <Reveal as="li" className="work work--cta" delay={90}>
            <a href="#commissions" className="work__cta">
              <video className="work__video" src="/media/process-loop.mp4" poster="/media/process-loop-poster.jpg" autoPlay muted loop playsInline aria-hidden />
              <span className="work__cta-text">
                <span className="eyebrow">Commissions open</span>
                <span className="work__cta-title">
                  Your portrait <em>could be next.</em>
                </span>
                <span className="work__cta-link">How it works →</span>
              </span>
            </a>
          </Reveal>
        </ul>
      </div>

      <dialog ref={dialog} className="lightbox" onClose={close} onClick={(e) => e.target === e.currentTarget && close()} aria-labelledby="lightbox-title">
        {w && (
          <div className="lightbox__inner">
            <div className="lightbox__media">
              <Image key={w.slug} src={w.image} alt={w.alt} placeholder="blur" sizes="(max-width: 900px) 100vw, 60vw" quality={85} className="lightbox__img" />
            </div>
            <div className="lightbox__text">
              <p className="eyebrow">
                {String((index ?? 0) + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")} · {w.kind}
              </p>
              <h3 id="lightbox-title" className="lightbox__title">
                {w.title}
              </h3>
              <dl className="lightbox__facts">
                {w.year && (
                  <div>
                    <dt>Year</dt>
                    <dd>{w.year}</dd>
                  </div>
                )}
                <div>
                  <dt>Medium</dt>
                  <dd>{w.medium}</dd>
                </div>
                {w.size && (
                  <div>
                    <dt>Size</dt>
                    <dd>{w.size}</dd>
                  </div>
                )}
                {w.note && (
                  <div>
                    <dt>Note</dt>
                    <dd>{w.note}</dd>
                  </div>
                )}
              </dl>
              <p className="lightbox__story">{w.story}</p>
              <div className="lightbox__nav">
                <button className="btn btn--ghost btn--back" onClick={() => step(-1)}>
                  <i className="btn__arrow" aria-hidden>←</i>
                  <span>Prev</span>
                </button>
                <button className="btn btn--ghost" onClick={() => step(1)}>
                  <span>Next</span>
                  <i className="btn__arrow" aria-hidden>→</i>
                </button>
              </div>
            </div>
            <button className="lightbox__close" onClick={close} aria-label="Close">
              ×
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
