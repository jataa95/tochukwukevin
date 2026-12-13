import Image from "next/image";
import { commissionSteps, detail, site, stats } from "@/content/site";
import artistWithPain from "@/assets/media/artist-with-pain-of-inaction.jpg";
import artistWithElixir from "@/assets/media/artist-with-elixir-of-life.jpg";
import certificate from "@/assets/media/american-art-awards-2026.jpg";
import { Reveal } from "./Reveal";

const words = ["Charcoal", "Graphite", "Paper", "Patience", "Silence", "Light", "Commissions open", "Shipped worldwide"];

export function Ticker() {
  const row = (
    <span className="ticker__row">
      {words.map((w) => (
        <span key={w}>
          {w} <i aria-hidden>✦</i>
        </span>
      ))}
    </span>
  );
  return (
    <div className="ticker" aria-hidden>
      <div className="ticker__track">
        {row}
        {row}
      </div>
    </div>
  );
}

export function Statement() {
  return (
    <section className="section statement" aria-labelledby="statement-title">
      <div className="wrap statement__grid">
        <Reveal className="statement__detail">
          <Image src={detail.image} alt={detail.alt} placeholder="blur" sizes="(max-width: 900px) 60vw, 26vw" className="cover" />
        </Reveal>
        <div className="statement__text">
          <Reveal as="p" className="eyebrow">
            (02) On Pain of Inaction
          </Reveal>
          <Reveal as="blockquote" className="statement__quote" delay={80}>
            <p id="statement-title">
              “I almost didn’t post this. Which is ironic, because that’s what it’s about. <em>This is me reaching for the light</em> while my own hands
              hold me back.”
            </p>
          </Reveal>
          <Reveal as="p" className="statement__body" delay={160}>
            More than a thousand hours of charcoal and graphite on canvas, about every door seen and not walked through. Made, in Tochukwu’s words,
            “because I needed to see it outside of me.”
          </Reveal>
        </div>
        <Reveal className="statement__scale" delay={120}>
          <Image src={artistWithPain} alt="Tochukwu Kevin standing beside Pain of Inaction, which is wider than he is tall." placeholder="blur" sizes="(max-width: 900px) 100vw, 34vw" className="cover" />
          <span className="caption">For scale: the artist beside the finished canvas.</span>
        </Reveal>
      </div>
    </section>
  );
}

export function Award() {
  return (
    <section id="award" className="section award" aria-labelledby="award-title">
      <div className="wrap award__grid">
        <Reveal className="award__photo">
          <Image src={artistWithElixir} alt="Tochukwu Kevin holding Elixir of Life." placeholder="blur" sizes="(max-width: 900px) 100vw, 40vw" className="cover" />
        </Reveal>
        <div className="award__text">
          <Reveal as="p" className="eyebrow">
            (05) Recognition
          </Reveal>
          <Reveal as="h2" id="award-title" className="award__big" delay={80}>
            2<sup>nd</sup>
          </Reveal>
          <Reveal as="p" className="award__line" delay={140}>
            Place, Charcoal/Graphite Figure, <b>2026 American Art Awards</b>, for <em>Elixir of Life</em>.
          </Reveal>
          <Reveal as="p" className="section__lede" delay={200}>
            Juried by twenty of America’s leading galleries, the awards bring artists from around the world to their attention. A drawing made in
            Nigeria, placed among the best figure work of the year.
          </Reveal>
          <Reveal className="award__cert" delay={260}>
            <Image src={certificate} alt="Certificate: The 2026 American Art Awards, Tochukwu Kevin Jacobs, Elixir of Life, Charcoal/Graphite Figure, 2nd Place." placeholder="blur" sizes="(max-width: 900px) 80vw, 22vw" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Commissions() {
  return (
    <section id="commissions" className="section commissions" aria-labelledby="commissions-title">
      <div className="wrap">
        <div className="section__head section__head--row">
          <div>
            <Reveal as="p" className="eyebrow">
              (06) Commissions
            </Reveal>
            <Reveal as="h2" id="commissions-title" className="h2" delay={80}>
              A portrait that <em>outlives the photo.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="section__lede" delay={160}>
            Family, couples, children, the people you’ve lost. Commissions are open, drawn by hand in charcoal and graphite and shipped worldwide from
            Nigeria.
          </Reveal>
        </div>

        <ol className="steps">
          {commissionSteps.map((s, i) => (
            <Reveal as="li" key={s.n} className="step" delay={i * 90}>
              <span className="step__n">{s.n}</span>
              <h3 className="step__title">{s.title}</h3>
              <p className="step__body">{s.body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="cta">
          <div>
            <p className="cta__title">
              Ready when you are. <em>Send a photo to start.</em>
            </p>
            <p className="cta__sub">Replies via Instagram DM. Worldwide shipping on every piece.</p>
          </div>
          <div className="cta__actions">
            <a href={site.instagram} target="_blank" rel="noreferrer" className="btn btn--light">
              <span>DM {site.handle}</span>
              <i className="btn__arrow btn__arrow--out" aria-hidden>↗</i>
            </a>
            {site.email && (
              <a href={`mailto:${site.email}?subject=Portrait%20commission`} className="btn btn--ghost">
                <span>Email instead</span>
                <i className="btn__arrow btn__arrow--out" aria-hidden>↗</i>
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">
          (07) About
        </Reveal>
        <Reveal as="h2" id="about-title" className="about__text" delay={80}>
          Tochukwu Kevin Jacobs is a Nigerian hyperrealist who draws in charcoal and graphite. His work sits in the quiet moments: an old man’s
          silence, a face under falling water, a hand <em>reaching for the light.</em> He also makes private portraits for collectors around the world,
          and shares the making of every piece along the way.
        </Reveal>
        <ul className="stats">
          {stats.map((s, i) => (
            <Reveal as="li" key={s.label} className="stat" delay={i * 80}>
              <span className="stat__v">{s.value}</span>
              <span className="stat__l">{s.label}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <a href={site.instagram} target="_blank" rel="noreferrer" className="footer__big">
          Follow the <em>next drawing</em> ↗
        </a>
        <div className="footer__row">
          <span>
            © {new Date().getFullYear()} {site.fullName}
          </span>
          <span>Following costs $0.00. It means everything.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
