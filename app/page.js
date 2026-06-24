import Link from "next/link";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { ServiceIcon, Icon } from "@/components/Icons";
import { HeroMockup, ProjectMockup } from "@/components/Mockups";
import { SERVICES, TRUST, PROCESS, PROJECTS } from "@/lib/site";

const featured = ["bella-napoli", "movefit", "datapilot", "nova-immo"];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero wrap">
        <div className="hero__grid">
          <div className="hero__in">
            <span className="eyebrow">Studio digital · Web · Mobile · IA</span>
            <h1 className="h-hero">
              Des produits digitaux qui <span className="hl">transforment</span> vos visiteurs en clients.
            </h1>
            <p className="lead">
              OBLIK conçoit et développe des sites web, des applications mobiles et des solutions
              d&apos;intelligence artificielle sur-mesure. Du premier croquis à la mise en ligne — on s&apos;occupe de tout.
            </p>
            <div className="hero__actions">
              <Link className="btn btn--primary btn--lg" href="/contact">Réserver un appel gratuit <span className="ar">→</span></Link>
              <Link className="btn btn--link" href="/realisations">Voir nos réalisations <span className="dot" /></Link>
            </div>
            <div className="hero__trust">
              {TRUST.map((t) => (
                <span className="ti" key={t.label}><Icon name={t.icon} size={18} /> {t.label}</span>
              ))}
            </div>
          </div>
          <Reveal className="hero-visual"><HeroMockup /></Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section wrap">
        <Reveal className="shead shead--split">
          <div className="l">
            <span className="eyebrow">Nos services</span>
            <h2 className="h-1" style={{ marginTop: 18 }}>Tout ce qu&apos;il faut pour exister — et <span className="hl">performer</span>.</h2>
          </div>
          <p className="r">Nous combinons design, code et intelligence artificielle pour créer des solutions digitales qui servent vraiment votre business.</p>
        </Reveal>
        <div className="svc-grid">
          {SERVICES.map((s, i) => (
            <Reveal as="article" className={`svc${i ? " d" + i : ""}`} key={s.id}>
              <div className="svc__top">
                <div className="svc__ico" aria-hidden="true"><ServiceIcon name={s.icon} /></div>
                <span className="svc__num">{s.num}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
              <Link href={`/services#${s.id}`} className="svc__more">En savoir plus <span className="ar">→</span></Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* RÉALISATIONS */}
      <section className="section surface">
        <div className="wrap">
          <Reveal className="shead shead--split">
            <div className="l">
              <span className="eyebrow">Réalisations</span>
              <h2 className="h-1" style={{ marginTop: 18 }}>Des projets concrets,<br />des résultats mesurables.</h2>
            </div>
            <Link href="/realisations" className="btn btn--ghost">Voir tous nos projets <span className="ar">→</span></Link>
          </Reveal>
          <div className="proj-grid">
            {PROJECTS.filter((p) => featured.includes(p.id)).map((p, i) => (
              <Reveal as="article" className={`proj${i ? " d" + (i % 3) : ""}`} key={p.id}>
                <div className="proj__media"><ProjectMockup id={p.id} /></div>
                <div className="proj__body">
                  <div className="proj__meta">{p.type}</div>
                  <h3>{p.title}</h3>
                  <p className="proj__desc">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MÉTHODE */}
      <section className="section wrap">
        <Reveal className="shead">
          <span className="eyebrow">Notre méthode</span>
          <h2 className="h-1">Un chemin clair, du brief au lancement.</h2>
        </Reveal>
        <Reveal className="steps">
          {PROCESS.map((p) => (
            <div className="step" key={p.n}>
              <div className="step__n">{p.n}</div>
              <h4>{p.title}</h4>
              <p>{p.text}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <CTASection />
    </>
  );
}
