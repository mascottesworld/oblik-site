import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { Icon } from "@/components/Icons";
import { VALUES, PROCESS } from "@/lib/site";

export const metadata = {
  title: "À propos — Le studio OBLIK",
  description:
    "OBLIK est un studio digital indépendant qui réunit design, développement et IA dans une même équipe. Notre approche et nos principes.",
};

export default function AProposPage() {
  return (
    <>
      <section className="phead wrap">
        <span className="eyebrow">À propos</span>
        <h1 className="h-1">Un studio, pas une agence de plus.</h1>
        <p className="lead">OBLIK réunit design, développement et intelligence artificielle dans une seule équipe resserrée. Le résultat : des produits cohérents, livrés vite, sans intermédiaire entre vous et ceux qui font le travail.</p>
      </section>

      <section className="section--tight wrap">
        <Reveal className="manifesto">
          <p>Trop de projets digitaux se diluent en passant de main en main : un studio pour le design, une agence pour le code, un prestataire pour l&apos;IA.</p>
          <p>Chez OBLIK, tout se passe <span className="hl">au même endroit</span>. On conçoit, on code, on automatise — et on reste responsables du résultat de bout en bout.</p>
        </Reveal>
      </section>

      <section className="section wrap">
        <Reveal className="shead">
          <span className="eyebrow">Notre approche</span>
          <h2 className="h-1">Quelques principes simples.</h2>
        </Reveal>
        <div className="values">
          {VALUES.map((v, i) => (
            <Reveal as="div" className={`value${i ? " d" + (i % 3) : ""}`} key={v.title}>
              <div className="vico" aria-hidden="true"><Icon name={v.icon} /></div>
              <h4>{v.title}</h4>
              <p>{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section surface">
        <div className="wrap">
          <Reveal className="shead">
            <span className="eyebrow">Comment on travaille</span>
            <h2 className="h-1">Une méthode en quatre temps.</h2>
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
        </div>
      </section>

      <CTASection title="On construit le vôtre ?" text="Parlons-en lors d'un premier échange gratuit de 30 minutes, sans engagement." secondaryHref="/services" secondaryLabel="Voir les services" />
    </>
  );
}
