
import AnnouncementBar from "../../components/AnnouncementBar";
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import Features from "../../components/Features";
import CollectionCard from "../../components/CollectionCard";
import ProductCard from "../../components/Productcard";
import Brandstory from "../../components/Brandstory";
import Craftmanship from "../../components/Craftmanship";
import Footer from "../../components/Footer";
import "./Home.css";
const collections = [
  {
    title: "Classic Collection",
    subtitle: "Elegance that never fades",
    image: "/image/bg1.jpeg",
    overlayArtwork: "classic",
    tag: "TIMELESS DESIGN"
  },
  {
    title: "Sport Collection",
    subtitle: "Made for every ambition",
    image: "/image/bg1.jpeg",
    tag: "BOLD PERFORMANCE"
  },
  {
    title: "Luxury Collection",
    subtitle: "A statement of prestige",
    image: "/image/bg1.jpeg",
    overlayArtwork: "luxury",
    tag: "REFINED LUXURY"
  }
];

const products = [
  {
    name: "The Royal Burgundy",
    category: "Classic Collection",
    price: "₹12,999",
    image: "/image/C2.png",
    detailsPath: "/watch-details"
  },
  {
    name: "The Midnight Chronograph",
    category: "Sport Collection",
    price: "₹15,499",
    image: "/image/C3.png"
  },
  {
    name: "The Golden Heritage",
    category: "Luxury Collection",
    price: "₹18,999",
    image: "/image/C4.png"
  }
];

export default function Home({
  cartCount = 0,
  onAddToCart
}) {
  return (
    <>
      <AnnouncementBar />

      <Navbar cartCount={cartCount} />

      <main>
        <Hero />

        <Features />

        {/* Collections Section */}
        <section
          className="collections-section section-pad"
          id="collections"
        >
          <div className="section-intro" data-reveal="left">
            <span className="eyebrow">
              ELEVATE YOUR STYLE
            </span>

            <h2>
              Discover Timeless
              <br />
              <em>Collections</em>
            </h2>

            <p>
              From classic elegance to modern sophistication,
              find the perfect Kohinoor watch for every moment.
            </p>

            <a className="text-link" href="/collections">
              Explore all watches ↗
            </a>
          </div>

          <div className="collection-grid">
            {collections.map((item, index) => (
              <CollectionCard
                key={item.title}
                item={item}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* Bestsellers Section */}
        <section
          className="bestsellers-section section-pad"
          id="bestsellers"
        >
          <div className="section-heading" data-reveal="up">
            <div>
              <span className="eyebrow">
                THE KOHINOOR EDIT
              </span>

              <h2>
                The Kohinoor <em>Limited Edition</em>
              </h2>

              <p className="limited-edition-copy">
                Born to stand apart, crafted to last forever. The Kohinoor
                Limited Edition celebrates rarity, ambition and timeless
                elegance — a masterpiece reserved for those who dare to be
                extraordinary.
              </p>
            </div>

            <a className="text-link" href="/collections">
              View collections ↗
            </a>
          </div>

          <div className="product-grid">
            {products.map((product, index) => (
              <ProductCard
                key={product.name}
                product={product}
                index={index}
                onAddToCart={() => onAddToCart?.(product)}
              />
            ))}
          </div>
        </section>

        <Brandstory />

        <Craftmanship />
      </main>

      <Footer />
    </>
  );
}
