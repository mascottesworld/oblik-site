"use client";
import { useState } from "react";
import { WEB3FORMS_KEY } from "@/lib/site";

const empty = { nom: "", email: "", entreprise: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [note, setNote] = useState("");

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: false });
  };

  const validate = () => {
    const errs = {};
    if (!form.nom.trim()) errs.nom = true;
    if (!/.+@.+\..+/.test(form.email)) errs.email = true;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setNote("Indiquez au moins un nom et un e-mail valide.");
      return;
    }
    setStatus("sending");
    setNote("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "Nouvelle demande de rendez-vous — site OBLIK",
          from_name: "Site OBLIK",
          name: form.nom,
          email: form.email,
          entreprise: form.entreprise || "—",
          message: form.message || "—",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("done");
      } else {
        setStatus("error");
        setNote("L'envoi a échoué. Réessayez ou écrivez-nous directement par e-mail.");
      }
    } catch {
      setStatus("error");
      setNote("Connexion impossible. Vérifiez votre réseau et réessayez.");
    }
  };

  if (status === "done") {
    return (
      <div className="card-form">
        <div className="book-success" role="status">
          <div className="ok-ic" aria-hidden="true">
            <svg width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M6 15l6 6L24 7" /></svg>
          </div>
          <h3>Merci {form.nom.trim().split(" ")[0]} !</h3>
          <p>Votre demande de rendez-vous a bien été envoyée. On revient vers vous sous 24 h ouvrées.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card-form">
      <p className="form-step__label">Demande de rendez-vous</p>
      <div className="divider" />

      <form onSubmit={onSubmit} noValidate>
        <div className="form-row">
          <div className="field">
            <label htmlFor="nom">Nom <span className="req">*</span></label>
            <input id="nom" name="nom" value={form.nom} onChange={onChange}
              className={errors.nom ? "err" : ""} placeholder="Camille Durand" />
          </div>
          <div className="field">
            <label htmlFor="email">E-mail <span className="req">*</span></label>
            <input id="email" name="email" type="email" value={form.email} onChange={onChange}
              className={errors.email ? "err" : ""} placeholder="camille@entreprise.fr" />
          </div>
        </div>
        <div className="field">
          <label htmlFor="entreprise">Entreprise</label>
          <input id="entreprise" name="entreprise" value={form.entreprise} onChange={onChange} placeholder="Nom de votre société" />
        </div>
        <div className="field">
          <label htmlFor="message">Votre projet en deux lignes</label>
          <textarea id="message" name="message" value={form.message} onChange={onChange} placeholder="On aimerait créer…" />
        </div>
        <button type="submit" className="btn btn--primary form-submit btn--lg" disabled={status === "sending"}>
          {status === "sending" ? "Envoi…" : <>Envoyer ma demande <span className="ar">→</span></>}
        </button>
        <p className={`form-foot${note ? " err" : ""}`}>
          {note || "Réponse sous 24 h ouvrées · vos données restent confidentielles"}
        </p>
      </form>
    </div>
  );
}
