import Link from "next/link";
import { PRODUCTS, HERO_IMAGE } from "./products";
import { WishlistHeart } from "./wishlist";
import { Newsletter, Faq, Testimonials } from "./sections";

export default function SauleHome() {
  const featured = PRODUCTS.find((p) => p.featured) ?? PRODUCTS[0];

  return (
    <>
      <section className="saule-hero">
        <div className="saule-container">
          <div className="saule-hero-grid">
            <div className="saule-reveal">
              <span className="saule-eyebrow">Atelier de céramique — depuis 2019</span>
              <h1>
                <span className="saule-hero-word" style={{ animationDelay: "0.1s" }}>
                  La
                </span>{" "}
                <span className="saule-hero-word" style={{ animationDelay: "0.22s" }}>
                  terre,
                </span>
                <br />
                <span className="saule-hero-word" style={{ animationDelay: "0.38s" }}>
                  lentement
                </span>{" "}
                <em className="saule-hero-em" style={{ animationDelay: "0.6s" }}>
                  apprivoisée.
                </em>
              </h1>
              <p>
                Saule est un atelier de poterie installé en Bourgogne. Trois
                pièces signatures, tournées à la main, cuites au four à bois —
                éditées chaque année en série limitée.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="#collection" className="saule-btn saule-btn-primary">
                  Voir la collection
                </a>
                <a href="#histoire" className="saule-btn saule-btn-ghost">
                  Notre histoire
                </a>
              </div>
              <div className="saule-hero-meta">
                <div>
                  <strong>Édition 2026</strong>
                  Trois pièces, séries limitées
                </div>
                <div>
                  <strong>Bourgogne</strong>
                  Terre locale, four à bois
                </div>
                <div>
                  <strong>Livraison offerte</strong>
                  En France métropolitaine
                </div>
              </div>
            </div>

            <div className="saule-hero-visual saule-reveal saule-reveal-2">
              <span className="saule-hero-tag">{HERO_IMAGE.caption}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                className="saule-product-img"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="histoire" className="saule-section">
        <div className="saule-container">
          <div className="saule-section-head">
            <div>
              <span className="saule-eyebrow">Notre maison</span>
              <h2 style={{ marginTop: 16 }}>
                Trois formes,{" "}
                <em style={{ color: "var(--saule-terracotta)" }}>longuement</em>{" "}
                travaillées.
              </h2>
            </div>
            <div>
              <p>
                Saule est née d'un refus du jetable. Nous concevons trois pièces
                — deux vases et une coupe — que nous éditons chaque année en
                série limitée. La terre est extraite à moins de 40 km de
                l'atelier, les glaçures sont composées à partir de cendres de
                bois et d'oxydes naturels.
              </p>
              <p style={{ marginTop: 16 }}>
                Chaque pièce est tournée, séchée trois semaines, puis cuite deux
                fois. Aucune n'est identique : c'est ce que nous cherchons.
              </p>
            </div>
          </div>

          <div className="saule-values">
            <div className="saule-value">
              <span className="saule-value-num">N°01</span>
              <h3>La terre</h3>
              <p>
                Argile de Saint-Romain, cuite à 1 280 °C. Une terre dense, à la
                cuisson chaleureuse, qui prend la couleur des cendres.
              </p>
            </div>
            <div className="saule-value">
              <span className="saule-value-num">N°02</span>
              <h3>La main</h3>
              <p>
                Trois jours de travail par pièce. Tournée, retournée, signée. La
                forme est volontairement épurée pour laisser parler la matière.
              </p>
            </div>
            <div className="saule-value">
              <span className="saule-value-num">N°03</span>
              <h3>Le feu</h3>
              <p>
                Cuisson au four à bois pendant 36 heures. La flamme dépose une
                cendre singulière qui devient, après émaillage, la signature de
                chaque pièce.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="collection" className="saule-section saule-collection-section" style={{ paddingTop: 0, borderTop: 0 }}>
        <div className="saule-container" style={{ position: "relative", zIndex: 1 }}>
          <div className="saule-section-head">
            <div>
              <span className="saule-eyebrow">La collection 2026</span>
              <h2 style={{ marginTop: 16 }}>
                Trois pièces, <em>une même main.</em>
              </h2>
            </div>
            <div>
              <p>
                Deux vases pour les tiges hautes, une coupe pour la lumière du
                jour. Chaque pièce existe en quatre teintes — argile rouge,
                fumée noire, sauge, grès clair.
              </p>
            </div>
          </div>

          <div className="saule-collection">
            {PRODUCTS.map((p) => {
              const lowStock = p.editionRemaining <= 10;
              return (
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
                    <span className="saule-card-tag">{p.subtitle}</span>
                    <WishlistHeart slug={p.slug} />
                    {lowStock && (
                      <span className="saule-card-stock">
                        Plus que {p.editionRemaining}
                      </span>
                    )}
                  </div>
                  <div className="saule-card-meta">
                    <div>
                      <h3>{p.name}</h3>
                      <p>
                        {p.height} · {p.diameter}
                      </p>
                    </div>
                    <span className="saule-card-price">{p.price} €</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="saule-section">
        <div className="saule-container">
          <div className="saule-quote">
            <blockquote>
              « Une céramique qui ne cherche pas à briller — elle attend le
              regard, longuement. »
            </blockquote>
            <cite>Maison & Demeure — Mars 2026</cite>
          </div>
        </div>
      </section>

      <Testimonials />

      <Newsletter />

      <div id="journal" />
      <Faq />
    </>
  );
}
