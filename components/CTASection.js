import Link from "next/link";
import Reveal from "./Reveal";

export default function CTASection({
  title = "Discutons de votre projet.",
  text = "Un premier échange gratuit de 30 minutes. On vous dit honnêtement ce qui est faisable, dans quel délai et à quel budget — sans engagement.",
  secondaryHref = "/realisations",
  secondaryLabel = "Voir nos réalisations",
}) {
  return (
    <section className="section cta-band">
      <div className="cta-band__halo" aria-hidden="true" />
      <div className="wrap in">
        <Reveal>
          <h2>{title}</h2>
          <p className="lead">{text}</p>
          <div className="acts">
            <Link className="btn btn--primary btn--lg" href="/contact">Réserver un appel gratuit <span className="ar">→</span></Link>
            <Link className="btn btn--dark-ghost btn--lg" href={secondaryHref}>{secondaryLabel}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
