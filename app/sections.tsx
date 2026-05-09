"use client";

import { useState, type FormEvent } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "ok" | "err">("idle");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setState("err");
      return;
    }
    setState("loading");
    setTimeout(() => setState("ok"), 700);
  }

  return (
    <section className="saule-section saule-newsletter-section">
      <div className="saule-container">
        <div className="saule-newsletter-card">
          <div className="saule-newsletter-text">
            <span className="saule-eyebrow">Le journal de l'atelier</span>
            <h2>
              Une lettre. <em>Quatre fois l'an.</em>
            </h2>
            <p>
              Photos d'atelier, dates des prochaines fournées, et accès en
              avant-première aux séries limitées.
            </p>
          </div>

          <div className="saule-newsletter-form-wrap">
            {state === "ok" ? (
              <div className="saule-newsletter-success" role="status">
                <div className="saule-confirm-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12L10 17L19 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p>
                  Merci. <br />
                  À très vite dans votre boîte aux lettres.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="saule-newsletter-form" noValidate>
                <input
                  type="email"
                  placeholder="vous@exemple.fr"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (state !== "idle") setState("idle");
                  }}
                  aria-label="Email"
                  aria-invalid={state === "err"}
                  required
                />
                <button
                  type="submit"
                  className="saule-btn saule-btn-primary"
                  disabled={state === "loading"}
                >
                  {state === "loading" ? "Envoi…" : "S'inscrire"}
                </button>
                {state === "err" && (
                  <span className="saule-form-err" role="alert">
                    Adresse email invalide.
                  </span>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "Combien de temps pour fabriquer une pièce ?",
    a: "Trois jours de travail par pièce, étalés sur trois semaines. Tournage, séchage lent, première cuisson, émaillage, deuxième cuisson. La cuisson au four à bois dure 36 heures.",
  },
  {
    q: "Puis-je commander une teinte sur mesure ?",
    a: "Oui — sur les pièces qui ne sont pas issues d'une fournée existante. Le délai passe alors à six à huit semaines. Écrivez-nous à bonjour@saule.fr en précisant la teinte souhaitée.",
  },
  {
    q: "Les pièces vont-elles au lave-vaisselle ?",
    a: "La Coupe N°01 va au lave-vaisselle (cycle doux, 40°C). Les vases sont décoratifs et se nettoient à l'eau tiède, sans détergent agressif.",
  },
  {
    q: "Comment est emballée la commande ?",
    a: "Caisse en bois, calage en papier recyclé, carte signée à la main. Livraison soignée incluse, suivie. Délai 5 à 8 jours ouvrés en France métropolitaine.",
  },
  {
    q: "Reprenez-vous une pièce abîmée ?",
    a: "Oui, à vie. Nous proposons un service de kintsugi — réparation à la résine et poudre dorée — pour redonner une seconde vie à votre pièce.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="saule-section">
      <div className="saule-container">
        <div className="saule-section-head">
          <div>
            <span className="saule-eyebrow">Questions fréquentes</span>
            <h2 style={{ marginTop: 16 }}>
              Avant de <em>passer commande.</em>
            </h2>
          </div>
          <div>
            <p>
              Notre équipe est joignable du mardi au samedi de 10h à 18h, par
              email à <a href="mailto:bonjour@saule.fr">bonjour@saule.fr</a> ou
              au 03 80 00 00 00.
            </p>
          </div>
        </div>

        <div className="saule-faq">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`saule-faq-item ${isOpen ? "saule-faq-open" : ""}`}>
                <button
                  type="button"
                  className="saule-faq-trigger"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    className="saule-faq-chevron"
                    aria-hidden
                  >
                    <path
                      d="M6 8L10 12L14 8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <div className="saule-faq-panel">
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  {
    name: "Camille L.",
    city: "Paris XI",
    rating: 5,
    text: "Reçu hier — la pièce est encore plus belle qu'en photo. Le grain de la terre, l'irrégularité du col… on sent la main. Emballage à la hauteur.",
  },
  {
    name: "Antoine D.",
    city: "Lyon",
    rating: 5,
    text: "Deuxième commande chez Saule. Une coupe cette fois-ci pour ma compagne. Service impeccable, livraison soignée, et ça change tout dans la pièce.",
  },
  {
    name: "Inès B.",
    city: "Bordeaux",
    rating: 5,
    text: "Le Vase N°02 trône sur ma cheminée avec une branche d'olivier. Mes invités me demandent systématiquement où je l'ai trouvé. Saule a toute mon adresse.",
  },
  {
    name: "Marc R.",
    city: "Bruxelles",
    rating: 4,
    text: "Délai un peu long (8 jours pour la Belgique) mais la qualité justifie l'attente. Carte manuscrite très touchante. Je recommanderai.",
  },
];

export function Testimonials() {
  return (
    <section className="saule-section saule-testimonials-section">
      <div className="saule-container">
        <div className="saule-section-head">
          <div>
            <span className="saule-eyebrow">Avis clients · 4,9 / 5</span>
            <h2 style={{ marginTop: 16 }}>
              Ce qu'ils en <em>disent.</em>
            </h2>
          </div>
          <div>
            <p>
              Plus de 240 commandes livrées depuis l'ouverture de l'atelier.
              Chaque pièce part avec un mot signé à la main.
            </p>
          </div>
        </div>

        <div className="saule-testimonials">
          {TESTIMONIALS.map((t, i) => (
            <article key={i} className="saule-testimonial">
              <div className="saule-stars" aria-label={`${t.rating} sur 5`}>
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} filled={idx < t.rating} />
                ))}
              </div>
              <p>« {t.text} »</p>
              <footer>
                <strong>{t.name}</strong>
                <span>{t.city}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
      <path
        d="M7 1L8.85 4.74L13 5.34L10 8.27L10.71 12.4L7 10.45L3.29 12.4L4 8.27L1 5.34L5.15 4.74L7 1Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
