import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "./store";
import type { Product } from "./types";

function makeProduct(id: string, price: number, inStock: boolean = true): Product {
  return {
    id,
    name: `Product ${id}`,
    description: "A test product",
    price,
    image: "/img.jpg",
    category: "electronics",
    rating: 4.5,
    reviewCount: 100,
    inStock,
    tags: [],
  };
}

describe("CartStore", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], isDrawerOpen: false });
  });

  it("starts with empty cart", () => {
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(0);
  });

  it("addItem adds a product to cart", () => {
    const { addItem } = useCartStore.getState();
    addItem(makeProduct("p1", 10));
    expect(useCartStore.getState().items).toHaveLength(1);
  });

  it("addItem opens the drawer", () => {
    const { addItem } = useCartStore.getState();
    addItem(makeProduct("p1", 10));
    expect(useCartStore.getState().isDrawerOpen).toBe(true);
  });

  it("addItem increments quantity for existing product", () => {
    const { addItem } = useCartStore.getState();
    const p = makeProduct("p1", 10);
    addItem(p, 1);
    addItem(p, 2);
    const item = useCartStore.getState().items.find(i => i.product.id === "p1");
    expect(item?.quantity).toBe(3);
  });

  it("removeItem removes a product", () => {
    const { addItem, removeItem } = useCartStore.getState();
    addItem(makeProduct("p1", 10));
    addItem(makeProduct("p2", 20));
    removeItem("p1");
    const items = useCartStore.getState().items;
    expect(items).toHaveLength(1);
    expect(items[0].product.id).toBe("p2");
  });

  it("updateQuantity updates product quantity", () => {
    const { addItem, updateQuantity } = useCartStore.getState();
    addItem(makeProduct("p1", 10));
    updateQuantity("p1", 5);
    const item = useCartStore.getState().items.find(i => i.product.id === "p1");
    expect(item?.quantity).toBe(5);
  });

  it("updateQuantity with 0 removes the item", () => {
    const { addItem, updateQuantity } = useCartStore.getState();
    addItem(makeProduct("p1", 10));
    updateQuantity("p1", 0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("clearCart empties the cart", () => {
    const { addItem, clearCart } = useCartStore.getState();
    addItem(makeProduct("p1", 10));
    addItem(makeProduct("p2", 20));
    clearCart();
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("cartTotal calculates correctly", () => {
    const { addItem, cartTotal } = useCartStore.getState();
    addItem(makeProduct("p1", 10), 2);
    addItem(makeProduct("p2", 15), 1);
    expect(cartTotal()).toBe(35);
  });

  it("cartTotal is 0 for empty cart", () => {
    expect(useCartStore.getState().cartTotal()).toBe(0);
  });

  it("cartCount returns total item count", () => {
    const { addItem, cartCount } = useCartStore.getState();
    addItem(makeProduct("p1", 10), 3);
    addItem(makeProduct("p2", 20), 2);
    expect(cartCount()).toBe(5);
  });

  it("getItemQuantity returns quantity for existing item", () => {
    const { addItem, getItemQuantity } = useCartStore.getState();
    addItem(makeProduct("p1", 10), 4);
    expect(getItemQuantity("p1")).toBe(4);
  });

  it("getItemQuantity returns 0 for missing item", () => {
    expect(useCartStore.getState().getItemQuantity("missing")).toBe(0);
  });

  it("openDrawer/closeDrawer toggle correctly", () => {
    const { openDrawer, closeDrawer } = useCartStore.getState();
    openDrawer();
    expect(useCartStore.getState().isDrawerOpen).toBe(true);
    closeDrawer();
    expect(useCartStore.getState().isDrawerOpen).toBe(false);
  });

  it("toggleDrawer flips state", () => {
    const { toggleDrawer } = useCartStore.getState();
    toggleDrawer();
    expect(useCartStore.getState().isDrawerOpen).toBe(true);
    toggleDrawer();
    expect(useCartStore.getState().isDrawerOpen).toBe(false);
  });
});
