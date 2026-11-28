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

import type { ApiProduct } from "@/lib/products-data";

const CART_STORAGE_KEY = "electromart_cart_v1";

export interface CartItem {
  product: ApiProduct;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  totalRetail: number;
  totalSavings: number;
  hydrated: boolean;
  addToCart: (product: ApiProduct, quantity?: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  isInCart: (productId: number) => boolean;
  getItemQuantity: (productId: number) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function getProductActivePrice(product: ApiProduct): number {
  const retail = Number.parseFloat(product.retail_price);
  const sale = Number.parseFloat(product.sale_price);
  const useSale =
    product.has_discount &&
    !Number.isNaN(sale) &&
    !Number.isNaN(retail) &&
    sale < retail;

  const value = useSale ? sale : retail;
  return Number.isNaN(value) ? 0 : value;
}

export function getProductRetailPrice(product: ApiProduct): number {
  const retail = Number.parseFloat(product.retail_price);
  if (Number.isNaN(retail)) return getProductActivePrice(product);
  return retail;
}

function clampQuantity(product: ApiProduct, qty: number): number {
  const safe = Math.max(1, Math.floor(qty));
  if (product.stock_qty !== null && product.stock_qty > 0) {
    return Math.min(product.stock_qty, safe);
  }
  return safe;
}

function readStoredCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        typeof entry === "object" &&
        entry !== null &&
        typeof (entry as CartItem).quantity === "number" &&
        (entry as CartItem).quantity > 0 &&
        typeof (entry as CartItem).product === "object" &&
        (entry as CartItem).product !== null &&
        typeof (entry as CartItem).product.id === "number"
    );
  } catch {
    return [];
  }
}

function writeStoredCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setItems(readStoredCart());
      setHydrated(true);
    });

    const onStorage = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) {
        setItems(readStoredCart());
      }
    };

    window.addEventListener("storage", onStorage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const addToCart = useCallback((product: ApiProduct, quantity = 1) => {
    if (!product.in_stock || !product.stock_availability) return;
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      const next = existing
        ? prev.map((item) =>
            item.product.id === product.id
              ? {
                  ...item,
                  quantity: clampQuantity(product, item.quantity + quantity),
                }
              : item
          )
        : [{ product, quantity: clampQuantity(product, quantity) }, ...prev];
      writeStoredCart(next);
      return next;
    });
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    setItems((prev) => {
      const next =
        quantity <= 0
          ? prev.filter((item) => item.product.id !== productId)
          : prev.map((item) =>
              item.product.id === productId
                ? {
                    ...item,
                    quantity: clampQuantity(item.product, quantity),
                  }
                : item
            );
      writeStoredCart(next);
      return next;
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setItems((prev) => {
      const next = prev.filter((item) => item.product.id !== productId);
      if (next.length === prev.length) return prev;
      writeStoredCart(next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    writeStoredCart([]);
  }, []);

  const isInCart = useCallback(
    (productId: number) => items.some((item) => item.product.id === productId),
    [items]
  );

  const getItemQuantity = useCallback(
    (productId: number) =>
      items.find((item) => item.product.id === productId)?.quantity ?? 0,
    [items]
  );

  const totals = useMemo(() => {
    let totalItems = 0;
    let subtotal = 0;
    let totalRetail = 0;

    for (const item of items) {
      totalItems += item.quantity;
      subtotal += getProductActivePrice(item.product) * item.quantity;
      totalRetail += getProductRetailPrice(item.product) * item.quantity;
    }

    return {
      totalItems,
      subtotal,
      totalRetail,
      totalSavings: Math.max(0, totalRetail - subtotal),
    };
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems: totals.totalItems,
      subtotal: totals.subtotal,
      totalRetail: totals.totalRetail,
      totalSavings: totals.totalSavings,
      hydrated,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      isInCart,
      getItemQuantity,
    }),
    [
      items,
      totals,
      hydrated,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      isInCart,
      getItemQuantity,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
