import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import Faq from "@/components/Faq";
import { Check } from "@/components/Icons";
import { ServiceMockup } from "@/components/Mockups";
import { SERVICES, PROCESS, FAQ } from "@/lib/site";

export const metadata = {
  title: "Services — Sites web, apps mobiles, IA & branding",
  description:
    "Création de sites web, applications mobiles, solutions d'IA et branding digital. Prestations, livrables et budgets indicatifs.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="phead wrap">
        <span className="eyebrow">Nos services</span>
        <h1 className="h-1">Quatre expertises, un seul partenaire.</h1>
        <p className="lead">De la première idée à la croissance, on couvre toute la chaîne. Voici précisément ce qu'on fait, ce que vous recevez, et les budgets à prévoir.</p>
      </section>

      <section className="wrap">
        {SERVICES.map((s, i) => (
          <Reveal as="div" className={`svc-block${i % 2 ? " rev" : ""}`} id={s.id} key={s.id}>
            <div className="svc-block__media"><ServiceMockup id={s.id} /></div>
            <div>
              <span className="eyebrow">Service {s.num}</span>
              <h3>{s.title}</h3>
              <p className="lead">{s.long}</p>
              <ul>
                {s.bullets.map((b) => (
                  <li key={b}><Check /> {b}</li>
                ))}
              </ul>
              <p className="price">{s.price}</p>
            </div>
          </Reveal>
        ))}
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

      <section className="section wrap">
        <Reveal className="shead shead--center">
          <span className="eyebrow eyebrow--center">Questions fréquentes</span>
          <h2 className="h-1" style={{ marginTop: 18 }}>Tout ce que vous vous demandez.</h2>
        </Reveal>
        <Reveal><Faq items={FAQ} /></Reveal>
      </section>

      <CTASection title="Un projet en tête ?" text="Réservez 30 minutes gratuites. On vous dit ce qui est faisable, dans quel délai et à quel budget." />
    </>
  );
}
