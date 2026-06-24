// =========================================================
//  OBLIK — contenu centralisé (modifiez tout ici)
// =========================================================

// Clé publique Web3Forms — les demandes du formulaire arrivent sur l'e-mail ci-dessous
export const WEB3FORMS_KEY = "f9f88330-6683-444c-8551-16e74cdc000e";

export const CONTACT = {
  email: "mehdi.helimi@gmail.com",
  phone: "07 81 35 37 94",
  phoneHref: "tel:+33781353794",
  address: "Paris · à distance",
};

export const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

// Arguments honnêtes (pas de statistiques inventées)
export const TRUST = [
  { icon: "spark", label: "Studio indépendant" },
  { icon: "bolt", label: "Du design au déploiement" },
  { icon: "shield", label: "Devis gratuit · sans engagement" },
];

export const SERVICES = [
  {
    id: "web", num: "01", icon: "web",
    title: "Sites web",
    short: "Sites vitrines, e-commerce et landing pages. Design premium, optimisés SEO et conversions.",
    long: "Des sites rapides, élégants et taillés pour convertir. On code des expériences que vos clients aiment et que vos équipes peuvent gérer sans développeur.",
    tags: ["Vitrine", "E-commerce", "Landing pages", "SEO"],
    bullets: [
      "Sites vitrines & institutionnels qui inspirent confiance",
      "Boutiques e-commerce optimisées pour la vente",
      "Landing pages pensées pour vos campagnes",
      "Performance, référencement (SEO) & analytics inclus",
    ],
    price: "Sur devis · selon périmètre",
  },
  {
    id: "mobile", num: "02", icon: "mobile",
    title: "Applications mobiles",
    short: "Apps iOS / Android sur-mesure. MVP rapides, expérience utilisateur fluide et performante.",
    long: "Des applications iOS et Android natives ou cross-platform, et des MVP pour tester votre idée sur le marché avant d'investir lourd.",
    tags: ["iOS", "Android", "MVP", "Cross-platform"],
    bullets: [
      "Apps iOS & Android à partir d'une seule base de code",
      "MVP livré vite pour valider votre marché",
      "Notifications, paiement, mode hors-ligne",
      "Publication sur l'App Store & Google Play incluse",
    ],
    price: "Sur devis · selon périmètre",
  },
  {
    id: "ia", num: "03", icon: "ia",
    title: "Solutions IA",
    short: "Automatisation, chatbots, agents IA, analyse de données. Gagnez du temps, augmentez vos ventes.",
    long: "On branche l'intelligence artificielle là où elle compte : moins de tâches répétitives, plus de leads, des clients servis plus vite.",
    tags: ["Chatbots", "Automatisation", "Agents IA", "Données"],
    bullets: [
      "Chatbots & assistants entraînés sur vos données",
      "Automatisation des workflows reliée à vos outils",
      "Agents IA : tri, relances, qualification",
      "Analyse de données & tableaux de bord",
    ],
    price: "Audit IA offert · puis sur devis",
  },
  {
    id: "branding", num: "04", icon: "branding",
    title: "Branding & UI/UX",
    short: "Identité visuelle, logo, charte graphique et design d'interface qui marquent les esprits.",
    long: "Une identité claire et mémorable, déclinée sur tous vos supports. Du logo au design system, on rend votre marque cohérente et désirable.",
    tags: ["Logo", "Identité", "UX/UI", "Design system"],
    bullets: [
      "Logo & identité visuelle complète",
      "Charte graphique & design system réutilisable",
      "Maquettes UX/UI prototypées et testées",
      "Kit de marque prêt pour le print & le web",
    ],
    price: "Sur devis · selon périmètre",
  },
];

export const PROCESS = [
  { n: 1, title: "Cadrage", text: "Objectifs, cibles et budget. Un périmètre net et un prix ferme avant de commencer." },
  { n: 2, title: "Design", text: "Maquettes et prototype cliquable validés avant la moindre ligne de code." },
  { n: 3, title: "Développement", text: "On construit par étapes livrables, testables chaque semaine sur un environnement réel." },
  { n: 4, title: "Lancement", text: "Mise en ligne, mesure et optimisation. On reste en appui après la livraison." },
];

