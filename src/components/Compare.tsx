"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import reference from "@/assets/process/reference.jpg";
import drawing from "@/assets/process/drawing.jpg";
import { Reveal } from "./Reveal";

export function Compare() {
  const [pos, setPos] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromEvent = (clientX: number) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <section className="section compare" aria-labelledby="compare-title">
      <div className="wrap compare__grid">
        <div className="compare__text">
          <Reveal as="p" className="eyebrow">
            (03) Reference vs. drawing
          </Reveal>
          <Reveal as="h2" id="compare-title" className="h2" delay={80}>
            One is a photograph. <em>One is charcoal.</em>
          </Reveal>
          <Reveal as="p" className="section__lede" delay={160}>
            Drag the line. On the left, the photo the drawing was made from. On the right, the finished piece, <em>Elixir of Life</em>: every
            droplet, highlight and pore placed by hand.
          </Reveal>
          <Reveal className="compare__legend" delay={220}>
            <span>
              <b>{Math.round(pos)}%</b> photograph
            </span>
            <span>
              <b>{Math.round(100 - pos)}%</b> drawing
            </span>
          </Reveal>
        </div>

        <Reveal className="compare__stage" delay={120}>
          <div
            ref={frame}
            className="compare__frame"
            style={{ "--pos": `${pos}%` } as React.CSSProperties}
            onPointerDown={(e) => {
              dragging.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              fromEvent(e.clientX);
            }}
            onPointerMove={(e) => dragging.current && fromEvent(e.clientX)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          >
            <Image src={drawing} alt="The finished charcoal drawing" placeholder="blur" sizes="(max-width: 900px) 100vw, 50vw" className="compare__img" />
            <div className="compare__top">
              <Image src={reference} alt="The reference photograph" placeholder="blur" sizes="(max-width: 900px) 100vw, 50vw" className="compare__img" />
            </div>
            <span className="compare__tag compare__tag--l">Photo</span>
            <span className="compare__tag compare__tag--r">Drawing</span>
            <div className="compare__handle" aria-hidden>
              <span>↔</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              className="compare__range"
              aria-label="Reveal more of the photograph or the drawing"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
