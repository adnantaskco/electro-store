"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { useAuth } from "@/components/AuthProvider";
import type { ApiProduct } from "@/lib/products-data";

const STORAGE_KEY = "electromart_wishlist_v1";

interface WishlistContextValue {
  items: ApiProduct[];
  count: number;
  hydrated: boolean;
  isWishlisted: (productId: number) => boolean;
  addToWishlist: (product: ApiProduct) => void;
  removeFromWishlist: (productId: number) => void;
  toggleWishlist: (product: ApiProduct) => boolean;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

function readStoredWishlist(): ApiProduct[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is ApiProduct =>
        typeof entry === "object" &&
        entry !== null &&
        typeof (entry as ApiProduct).id === "number" &&
        typeof (entry as ApiProduct).name === "string"
    );
  } catch {
    return [];
  }
}

function writeStoredWishlist(items: ApiProduct[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, openLoginModal } = useAuth();
  const [items, setItems] = useState<ApiProduct[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setItems(readStoredWishlist());
      setHydrated(true);
    });

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setItems(readStoredWishlist());
      }
    };

    window.addEventListener("storage", onStorage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const isWishlisted = useCallback(
    (productId: number) =>
      isAuthenticated && items.some((item) => item.id === productId),
    [isAuthenticated, items]
  );

  const addToWishlist = useCallback((product: ApiProduct) => {
    setItems((prev) => {
      if (prev.some((item) => item.id === product.id)) return prev;
      const next = [product, ...prev];
      writeStoredWishlist(next);
      return next;
    });
  }, []);

  const removeFromWishlist = useCallback((productId: number) => {
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== productId);
      if (next.length === prev.length) return prev;
      writeStoredWishlist(next);
      return next;
    });
  }, []);

  const toggleWishlist = useCallback(
    (product: ApiProduct) => {
      if (!isAuthenticated) {
        openLoginModal({
          pendingProductName: product.name,
          onSuccess: () => addToWishlist(product),
        });
        return false;
      }

      const exists = items.some((item) => item.id === product.id);
      if (exists) {
        removeFromWishlist(product.id);
        return false;
      }
      addToWishlist(product);
      return true;
    },
    [isAuthenticated, items, openLoginModal, addToWishlist, removeFromWishlist]
  );

  const clearWishlist = useCallback(() => {
    setItems([]);
    writeStoredWishlist([]);
  }, []);

  const visibleItems = useMemo(
    () => (isAuthenticated ? items : []),
    [isAuthenticated, items]
  );

  const value = useMemo<WishlistContextValue>(
    () => ({
      items: visibleItems,
      count: visibleItems.length,
      hydrated,
      isWishlisted,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      clearWishlist,
    }),
    [
      visibleItems,
      hydrated,
      isWishlisted,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      clearWishlist,
    ]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return ctx;
}
