
import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import AnnouncementBar from "../../components/AnnouncementBar";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import { getProductById } from "../../data/product";

import "./ProductDetails.css";

export default function ProductDetails({
  cartCount = 0,
  onAddToCart
}) {
  const { productId } = useParams();
  const navigate = useNavigate();

  const product = getProductById(productId);

  useEffect(() => {
    document.title = product
      ? `${product.name} | Kohinoor Watches`
      : "Watch Not Found | Kohinoor Watches";

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, [product]);

  if (!product) {
    return (
      <div className="product-detail-page">
        <AnnouncementBar />
        <Navbar cartCount={cartCount} isInnerPage />

        <main className="product-not-found">
          <span>THE KOHINOOR EDIT</span>
          <h1>Timepiece not found</h1>
          <p>
            The watch you are looking for may
            have moved to another collection.
          </p>
          <Link to="/collections">
            Explore all watches →
          </Link>
        </main>

        <Footer isInnerPage />
      </div>
    );
  }

  return (
    <div className="product-detail-page">

      <AnnouncementBar />

      <Navbar
        cartCount={cartCount}
        isInnerPage
      />

      <main>

        {/* Breadcrumb */}
        <div className="product-detail-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/collections">Collections</Link>
          <span>/</span>
          <span>{product.name}</span>
        </div>

        {/* Product Section */}
        <section className="product-detail-layout">

          {/* Product Image */}
          <div className="product-detail-visual">

            <span className="product-detail-stamp">
              KOHINOOR · SIGNATURE
            </span>

            <img
              src={product.image}
              alt={product.imageAlt}
            />

          </div>

          {/* Product Information */}
          <div className="product-detail-copy">

            <span className="product-detail-kicker">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <p className="product-detail-price">
              {product.price}
            </p>

            <div className="product-detail-rule" />

            <p className="product-detail-description">
              {product.description}
            </p>

            <ul className="product-detail-points">
              <li>
                Designed with a timeless point of view
              </li>
              <li>
                Carefully selected materials and finish
              </li>
              <li>
                Made to complement your everyday moments
              </li>
            </ul>

            {/* Add To Cart */}
            <button
              className="product-detail-add"
              type="button"
              onClick={() => onAddToCart?.(product)}
            >
              ADD TO BAG
              <span>→</span>
            </button>

            {/* Back Button */}
            <button
              className="product-detail-back"
              type="button"
              onClick={() => navigate("/collections")}
            >
              ← BACK TO COLLECTION
            </button>

            <p className="product-detail-note">
              Product specifications and availability
              can be confirmed with the Kohinoor team.
            </p>

          </div>

        </section>

      </main>

      <Footer isInnerPage />

    </div>
  );
}
