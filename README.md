# OBLIK — Site Next.js (thème sombre premium)

Site vitrine de l'agence digitale OBLIK. Next.js 14 (App Router), design sombre/futuriste, optimisé conversion et **sans éléments marketing inventés** (pas de fausses stats, faux avis ni faux logos clients).

## Démarrer en local

```bash
npm install
npm run dev      # http://localhost:3000
```

## Mettre en ligne (Vercel)

1. Poussez ce dossier sur un dépôt GitHub.
2. Sur Vercel : **New Project → Import** le dépôt → **Deploy**. Aucune configuration nécessaire.
   (Next.js est détecté automatiquement ; les polices Google se chargent en ligne.)

```bash
# ou en production locale
npm run build && npm start
```

## Pages

| Route            | Page                                   |
|------------------|----------------------------------------|
| `/`              | Accueil (hero immersif, services, réalisations, méthode) |
| `/services`      | Services détaillés + méthode + FAQ     |
| `/realisations`  | Réalisations filtrables                |
| `/tarifs`        | Tarifs (formules + à la carte)         |
| `/a-propos`      | À propos / approche                    |
| `/contact`       | Contact + réservation                  |

## Tout se personnalise dans `lib/site.js`

- `CALENDLY_URL` — **remplacez le lien placeholder par votre vraie URL Calendly**
- `CONTACT` — e-mail, téléphone, adresse
- `SERVICES`, `PROJECTS`, `VALUES`, `PROCESS`, `FAQ`, `TRUST`, `NAV`
- Couleurs & styles → variables CSS dans `app/globals.css` (`:root`)

## Crédibilité (à compléter avant prospection)

Les **projets** (Bella Napoli, MoveFit, DataPilot…) sont des **exemples/concepts** : remplacez-les
par vos vrais cas dès que possible. Aucun chiffre de performance n'est affiché tant qu'il n'est pas réel.

## Formulaire de contact

Le formulaire poste vers `app/api/contact/route.js`, qui valide et journalise la demande
(visible dans les logs Vercel). 👉 Pour recevoir un e-mail, branchez Resend/SendGrid/Nodemailer
à l'endroit indiqué en commentaire. Aucun outil externe n'est requis pour que le site fonctionne.

## Réservation d'appel

Tous les boutons « Réserver un appel » ouvrent `CALENDLY_URL` (placeholder) dans un nouvel onglet.
