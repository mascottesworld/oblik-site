import { NextResponse } from "next/server";

// Reçoit les demandes du formulaire de contact.
// Pour l'instant : validation + log serveur (aucun outil externe).
// 👉 Pour envoyer un vrai e-mail plus tard, branchez ici un service
//    comme Resend, SendGrid ou Nodemailer (1 appel à ajouter).
export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  const { nom, email } = data || {};
  const emailOk = typeof email === "string" && /.+@.+\..+/.test(email);
  if (!nom || !nom.trim() || !emailOk) {
    return NextResponse.json({ ok: false, error: "Nom et e-mail valides requis." }, { status: 422 });
  }

  // Trace côté serveur (visible dans les logs Vercel / terminal)
  console.log("[OBLIK] Nouvelle demande de contact :", {
    nom: data.nom,
    email: data.email,
    entreprise: data.entreprise || "—",
    message: data.message || "—",
    date: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
