import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import ProjectsFilter from "@/components/ProjectsFilter";
import { PROJECTS } from "@/lib/site";

export const metadata = {
  title: "Réalisations — Nos projets web, mobile & IA",
  description:
    "Sélection de réalisations OBLIK : sites web, applications mobiles et solutions d'IA, avec les bénéfices clients obtenus.",
};

export default function RealisationsPage() {
  return (
    <>
      <section className="phead wrap">
        <span className="eyebrow">Réalisations</span>
        <h1 className="h-1">Du travail concret, des résultats mesurables.</h1>
        <p className="lead">Une sélection de projets représentatifs de notre savoir-faire. Les marques sont des exemples ; les résultats illustrent le type d'impact que nous visons à chaque mission.</p>
      </section>

      <section className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <Reveal><ProjectsFilter projects={PROJECTS} /></Reveal>
      </section>

      <CTASection title="Votre projet est le prochain." text="Parlons-en 30 minutes, gratuitement. On vous montre comment on s'y prendrait pour vous." secondaryHref="/services" secondaryLabel="Voir les services" />
    </>
  );
}
