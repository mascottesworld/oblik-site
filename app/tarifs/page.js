import Link from "next/link";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import Faq from "@/components/Faq";
import { Check } from "@/components/Icons";
import { PRICING, PRICING_EXTRA } from "@/lib/site";

export const metadata = {
  title: "Tarifs — Création de sites, apps & IA | OBLIK",
  description:
    "Tarifs indicatifs d'OBLIK : sites web, e-commerce, applications mobiles, solutions IA et branding. Prix transparents, devis ferme et sur-mesure.",
};

const faqTarifs = [
  { q: "Pourquoi des prix « à partir de » ?", a: "Chaque projet est unique. Ces montants correspondent à un point de départ réaliste ; le prix final dépend du périmètre, des fonctionnalités et du contenu. Vous recevez toujours un devis ferme et détaillé après notre échange." },
  { q: "Les prix sont-ils HT ou TTC ?", a: "Tous les tarifs affichés sont indicatifs et hors taxes (HT). La TVA applicable est précisée sur le devis." },
  { q: "Comment se passe le paiement ?", a: "Généralement un acompte à la signature, puis des paiements échelonnés selon les étapes du projet. Les modalités exactes figurent sur le devis." },
  { q: "Que comprend la maintenance ?", a: "Mises à jour techniques, sauvegardes, corrections, petites évolutions et suivi des performances. Vous restez propriétaire de votre code et de vos accès." },
];

export default function TarifsPage() {
  return (
    <>
      <section className="phead wrap">
        <span className="eyebrow">Tarifs</span>
        <h1 className="h-1">Des prix clairs, un devis <span className="hl">ferme</span>.</h1>
        <p className="lead">Voici des fourchettes de départ transparentes, alignées sur le marché. Chaque projet reçoit ensuite un devis détaillé et sans surprise.</p>
      </section>

      <section className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <div className="pricing">
          {PRICING.map((p) => (
            <Reveal as="div" className={`price-card${p.featured ? " featured" : ""}`} key={p.name}>
              {p.featured && <span className="price-badge">Le plus demandé</span>}
              <div className="pc-name">{p.name}</div>
              <div className="pc-tag">{p.tagline}</div>
              <div className="pc-price">
                <span className="from">à partir de</span>
                <span className="amount">{p.from}</span>
              </div>
              <ul className="pc-list">
                {p.features.map((f) => (
                  <li key={f}><Check /> {f}</li>
                ))}
              </ul>
              <Link href="/contact" className={`btn ${p.featured ? "btn--primary" : "btn--ghost"} pc-cta`}>
                Demander un devis <span className="ar">→</span>
              </Link>
            </Reveal>
          ))}
        </div>

        <p className="price-note">Prix indicatifs HT · hébergement et nom de domaine en sus (≈ 5–30 €/mois)</p>
      </section>

      <section className="section surface">
        <div className="wrap">
          <Reveal className="shead">
            <span className="eyebrow">À la carte</span>
            <h2 className="h-1">Autres prestations.</h2>
          </Reveal>
          <Reveal as="div" className="extra">
            {PRICING_EXTRA.map((e) => (
              <div className="extra-row" key={e.name}>
                <div className="ex-l"><b>{e.name}</b><span>{e.note}</span></div>
                <div className="ex-p">{e.from}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section wrap">
        <Reveal className="shead shead--center">
          <span className="eyebrow eyebrow--center">Questions fréquentes</span>
          <h2 className="h-1" style={{ marginTop: 16 }}>Tout savoir sur les tarifs.</h2>
        </Reveal>
        <Reveal><Faq items={faqTarifs} /></Reveal>
      </section>

      <CTASection title="Parlons budget, sans engagement." text="Décrivez-nous votre projet : on vous envoie une estimation claire et un devis ferme sous 24 h ouvrées." />
    </>
  );
}
