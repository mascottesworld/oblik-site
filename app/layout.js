import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://oblik.studio"),
  title: {
    default: "OBLIK — Agence digitale · Sites web, applications mobiles & IA",
    template: "%s · OBLIK",
  },
  description:
    "OBLIK conçoit des sites web, applications mobiles et solutions d'IA sur-mesure pour les entreprises. Du design au déploiement. Réservez un appel gratuit.",
  keywords: ["agence digitale", "création site web", "application mobile", "solution IA", "automatisation", "développement", "branding"],
  openGraph: {
    title: "OBLIK — Agence digitale premium",
    description: "Sites web, applications mobiles et IA, conçus pour convertir.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport = { themeColor: "#08080F" };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
