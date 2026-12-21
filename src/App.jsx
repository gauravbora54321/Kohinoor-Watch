
import { useState } from "react";
import { Route, Routes } from "react-router-dom";

import Home from "./assets/pages/Home";
import About from "./assets/pages/About";
import Account from "./assets/pages/Account";
import Contact from "./assets/pages/Contact";
import Collection from "./assets/pages/Collections";
import Cart from "./assets/pages/Cart";
import WatchDetails from "./assets/pages/WatchDetails";

import {
  addCartItem,
  getCartCount,
  readCart,
  removeCartItem,
  updateCartItemQuantity
} from "./data/cart";

import useScrollReveal from "./hook/UseScrollReveal";

export default function App() {
  useScrollReveal();

  const [cartItems, setCartItems] = useState(readCart);

  const cartCount = getCartCount(cartItems);

  // Add product to cart
  const handleAddToCart = (product) => {
    setCartItems(addCartItem(product));
    window.location.assign("/cart");
  };

  // Update quantity
  const handleQuantityChange = (id, quantity) => {
    setCartItems(updateCartItemQuantity(id, quantity));
  };

  // Remove product
  const handleRemoveFromCart = (id) => {
    setCartItems(removeCartItem(id));
  };

  return (
    <Routes>

      {/* Home */}
      <Route
        path="/"
        element={
          <Home
            cartCount={cartCount}
            onAddToCart={handleAddToCart}
          />
        }
      />

      {/* About */}
      <Route
        path="/about"
        element={<About cartCount={cartCount} />}
      />

      {/* Account */}
      <Route
        path="/account"
        element={<Account cartCount={cartCount} />}
      />

      {/* Collections */}
      <Route
        path="/collections"
        element={
          <Collection
            cartCount={cartCount}
            onAddToCart={handleAddToCart}
          />
        }
      />

      {/* Dynamic Product Details */}
      <Route
        path="/watch-details/:productId"
        element={
          <WatchDetails
            cartCount={cartCount}
            onAddToCart={handleAddToCart}
          />
        }
      />

      {/* Cart */}
      <Route
        path="/cart"
        element={
          <Cart
            cartCount={cartCount}
            cartItems={cartItems}
            onQuantityChange={handleQuantityChange}
            onRemove={handleRemoveFromCart}
          />
        }
      />

      {/* Contact */}
      <Route
        path="/contact"
        element={<Contact cartCount={cartCount} />}
      />

      {/* 404 */}
      <Route
        path="*"
        element={
          <div style={{ padding: "100px", textAlign: "center" }}>
            <h1>404 - Page Not Found</h1>
            <a href="/collections">Explore Collection</a>
          </div>
        }
      />

    </Routes>
  );
}
