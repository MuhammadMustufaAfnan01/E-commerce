"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import products from "./products";

const StoreContext = createContext(null);

export function formatPrice(amount) {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}

export function StoreProvider({ children }) {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [toast, setToast] = useState("");

  useEffect(() => {
    const savedUser = window.localStorage.getItem("ZenoMartUser");
    if (!savedUser) return;

    try {
      const parsedUser = JSON.parse(savedUser);
      if (parsedUser?.name && parsedUser?.email && parsedUser?.phone && parsedUser?.address) {
        setUser(parsedUser);
      } else {
        window.localStorage.removeItem("ZenoMartUser");
      }
    } catch (error) {
      window.localStorage.removeItem("ZenoMartUser");
      console.error("Could not read the saved Zeno Mart profile.", error);
    }
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const cartItems = useMemo(
    () => cart.map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.id),
    })).filter((item) => item.product),
    [cart],
  );
  const cartCount = cart.reduce((total, item) => total + item.qty, 0);
  const subtotal = cartItems.reduce((total, item) => total + item.qty * item.product.price, 0);

  function addToCart(id) {
    if (!user) {
      setToast("Sign in to add items to your cart.");
      setLoginOpen(true);
      return;
    }
    setCart((items) => {
      const existing = items.find((item) => item.id === id);
      return existing
        ? items.map((item) => item.id === id ? { ...item, qty: item.qty + 1 } : item)
        : [...items, { id, qty: 1 }];
    });
    setToast("Added to your cart");
  }

  function changeQuantity(id, amount) {
    setCart((items) => items
      .map((item) => item.id === id ? { ...item, qty: item.qty + amount } : item)
      .filter((item) => item.qty > 0));
  }

  async function checkout() {
    if (!user) {
      setLoginOpen(true);
      return;
    }
    if (cartItems.length === 0) {
      setToast("Your cart is empty.");
      return;
    }

    try {
      for (const item of cartItems) {
        const response = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customerName: user.name,
            customerEmail: user.email,
            customerPhone: user.phone,
            customerAddress: user.address,
            productBought: item.product.name,
            quantity: item.qty,
            price: item.product.price,
            totalPrice: item.product.price * item.qty,
          }),
        });
        if (!response.ok) {
          throw new Error(`Order request failed (${response.status}).`);
        }
      }
      setCart([]);
      setCartOpen(false);
      setToast("Thanks! Your order has been saved.");
    } catch (error) {
      console.error("Could not save the order.", error);
      setToast("Could not save your order. Please try again.");
    }
  }

  const value = {
    user, setUser, cartItems, cartCount, subtotal, cartOpen, setCartOpen,
    loginOpen, setLoginOpen, sidebarOpen, setSidebarOpen, search, setSearch,
    category, setCategory, toast, setToast, addToCart, changeQuantity, checkout,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider.");
  return context;
}
