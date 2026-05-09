"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "saule-cart-removed";
const SYNC_EVENT = "saule-cart-update";

function readRemoved(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(KEY) === "true";
  } catch {
    return false;
  }
}

export function useCartRemoved() {
  const [removed, setRemovedState] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setRemovedState(readRemoved());
    setHydrated(true);
    const sync = () => setRemovedState(readRemoved());
    window.addEventListener("storage", sync);
    window.addEventListener(SYNC_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(SYNC_EVENT, sync);
    };
  }, []);

  const setRemoved = useCallback((value: boolean) => {
    try {
      if (value) localStorage.setItem(KEY, "true");
      else localStorage.removeItem(KEY);
    } catch {}
    window.dispatchEvent(new Event(SYNC_EVENT));
  }, []);

  return { removed, hydrated, setRemoved };
}

export function CartBadge() {
  const { removed, hydrated } = useCartRemoved();
  // Avant hydratation → on rend "1" pour matcher le SSR
  if (!hydrated) return <span className="saule-cart-count">1</span>;
  // Panier vide → badge masqué
  if (removed) return null;
  return <span className="saule-cart-count">1</span>;
}
