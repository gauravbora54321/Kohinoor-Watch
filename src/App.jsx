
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

  // Cart State
  const [cartItems, setCartItems] = useState(readCart);

  const cartCount = getCartCount(cartItems);

  // Add Product To Cart
  const handleAddToCart = (product) => {
    setCartItems(addCartItem(product));
    window.location.assign("/cart");
  };

  // Update Cart Quantity
  const handleQuantityChange = (id, quantity) => {
    setCartItems(updateCartItemQuantity(id, quantity));
  };

  // Remove Product From Cart
  const handleRemoveFromCart = (id) => {
    setCartItems(removeCartItem(id));
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            cartCount={cartCount}
            onAddToCart={handleAddToCart}
          />
        }
      />
      <Route path="/about" element={<About cartCount={cartCount} />} />
      <Route path="/account" element={<Account cartCount={cartCount} />} />
      <Route
        path="/collections"
        element={
          <Collection
            cartCount={cartCount}
            onAddToCart={handleAddToCart}
          />
        }
      />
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
      <Route path="/contact" element={<Contact cartCount={cartCount} />} />
      <Route
        path="/watch-details"
        element={<WatchDetails cartCount={cartCount} />}
      />
      <Route
        path="*"
        element={
          <Home
            cartCount={cartCount}
            onAddToCart={handleAddToCart}
          />
        }
      />
    </Routes>
  );
}
