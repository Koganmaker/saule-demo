"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BackLink, type VaseColor } from "../components";
import { COLOR_OPTIONS, getProduct, PRODUCTS } from "../products";
import { useCartRemoved } from "../cart";

function CheckoutInner() {
  const search = useSearchParams();
  const slug = search.get("p") ?? PRODUCTS[0].slug;
  const product = getProduct(slug) ?? PRODUCTS[0];
  const qty = Math.max(1, Math.min(5, Number(search.get("q") ?? 1)));
  const colorParam = search.get("c") as VaseColor | null;
  const color: VaseColor = colorParam ?? product.defaultColor;
  const colorLabel = COLOR_OPTIONS.find((c) => c.id === color)?.label ?? "";

  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { removed, setRemoved } = useCartRemoved();
  const [card, setCard] = useState("");
  const [exp, setExp] = useState("");

  const subtotal = removed ? 0 : product.price * qty;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setConfirmed(true);
    }, 900);
  }

  function formatCard(value: string) {
    return value
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  }
  function formatExp(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }

  return (
    <section className="saule-checkout">
      <div className="saule-container">
        <BackLink />

        <div style={{ marginBottom: 32, fontSize: 13, color: "var(--saule-ink-soft)" }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
            Maison
          </Link>
          {"  /  "}
          <Link
            href={`/produit/${product.slug}`}
            style={{ color: "inherit", textDecoration: "none" }}
          >
            {product.name}
          </Link>
          {"  /  "}
          <span style={{ color: "var(--saule-ink)" }}>Paiement</span>
        </div>

        <h1>Finaliser la commande</h1>
        <p className="saule-lede">
          Paiement sécurisé. Aucune information n'est conservée — démo visuelle.
        </p>

        <div className="saule-checkout-grid">
          <form onSubmit={handleSubmit}>
            <div className="saule-form-section">
              <h2>Coordonnées</h2>
              <div className="saule-form-grid">
                <div className="saule-field full">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="vous@exemple.fr"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>
            </div>

            <div className="saule-form-section">
              <h2>Livraison</h2>
              <div className="saule-form-grid">
                <div className="saule-field">
                  <label htmlFor="firstname">Prénom</label>
                  <input id="firstname" type="text" required autoComplete="given-name" />
                </div>
                <div className="saule-field">
                  <label htmlFor="lastname">Nom</label>
                  <input id="lastname" type="text" required autoComplete="family-name" />
                </div>
                <div className="saule-field full">
                  <label htmlFor="address">Adresse</label>
                  <input
                    id="address"
                    type="text"
                    placeholder="12 rue des Carmes"
                    required
                    autoComplete="street-address"
                  />
                </div>
                <div className="saule-field">
                  <label htmlFor="zip">Code postal</label>
                  <input id="zip" type="text" required autoComplete="postal-code" />
                </div>
                <div className="saule-field">
                  <label htmlFor="city">Ville</label>
                  <input id="city" type="text" required autoComplete="address-level2" />
                </div>
                <div className="saule-field full">
                  <label htmlFor="country">Pays</label>
                  <select id="country" required defaultValue="FR">
                    <option value="FR">France</option>
                    <option value="BE">Belgique</option>
                    <option value="CH">Suisse</option>
                    <option value="LU">Luxembourg</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="saule-form-section">
              <h2 style={{ display: "flex", alignItems: "center" }}>
                <span>Paiement</span>
                <span className="saule-cardbrand">
                  <span>VISA</span>
                  <span>MC</span>
                  <span>AMEX</span>
                </span>
              </h2>
              <div className="saule-form-grid">
                <div className="saule-field full">
                  <label htmlFor="card">Numéro de carte</label>
                  <input
                    id="card"
                    type="text"
                    inputMode="numeric"
                    placeholder="4242 4242 4242 4242"
                    value={card}
                    onChange={(e) => setCard(formatCard(e.target.value))}
                    required
                  />
                </div>
                <div className="saule-field">
                  <label htmlFor="exp">Expiration</label>
                  <input
                    id="exp"
                    type="text"
                    inputMode="numeric"
                    placeholder="MM/AA"
                    value={exp}
                    onChange={(e) => setExp(formatExp(e.target.value))}
                    required
                  />
                </div>
                <div className="saule-field">
                  <label htmlFor="cvc">CVC</label>
                  <input
                    id="cvc"
                    type="text"
                    inputMode="numeric"
                    placeholder="123"
                    maxLength={4}
                    required
                  />
                </div>
                <div className="saule-field full">
                  <label htmlFor="cardname">Nom sur la carte</label>
                  <input id="cardname" type="text" required autoComplete="cc-name" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="saule-btn saule-btn-primary"
              style={{ width: "100%", padding: "18px 28px", fontSize: 15 }}
              disabled={submitting || removed}
            >
              {removed
                ? "Panier vide"
                : submitting
                ? "Traitement…"
                : `Confirmer ma commande — ${subtotal} €`}
            </button>
            <p
              style={{
                marginTop: 16,
                fontSize: 12,
                color: "var(--saule-ink-soft)",
                textAlign: "center",
                lineHeight: 1.6,
              }}
            >
              En validant, vous acceptez nos conditions de vente. Démo : aucun
              prélèvement ne sera effectué.
            </p>
          </form>

          <aside className="saule-summary">
            <h2>Votre panier</h2>

            {removed ? (
              <div className="saule-summary-empty">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  aria-hidden
                >
                  <circle
                    cx="24"
                    cy="24"
                    r="22"
                    stroke="currentColor"
                    strokeOpacity="0.18"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M16 20h16l-1.5 14a2 2 0 0 1-2 1.8h-9a2 2 0 0 1-2-1.8L16 20Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M20 20v-3a4 4 0 0 1 8 0v3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <p>Votre panier est vide.</p>
                <Link
                  href="/#collection"
                  className="saule-btn saule-btn-ghost"
                >
                  Voir la collection
                </Link>
                <button
                  type="button"
                  className="saule-summary-undo"
                  onClick={() => setRemoved(false)}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M3.5 7.5L1.5 5.5L3.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M1.5 5.5H8.5C10.7 5.5 12.5 7.3 12.5 9.5C12.5 11.7 10.7 13 8.5 13"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Annuler la suppression
                </button>
              </div>
            ) : (
              <>
                <div className="saule-summary-item">
                  <div className="saule-summary-item-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.image} alt={product.imageAlt} />
                  </div>
                  <div className="saule-summary-item-info">
                    <h3>{product.name}</h3>
                    <p>
                      {colorLabel} · {product.height}
                      <br />
                      {product.edition} · Quantité {qty}
                    </p>
                  </div>
                  <div className="saule-summary-item-price">{subtotal} €</div>
                  <button
                    type="button"
                    className="saule-summary-remove"
                    onClick={() => setRemoved(true)}
                    aria-label="Retirer du panier"
                    title="Retirer du panier"
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                      <path
                        d="M3 3l6 6M9 3l-6 6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>

                <div className="saule-summary-totals">
                  <div className="saule-summary-row">
                    <span>Sous-total</span>
                    <span>{subtotal.toFixed(2).replace(".", ",")} €</span>
                  </div>
                  <div className="saule-summary-row">
                    <span>Livraison soignée</span>
                    <span>Offerte</span>
                  </div>
                  <div className="saule-summary-row">
                    <span>TVA incluse (20 %)</span>
                    <span>{(subtotal / 6).toFixed(2).replace(".", ",")} €</span>
                  </div>
                  <div className="saule-summary-row total">
                    <span>Total</span>
                    <span>{subtotal.toFixed(2).replace(".", ",")} €</span>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 24,
                    paddingTop: 20,
                    borderTop: "1px solid var(--saule-line)",
                    fontSize: 12,
                    lineHeight: 1.7,
                    color: "var(--saule-ink-soft)",
                  }}
                >
                  <strong style={{ color: "var(--saule-ink)", fontWeight: 500 }}>
                    Emballage soigné
                  </strong>
                  <br />
                  Chaque pièce part dans une caisse en bois, calée dans du
                  papier recyclé. Une carte signée à la main est jointe.
                </div>
              </>
            )}
          </aside>
        </div>
      </div>

      {confirmed && (
        <div className="saule-confirm" role="dialog" aria-modal="true">
          <div className="saule-confirm-card">
            <div className="saule-confirm-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12L10 17L19 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="saule-eyebrow">Commande N°2026-0023</span>
            <h2>Merci pour votre confiance.</h2>
            <p>
              Votre {product.name} sera tournée, cuite et expédiée sous 8 jours.
              Un email de suivi vient de partir.
            </p>
            <Link href="/" className="saule-btn saule-btn-primary">
              Retour à la maison
            </Link>
            <div
              style={{
                marginTop: 24,
                fontSize: 11,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--saule-ink-soft)",
              }}
            >
              Démo Studio K
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutInner />
    </Suspense>
  );
}
