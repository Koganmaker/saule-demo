"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "saule-wishlist";
const SYNC_EVENT = "saule-wishlist-update";

function readStorage(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useWishlist() {
  const [items, setItems] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(readStorage());
    setHydrated(true);
    const sync = () => setItems(readStorage());
    window.addEventListener("storage", sync);
    window.addEventListener(SYNC_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(SYNC_EVENT, sync);
    };
  }, []);

  const toggle = useCallback((slug: string) => {
    const current = readStorage();
    const next = current.includes(slug)
      ? current.filter((s) => s !== slug)
      : [...current, slug];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    window.dispatchEvent(new Event(SYNC_EVENT));
  }, []);

  return {
    items,
    hydrated,
    toggle,
    has: (slug: string) => items.includes(slug),
    count: items.length,
  };
}

export function WishlistHeart({ slug }: { slug: string }) {
  const { toggle, has, hydrated } = useWishlist();
  const active = hydrated && has(slug);
  return (
    <button
      type="button"
      className={`saule-heart ${active ? "saule-heart-active" : ""}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
      aria-label={active ? "Retirer des favoris" : "Ajouter aux favoris"}
      aria-pressed={active}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
        <path
          d="M8 13.5C8 13.5 2.5 10 2.5 6.2C2.5 4.4 4 3 5.5 3C6.6 3 7.5 3.6 8 4.5C8.5 3.6 9.4 3 10.5 3C12 3 13.5 4.4 13.5 6.2C13.5 10 8 13.5 8 13.5Z"
          fill={active ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export function WishlistBadge() {
  const { count, hydrated } = useWishlist();
  if (!hydrated || count === 0) return null;
  return (
    <span className="saule-wishlist-badge" aria-label={`${count} favoris`}>
      {count}
    </span>
  );
}
