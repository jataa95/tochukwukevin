"use client";

import Image from "next/image";
import { useState } from "react";
import { processSets } from "@/content/site";
import { Reveal } from "./Reveal";

export function Process() {
  const [setIdx, setSetIdx] = useState(0);
  const [stage, setStage] = useState(0);
  const set = processSets[setIdx];

  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="section__head section__head--row">
          <div>
            <Reveal as="p" className="eyebrow">
              (04) Process
            </Reveal>
            <Reveal as="h2" id="process-title" className="h2" delay={80}>
              From a grid <em>to a likeness.</em>
            </Reveal>
          </div>
          <Reveal className="process__tabs" delay={160}>
            <div role="tablist" aria-label="Commission">
              {processSets.map((s, i) => (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={i === setIdx}
                  className={i === setIdx ? "is-on" : ""}
                  onClick={() => {
                    setSetIdx(i);
                    setStage(0);
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="process__body">
          <Reveal className="process__viewer" delay={80}>
            {set.stages.map((s, i) => (
              <Image
                key={`${set.id}-${i}`}
                src={s.image}
                alt={`${set.label}, stage ${i + 1}: ${s.label}`}
                placeholder="blur"
                sizes="(max-width: 900px) 100vw, 55vw"
                className={`process__img ${i === stage ? "is-on" : ""}`}
                aria-hidden={i !== stage}
              />
            ))}
            <span className="process__counter">
              Stage {stage + 1} / {set.stages.length}
            </span>
          </Reveal>

          <ol className="process__steps">
            {set.stages.map((s, i) => (
              <li key={`${set.id}-${s.label}`}>
                <button className={`process__step ${i === stage ? "is-on" : ""}`} onClick={() => setStage(i)} aria-current={i === stage ? "step" : undefined}>
                  <span className="process__n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="process__label">{s.label}</span>
                  <span className="process__note">{s.note}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
