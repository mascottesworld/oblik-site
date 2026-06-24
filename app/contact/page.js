import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import { CONTACT } from "@/lib/site";

export const metadata = {
  title: "Contact — Réserver un appel gratuit",
  description:
    "Une demande de rendez-vous, une réponse sous 24 h. Parlons de votre projet web, mobile ou IA.",
};

const faqContact = [
  { q: "L'appel est-il vraiment gratuit ?", a: "Oui, totalement, et sans engagement. C'est un échange pour comprendre votre besoin et voir si on peut vous aider." },
  { q: "Je n'ai pas encore de cahier des charges, c'est gênant ?", a: "Pas du tout. Une idée et quelques objectifs suffisent. On vous aide justement à structurer le projet pendant l'appel." },
  { q: "Sous combien de temps avez-vous une réponse ?", a: "Vous recevez une réponse sous 24 h ouvrées, directement par e-mail." },
];

export default function ContactPage() {
  return (
    <>
      <section className="phead wrap">
        <span className="eyebrow">Contact</span>
        <h1 className="h-1">Parlons de votre projet.</h1>
        <p className="lead">Décrivez-nous votre projet via le formulaire. On revient vers vous sous 24 h ouvrées avec un premier avis honnête — gratuit et sans engagement.</p>
      </section>

      <section className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <div className="book">
          <Reveal as="aside" className="book__aside">
            <h2 className="h-2">Un échange clair, sans blabla commercial.</h2>
            <div className="book__points">
              <div className="book__point">
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="9" /><path d="M11 6v5l3 2" /></svg>
                <div><b>30 minutes, gratuit</b><span>En visio ou par téléphone, au moment qui vous arrange.</span></div>
              </div>
              <div className="book__point">
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 11l5 5L20 5" /></svg>
                <div><b>Un premier avis honnête</b><span>Faisabilité, délais, budget — on est francs dès le départ.</span></div>
              </div>
              <div className="book__point">
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 5h18M3 12h18M3 19h12" /></svg>
                <div><b>Un plan d'action</b><span>Vous repartez avec les prochaines étapes claires, qu'on travaille ensemble ou non.</span></div>
              </div>
            </div>
            <div className="book__contact">
              <a href={`mailto:${CONTACT.email}`}>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="14" height="11" rx="2" /><path d="M2 5l7 5 7-5" /></svg>
                {CONTACT.email}
              </a>
              <a href={CONTACT.phoneHref}>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 3h4l1 5-2 1a11 11 0 005 5l1-2 5 1v4a1 1 0 01-1 1A15 15 0 013 4a1 1 0 011-1z" /></svg>
                {CONTACT.phone}
              </a>
              <div>
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 1c4 0 7 3 7 7 0 5-7 9-7 9S2 13 2 8c0-4 3-7 7-7z" /><circle cx="9" cy="8" r="2.4" /></svg>
                {CONTACT.address}
              </div>
            </div>
          </Reveal>

          <Reveal className="d1"><ContactForm /></Reveal>
        </div>
      </section>

      <section className="section--tight surface">
        <div className="wrap">
          <Reveal className="shead shead--center">
            <span className="eyebrow eyebrow--center">Avant de réserver</span>
            <h2 className="h-2" style={{ marginTop: 16 }}>Les questions qu'on nous pose souvent.</h2>
          </Reveal>
          <Reveal><Faq items={faqContact} /></Reveal>
        </div>
      </section>
    </>
  );
}