// Projets présentés comme concepts/exemples — aucune métrique inventée
export const PROJECTS = [
  {
    id: "bella-napoli", client: "Bella Napoli", type: "Site vitrine · Restaurant", cat: "web",
    title: "Bella Napoli",
    desc: "Site vitrine élégant avec menu en ligne et réservation, pensé pour donner faim dès le premier écran.",
    tags: ["Vitrine", "Réservation", "SEO local"],
  },
  {
    id: "movefit", client: "MoveFit", type: "Application mobile · Sport & Bien-être", cat: "mobile",
    title: "MoveFit",
    desc: "Application mobile de coaching : programmes personnalisés, suivi des séances et rappels.",
    tags: ["iOS", "Android", "Coaching"],
  },
  {
    id: "datapilot", client: "DataPilot", type: "Dashboard IA · Analyse de données", cat: "ia",
    title: "DataPilot",
    desc: "Tableau de bord qui agrège les données, met en avant les tendances et génère les rapports.",
    tags: ["Dashboard", "IA", "Dataviz"],
  },
  {
    id: "nova-immo", client: "Nova Immo", type: "Site web · Agence immobilière", cat: "web",
    title: "Nova Immo",
    desc: "Portail immobilier avec recherche de biens, fiches détaillées et prise de contact simplifiée.",
    tags: ["Web", "Recherche", "Contact"],
  },
  {
    id: "atelier-lumen", client: "Atelier Lumen", type: "Identité de marque · Branding", cat: "brand",
    title: "Atelier Lumen",
    desc: "Identité visuelle complète : logo, palette, typographies et design system cohérent.",
    tags: ["Logo", "Identité", "Design system"],
  },
  {
    id: "cumulo", client: "Cumulo", type: "Assistant IA · Service client", cat: "ia",
    title: "Cumulo",
    desc: "Assistant IA qui répond aux questions courantes et transmet les demandes complexes à l'équipe.",
    tags: ["Chatbot", "Support", "Automatisation"],
  },
];

export const FILTERS = [
  { key: "all", label: "Tout" },
  { key: "web", label: "Sites web" },
  { key: "mobile", label: "Applications" },
  { key: "ia", label: "Solutions IA" },
  { key: "brand", label: "Branding" },
];

export const VALUES = [
  { icon: "spark", title: "Sur-mesure", text: "Pas de template recyclé. Chaque projet est conçu pour votre marque et vos objectifs." },
  { icon: "shield", title: "Transparence", text: "Périmètre clair, prix ferme, points réguliers. Vous savez toujours où en est votre projet." },
  { icon: "bolt", title: "Réactivité", text: "Une équipe resserrée, des décisions rapides, des livrables que vous voyez avancer chaque semaine." },
  { icon: "layers", title: "Sous un même toit", text: "Design, développement et IA dans la même équipe — plus de cohérence, moins d'intermédiaires." },
];

export const FAQ = [
  { q: "Comment se passe un projet avec OBLIK ?", a: "On commence par un échange gratuit pour cadrer votre besoin. On vous remet ensuite une proposition claire avec périmètre, calendrier et prix ferme, puis on avance par étapes que vous validez au fur et à mesure." },
  { q: "Quels sont vos tarifs ?", a: "Chaque projet est unique : le prix dépend du périmètre. On vous remet toujours un devis détaillé et ferme après le premier échange, sans surprise en cours de route." },
  { q: "Travaillez-vous avec startups et PME ?", a: "Oui. On accompagne aussi bien le lancement d'un MVP que la refonte d'un site existant ou l'automatisation d'un service interne." },
  { q: "Qui réalise le travail ?", a: "Vous échangez directement avec l'équipe qui conçoit et développe votre projet — pas d'intermédiaire commercial." },
  { q: "Et après la mise en ligne ?", a: "On propose un suivi : maintenance, évolutions et optimisation. Vous restez propriétaire de l'ensemble du code et des accès." },
];

// Prix indicatifs HT — marché français 2025/2026, positionnement studio indépendant
export const PRICING = [
  {
    name: "Site vitrine",
    from: "2 500 €",
    tagline: "Indépendants, TPE, marques qui veulent exister en ligne.",
    features: [
      "3 à 6 pages sur-mesure, design premium",
      "100 % responsive mobile",
      "SEO de base + formulaire de contact",
      "Mise en ligne & prise en main incluses",
    ],
    featured: false,
  },
  {
    name: "E-commerce & sur-mesure",
    from: "6 000 €",
    tagline: "Boutiques en ligne et plateformes avec espace client.",
    features: [
      "Catalogue, panier & paiement sécurisé",
      "Espace client / back-office",
      "Optimisé conversion & SEO",
      "Intégrations (Stripe, outils métier…)",
    ],
    featured: true,
  },
  {
    name: "Application & MVP",
    from: "9 000 €",
    tagline: "iOS & Android, ou MVP pour valider votre idée vite.",
    features: [
      "App iOS & Android (une base de code)",
      "Prototype validé avant développement",
      "Notifications, comptes, paiement",
      "Publication sur les stores incluse",
    ],
    featured: false,
  },
];

export const PRICING_EXTRA = [
  { name: "Landing page", from: "dès 900 €", note: "Page unique orientée conversion (campagnes, lancement)." },
  { name: "Branding & identité", from: "dès 1 800 €", note: "Logo, charte graphique et design system." },
  { name: "Solutions IA & automatisation", from: "dès 2 500 €", note: "Chatbot, agents, workflows reliés à vos outils." },
  { name: "Maintenance & évolutions", from: "dès 90 €/mois", note: "Mises à jour, support et optimisation continue." },
];
