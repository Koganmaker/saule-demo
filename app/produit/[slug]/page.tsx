"use client";

import { useState, use } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { BackLink, type VaseColor } from "../../components";
import { COLOR_OPTIONS, getProduct, PRODUCTS } from "../../products";
import { WishlistHeart } from "../../wishlist";
import { useCartRemoved } from "../../cart";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = getProduct(slug);
  if (!product) notFound();

  const router = useRouter();
  const { setRemoved } = useCartRemoved();
  const [color, setColor] = useState<VaseColor>(product.defaultColor);
  const [viewIdx, setViewIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(false);

  const mainImage = product.gallery[viewIdx] ?? product.image;
  const colorLabel = COLOR_OPTIONS.find((c) => c.id === color)?.label ?? "";
  const others = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 2);
  const lowStock = product.editionRemaining <= 10;
  const stockPct = Math.min(
    100,
    Math.round(((product.editionTotal - product.editionRemaining) / product.editionTotal) * 100)
  );

  function addToCart() {
    setRemoved(false); // re-remplit le panier (annule une suppression précédente)
    setToast(true);
    setTimeout(
      () =>
        router.push(
          `/checkout?p=${slug}&q=${qty}&c=${color}`
        ),
      900
    );
  }

  return (
    <section className="saule-product">
      <div className="saule-container">
        <BackLink />

        <div style={{ marginBottom: 32, fontSize: 13, color: "var(--saule-ink-soft)" }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
            Maison
          </Link>
          {"  /  "}
          <Link
            href="/#collection"
            style={{ color: "inherit", textDecoration: "none" }}
          >
            Collection
          </Link>
          {"  /  "}
          <span style={{ color: "var(--saule-ink)" }}>{product.name}</span>
        </div>

        <div className="saule-product-grid">
          <div className="saule-gallery">
            <div className="saule-gallery-main">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={mainImage}
                src={mainImage}
                alt={product.imageAlt}
                className="saule-product-img saule-reveal"
                loading="eager"
              />
            </div>
            <div className="saule-gallery-thumbs">
              {product.gallery.map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  type="button"
                  onClick={() => setViewIdx(i)}
                  className={`saule-thumb ${viewIdx === i ? "saule-thumb-active" : ""}`}
                  aria-label={`Vue ${i + 1}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          <div className="saule-product-info">
            <span className="saule-eyebrow">{product.edition}</span>
            <div className="saule-product-headrow">
              <h1>{product.name}</h1>
              <WishlistHeart slug={product.slug} />
            </div>
            <div className="saule-price">{product.price} €</div>
            <div className="saule-price-note">
              Livraison incluse · Délai 5 à 8 jours ouvrés
            </div>

            <div className={`saule-stock ${lowStock ? "saule-stock-low" : ""}`}>
              <div className="saule-stock-bar">
                <div className="saule-stock-fill" style={{ width: `${stockPct}%` }} />
              </div>
              <p>
                <strong>
                  {lowStock ? "Plus que" : ""} {product.editionRemaining} pièces
                </strong>{" "}
                disponibles sur {product.editionTotal} ·{" "}
                <span className="saule-stock-meta">
                  Pièce N°{product.editionTotal - product.editionRemaining + 1}
                </span>
              </p>
            </div>

            {product.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <div className="saule-options">
              <div className="saule-options-row">
                <span className="saule-options-label">
                  Teinte ·{" "}
                  <span style={{ color: "var(--saule-ink)" }}>{colorLabel}</span>
                </span>
                <div className="saule-swatches">
                  {COLOR_OPTIONS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`saule-swatch ${color === c.id ? "saule-swatch-active" : ""}`}
                      style={{ background: c.swatch }}
                      onClick={() => setColor(c.id)}
                      aria-label={c.label}
                    />
                  ))}
                </div>
              </div>

              <div className="saule-options-row">
                <span className="saule-options-label">Quantité</span>
                <div className="saule-qty">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Diminuer"
                  >
                    −
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(5, q + 1))}
                    aria-label="Augmenter"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="saule-cta-row">
              <button
                type="button"
                onClick={addToCart}
                className="saule-btn saule-btn-primary"
              >
                Ajouter au panier — {product.price * qty} €
              </button>
            </div>

            <dl className="saule-spec">
              <dt>Hauteur</dt>
              <dd>{product.height}</dd>
              <dt>Diamètre</dt>
              <dd>{product.diameter}</dd>
              <dt>Poids</dt>
              <dd>{product.weight}</dd>
              <dt>Matière</dt>
              <dd>Grès tourné, émail mat</dd>
              <dt>Cuisson</dt>
              <dd>Four à bois, 1 280 °C</dd>
              <dt>Origine</dt>
              <dd>Beaune, Bourgogne</dd>
            </dl>
          </div>
        </div>

        {others.length > 0 && (
          <div style={{ marginTop: 96, paddingTop: 56, borderTop: "1px solid var(--saule-line)" }}>
            <span className="saule-eyebrow">Continuer la visite</span>
            <h2 style={{ fontSize: 32, marginTop: 12, marginBottom: 32 }}>
              Aussi en collection
            </h2>
            <div className="saule-collection">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  href={`/produit/${p.slug}`}
                  className="saule-card saule-card-glass"
                >
                  <div className="saule-card-visual">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      className="saule-product-img"
                      loading="lazy"
                    />
                    <WishlistHeart slug={p.slug} />
                  </div>
                  <div className="saule-card-meta">
                    <div>
                      <h3>{p.name}</h3>
                      <p>{p.subtitle}</p>
                    </div>
                    <span className="saule-card-price">{p.price} €</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {toast && (
        <div className="saule-toast" role="status" aria-live="polite">
          <div className="saule-toast-icon">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8L7 12L13 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <strong>Ajouté au panier</strong>
            <span>{product.name} · {colorLabel} · ×{qty}</span>
          </div>
        </div>
      )}
    </section>
  );
}
