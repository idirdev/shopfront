import { useCartStore } from "@/lib/store";
import { Product } from "@/lib/types";
import { useCallback, useMemo } from "react";

export function useCart() {
  const store = useCartStore();

  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      store.addItem(product, quantity);
    },
    [store]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      store.removeItem(productId);
    },
    [store]
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      store.updateQuantity(productId, quantity);
    },
    [store]
  );

  const clearCart = useCallback(() => {
    store.clearCart();
  }, [store]);

  const total = useMemo(() => store.cartTotal(), [store.items]);
  const count = useMemo(() => store.cartCount(), [store.items]);

  const isInCart = useCallback(
    (productId: string) => {
      return store.items.some((item) => item.product.id === productId);
    },
    [store.items]
  );

  const getQuantity = useCallback(
    (productId: string) => {
      return store.getItemQuantity(productId);
    },
    [store.items]
  );

  return {
    items: store.items,
    isDrawerOpen: store.isDrawerOpen,
    openDrawer: store.openDrawer,
    closeDrawer: store.closeDrawer,
    toggleDrawer: store.toggleDrawer,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    total,
    count,
    isInCart,
    getQuantity,
  };
}
