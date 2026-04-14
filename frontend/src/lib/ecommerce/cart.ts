export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export const getCart = (): CartItem[] => {
  if (typeof window === "undefined") return [];
  try {
    const item = localStorage.getItem("cart");
    return item ? JSON.parse(item) : [];
  } catch (error) {
    return [];
  }
};

export const saveCart = (cart: CartItem[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("cart", JSON.stringify(cart));
    // Dispatch an event to allow components to listen for cart updates
    window.dispatchEvent(new Event("cartUpdated"));
  }
};

export const addToCart = (product: any, quantity: number = 1) => {
  const cart = getCart();
  const existingItemIndex = cart.findIndex((item) => item.id === product.id);

  if (existingItemIndex >= 0) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
    });
  }

  saveCart(cart);
};

export const removeFromCart = (productId: number) => {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
};

export const updateQuantity = (productId: number, newQty: number) => {
  const cart = getCart();
  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity = Math.max(1, newQty);
    saveCart(cart);
  }
};

export const clearCart = () => {
  saveCart([]);
};
