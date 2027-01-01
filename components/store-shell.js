"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice, useStore } from "./store-context";

function initials(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

export default function StoreShell({ children }) {
  const {
    user, setUser, cartItems, cartCount, subtotal, cartOpen, setCartOpen,
    loginOpen, setLoginOpen, sidebarOpen, setSidebarOpen, search, setSearch,
    toast, setToast, changeQuantity, checkout,
  } = useStore();
  const [formError, setFormError] = useState("");

  function submitLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const profile = Object.fromEntries(formData.entries());
    const nextUser = {
      name: String(profile.name).trim(),
      email: String(profile.email).trim(),
      phone: String(profile.phone).trim(),
      address: String(profile.address).trim(),
    };
    if (Object.values(nextUser).some((value) => !value)) {
      setFormError("Please complete all fields.");
      return;
    }
    window.localStorage.setItem("KarachiMartUser", JSON.stringify(nextUser));
    setUser(nextUser);
    setFormError("");
    setLoginOpen(false);
    setToast(`Welcome, ${nextUser.name}!`);
    event.currentTarget.reset();
  }

  function handleProfileClick() {
    if (!user) {
      setLoginOpen(true);
      return;
    }
    if (window.confirm(`Logged in as ${user.name}. Do you want to log out?`)) {
      window.localStorage.removeItem("KarachiMartUser");
      setUser(null);
    }
  }

  function updateProfile() {
    if (!user) {
      setSidebarOpen(false);
      setLoginOpen(true);
      return;
    }
    const phone = window.prompt("Update Phone Number:", user.phone);
    if (phone === null) return;
    const address = window.prompt("Update Address:", user.address);
    if (address === null) return;
    const updatedUser = { ...user, phone: phone.trim(), address: address.trim() };
    window.localStorage.setItem("KarachiMartUser", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setToast("Settings saved!");
  }

  return (
    <>
      <header className="site-header">
        <div className="header-left">
          <button className="three-dots-btn" type="button" aria-label="Open profile menu" onClick={() => setSidebarOpen(true)}>⋮</button>
          <Link className="logo" href="/">Karachi Mart<span>.</span></Link>
        </div>
        <nav aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/about">Why Us</Link>
        </nav>
        <div className="header-actions">
          <button className="profile-button" type="button" onClick={handleProfileClick}>
            <span className="profile-avatar">{user ? initials(user.name) : "G"}</span>
            <span className="profile-name">{user?.name || "Guest"}</span>
          </button>
          <input
            aria-label="Search products"
            type="search"
            id="search"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button id="openCart" type="button" onClick={() => setCartOpen(true)}>
            Cart ({cartCount})
          </button>
        </div>
      </header>

      {children}

      <footer>
        <Link className="logo" href="/">Karachi Mart<span>.</span></Link>
        <p>© 2026 Karachi Mart. All rights reserved.</p>
      </footer>

      <div className={`sidebar-overlay${sidebarOpen ? " active" : ""}`} onClick={() => setSidebarOpen(false)} />
      <aside className={`left-sidebar${sidebarOpen ? " active" : ""}`} aria-label="Profile details" aria-hidden={!sidebarOpen}>
        <div className="sidebar-header">
          <div className="sidebar-avatar">{user ? initials(user.name) : "G"}</div>
          <div>
            <h3>{user?.name || "Guest"}</h3>
            <span className="sidebar-badge">Karachi Mart Member</span>
          </div>
          <button className="close-sidebar-btn" type="button" aria-label="Close profile menu" onClick={() => setSidebarOpen(false)}>×</button>
        </div>
        <ul className="sidebar-menu">
          <li className="sidebar-item"><span className="item-label">User Name</span><span className="item-value">{user?.name || "Guest"}</span></li>
          <li className="sidebar-item"><span className="item-label">Details</span><span className="item-value">{user ? `${user.email} • Active Member` : "Not logged in"}</span></li>
          <li className="sidebar-item"><span className="item-label">Phone Number</span><span className="item-value">{user?.phone || "Not provided"}</span></li>
          <li className="sidebar-item"><span className="item-label">Address</span><span className="item-value">{user?.address || "Not provided"}</span></li>
          <li className="sidebar-item clickable">
            <button className="settings-button" type="button" onClick={updateProfile}>
              <span className="item-label">Settings</span>
              <span className="item-value">Update address and number →</span>
            </button>
          </li>
        </ul>
      </aside>

      <div className={`overlay${cartOpen ? " show" : ""}`} onClick={(event) => {
        if (event.target === event.currentTarget) setCartOpen(false);
      }}>
        <aside className="cart-panel" aria-label="Shopping cart">
          <div className="cart-top">
            <h2>Your Cart</h2>
            <button className="close" type="button" aria-label="Close cart" onClick={() => setCartOpen(false)}>×</button>
          </div>
          <div className="cart-items">
            {cartItems.length ? cartItems.map(({ id, qty, product }) => (
              <div className="cart-item" key={id}>
                <img src={`/${product.image}`} alt="" />
                <div>
                  <h4>{product.name}</h4>
                  <small>{formatPrice(product.price)}</small>
                  <div className="qty">
                    <button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => changeQuantity(id, -1)}>−</button>
                    <span>{qty}</span>
                    <button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => changeQuantity(id, 1)}>+</button>
                  </div>
                </div>
                <button className="remove" type="button" onClick={() => changeQuantity(id, -qty)}>Remove</button>
              </div>
            )) : <div className="empty">Your cart is empty.</div>}
          </div>
          <div className="cart-bottom">
            <div className="total"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <button className="checkout" type="button" onClick={checkout}>CONTINUE TO CHECKOUT</button>
          </div>
        </aside>
      </div>

      {loginOpen && (
        <div className="login-backdrop" onClick={(event) => {
          if (event.target === event.currentTarget) setLoginOpen(false);
        }}>
          <form className="login-modal" onSubmit={submitLogin}>
            <h2>Sign In to Shop</h2>
            <p>Enter your details to start shopping.</p>
            <input name="name" type="text" autoComplete="name" placeholder="Enter your name *" required />
            <input name="email" type="email" autoComplete="email" placeholder="Enter your email *" required />
            <input name="phone" type="tel" autoComplete="tel" placeholder="Enter your phone number *" required />
            <input name="address" type="text" autoComplete="street-address" placeholder="Enter your full address *" required />
            {formError && <p className="form-error" role="alert">{formError}</p>}
            <button className="login-submit" type="submit">Sign in</button>
            <button className="login-cancel" type="button" onClick={() => setLoginOpen(false)}>Cancel</button>
          </form>
        </div>
      )}
      {toast && <div className="toast show" role="status">{toast}</div>}
    </>
  );
}
