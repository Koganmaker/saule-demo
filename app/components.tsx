import Link from "next/link";
import { CartBadge } from "./cart";

export type VaseColor = "terracotta" | "sage" | "ink" | "stone" | "cream" | "deep";
export type VaseVariant = "urn" | "carafe" | "boule" | "lance" | "coupe";

const COLOR_MAP: Record<VaseColor, string> = {
  terracotta: "#b5654a",
  "deep": "#8e4a35",
  sage: "#9eaf8f",
  ink: "#2a2520",
  stone: "#d9cfc2",
  cream: "#ebe2d2",
};

const PATHS: Record<VaseVariant, string> = {
  urn: "M82 30 Q82 56 92 66 Q44 96 44 178 Q44 254 110 282 Q176 254 176 178 Q176 96 128 66 Q138 56 138 30 L122 30 Q120 38 110 40 Q100 38 98 30 Z",
  carafe: "M88 22 L88 70 Q56 90 56 168 Q56 248 110 278 Q164 248 164 168 Q164 90 132 70 L132 22 Z",
  boule: "M96 32 Q96 56 104 64 Q42 84 42 188 Q42 254 110 282 Q178 254 178 188 Q178 84 116 64 Q124 56 124 32 Z",
  lance: "M100 18 Q100 70 86 102 Q66 142 66 200 Q66 256 110 282 Q154 256 154 200 Q154 142 134 102 Q120 70 120 18 Z",
  coupe: "M28 152 Q28 220 70 256 Q110 274 150 256 Q192 220 192 152 Q150 168 110 168 Q70 168 28 152 Z",
};

export function Vase({
  variant = "urn",
  color = "terracotta",
  className,
  withShadow = false,
}: {
  variant?: VaseVariant;
  color?: VaseColor;
  className?: string;
  withShadow?: boolean;
}) {
  const fill = COLOR_MAP[color];
  return (
    <svg
      viewBox="0 0 220 300"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      {withShadow && (
        <ellipse cx="110" cy="285" rx="62" ry="5" fill="rgba(42,37,32,0.18)" />
      )}
      <defs>
        <linearGradient id={`shade-${variant}-${color}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={fill} stopOpacity="0.78" />
          <stop offset="0.5" stopColor={fill} stopOpacity="1" />
          <stop offset="1" stopColor={fill} stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <path d={PATHS[variant]} fill={`url(#shade-${variant}-${color})`} />
      <path
        d={PATHS[variant]}
        fill="none"
        stroke="rgba(0,0,0,0.08)"
        strokeWidth="1"
      />
    </svg>
  );
}

function LeafLogo() {
  return (
    <svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden>
      <path
        d="M16 4C12 8 8 14 8 19C8 24.5 11.5 28 16 28C20.5 28 24 24.5 24 19C24 14 20 8 16 4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M16 9V26"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SauleDemoBanner() {
  return (
    <div className="saule-demo-banner">
      Site exemple — réalisé par{" "}
      <a
        href="https://studio-kogan-v1.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
      >
        Studio K
      </a>
    </div>
  );
}

export function BackLink({
  href = "/",
  label = "Retour à la maison",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <Link href={href} className="saule-back">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
          d="M9.5 3L4.5 8L9.5 13"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>{label}</span>
    </Link>
  );
}

export function SauleHeader() {
  return (
    <header className="saule-header">
      <div className="saule-container saule-header-inner">
        <Link href="/" className="saule-logo">
          <LeafLogo />
          <span>Saule</span>
        </Link>
        <nav className="saule-nav">
          <Link href="/">Maison</Link>
          <Link href="/#collection">Collection</Link>
          <Link href="/#journal">Journal</Link>
          <Link href="/checkout" className="saule-cart">
            Panier
            <CartBadge />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SauleFooter() {
  return (
    <footer className="saule-footer">
      <div className="saule-container saule-footer-inner">
        <div>
          <h3 className="saule-footer-brand">Saule</h3>
          <p>
            Atelier de céramique
            <br />
            12 rue des Carmes, Beaune
            <br />
            Bourgogne, France
          </p>
        </div>
        <nav>
          <Link href="/">Maison</Link>
          <Link href="/produit/vase-no-01">Le Vase N°01</Link>
          <a href="mailto:bonjour@saule.fr">bonjour@saule.fr</a>
          <span style={{ color: "var(--saule-ink-soft)" }}>+33 3 80 00 00 00</span>
        </nav>
        <div className="saule-footer-mention">
          Site exemple — réalisé par{" "}
          <a
            href="https://studio-kogan-v1.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Studio K
          </a>
          <br />
          Pour un projet similaire :{" "}
          <a href="mailto:bonjour@studiokogan.fr">bonjour@studiokogan.fr</a>
          <br />
          <br />© {new Date().getFullYear()} Saule, atelier indépendant.
        </div>
      </div>
    </footer>
  );
}
