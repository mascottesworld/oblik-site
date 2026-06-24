import Link from "next/link";
import Logo from "./Logo";
import { CONTACT } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__top">
          <div className="foot__brand">
            <Link href="/" className="brand"><Logo /></Link>
            <p>Studio digital. Sites web, applications mobiles et solutions d&apos;IA — conçus, codés et automatisés au même endroit.</p>
          </div>
          <div className="foot__cols">
            <div className="foot__col">
              <h5>Services</h5>
              <Link href="/services#web">Sites web</Link>
              <Link href="/services#mobile">Applications mobiles</Link>
              <Link href="/services#ia">Solutions IA</Link>
              <Link href="/services#branding">Branding &amp; UI/UX</Link>
            </div>
            <div className="foot__col">
              <h5>Studio</h5>
              <Link href="/realisations">Réalisations</Link>
              <Link href="/tarifs">Tarifs</Link>
              <Link href="/a-propos">À propos</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div className="foot__col">
              <h5>Contact</h5>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <Link href="/contact">Réserver un appel</Link>
            </div>
          </div>
        </div>
        <div className="foot__bottom">
          <span>© {new Date().getFullYear()} OBLIK Studio</span>
          <span>Mentions légales · Confidentialité</span>
        </div>
      </div>
    </footer>
  );
}
