import { useLocation, useNavigate } from "react-router-dom";
import AnnouncementBar from "../../components/AnnouncementBar";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./WatchDetails.css";

const components = [
  {
    name: "Sapphire Crystal",
    description: "Scratch-Resistant Clarity",
    style: "crystal"
  },
  {
    name: "Bezel Ring",
    description: "Tachymeter Scale",
    style: "bezel"
  },
  {
    name: "Dial",
    description: "Deep Black Sunburst Finish",
    style: "dial"
  },
  {
    name: "Chronograph Module",
    description: "Precision Timing",
    style: "chronograph"
  },
  {
    name: "Automatic Movement",
    description: "Self-Winding Caliber",
    style: "movement"
  },
  {
    name: "Case",
    description: "Polished Steel",
    style: "case"
  },
  {
    name: "Caseback",
    description: "Engraved Edition (001/100)",
    style: "caseback"
  },
  {
    name: "Stainless Steel Bracelet",
    description: "Premium Finish",
    style: "bracelet"
  }
];

const features = [
  { name: "Premium Materials", icon: "diamond" },
  { name: "Chronograph Function", icon: "timer" },
  { name: "Water Resistance", icon: "water" },
  { name: "Limited Edition 001/100", icon: "edition" }
];

function ComponentIllustration({ style }) {
  return (
    <div className={`watch-part watch-part--${style}`} aria-hidden="true">
      <span className="watch-part__detail" />
      <span className="watch-part__center" />
    </div>
  );
}

function ExplodedView() {
  return (
    <div
      className="exploded-scroll"
      role="region"
      aria-label="Watch component breakdown"
    >
      <div className="exploded-track">
        <div className="exploded-axis" aria-hidden="true" />
        {components.map((component, index) => (
          <article className="exploded-component" key={component.name}>
            <div className="exploded-art">
              <span className="exploded-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <ComponentIllustration style={component.style} />
            </div>
            <span className="exploded-pointer" aria-hidden="true" />
            <h2>{component.name}</h2>
            <p>{component.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function FeatureIcon({ icon }) {
  if (icon === "diamond") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M5 11 10 5h12l5 6-11 16L5 11Z" />
        <path d="m5 11 22 0M10 5l6 22 6-22M10 5l-5 6m17-6 5 6" />
      </svg>
    );
  }

  if (icon === "timer") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="17" r="10" />
        <path d="M13 3h6m-3 4v3m7-1 2 2m-9 1v6l4 2" />
      </svg>
    );
  }

  if (icon === "water") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 4C13 9 7 15 7 21a9 9 0 0 0 18 0c0-6-6-12-9-17Z" />
        <path d="M12 22a4 4 0 0 0 4 4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="12" />
      <path d="M11 12h10M11 16h10M11 20h6" />
    </svg>
  );
}

function FeatureStrip() {
  return (
    <ul className="watch-feature-strip" aria-label="Watch features">
      {features.map((feature) => (
        <li key={feature.name}>
          <FeatureIcon icon={feature.icon} />
          <span>{feature.name}</span>
        </li>
      ))}
    </ul>
  );
}

function WatchIllustration() {
  return (
    <div
      className="watch-render"
      role="img"
      aria-label="Original Kohinoor watch illustration"
    >
      <div className="watch-render__strap watch-render__strap--top" />
      <div className="watch-render__case">
        <span className="watch-render__crown" />
        <div className="watch-render__bezel">
          <div className="watch-render__dial">
            <span className="watch-render__brand">KOHINOOR</span>
            <span className="watch-render__marker watch-render__marker--one" />
            <span className="watch-render__marker watch-render__marker--two" />
            <span className="watch-render__marker watch-render__marker--three" />
            <span className="watch-render__marker watch-render__marker--four" />
            <span className="watch-render__hand watch-render__hand--hour" />
            <span className="watch-render__hand watch-render__hand--minute" />
            <span className="watch-render__hand watch-render__hand--second" />
            <span className="watch-render__pin" />
          </div>
        </div>
      </div>
      <div className="watch-render__strap watch-render__strap--bottom" />
    </div>
  );
}

function BrandStory() {
  return (
    <section className="watch-brand-story" aria-labelledby="watch-story-title">
      <div className="watch-story-image">
        <WatchIllustration />
      </div>

      <div className="watch-story-copy">
        <span className="watch-story-kicker">THE STORY OF KOHINOOR</span>
        <h2 id="watch-story-title">A LEGACY IN EVERY SECOND</h2>
        <p>
          Born to stand apart, crafted to last forever. The Kohinoor Limited
          Edition celebrates rarity, ambition and timeless elegance — a
          masterpiece reserved for those who dare to be extraordinary.
        </p>
        <span className="watch-story-signoff">WEAR THE LEGACY</span>
      </div>
    </section>
  );
}

export default function WatchDetails({ cartCount = 0 }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    navigate(location.state?.from || "/#bestsellers");
  };

  return (
    <>
      <AnnouncementBar />
      <Navbar cartCount={cartCount} isInnerPage />

      <main className="watch-details-page">
        <header className="watch-details-heading">
          <button
            className="watch-details-back"
            type="button"
            onClick={handleBack}
          >
            <span aria-hidden="true">←</span>
            Back
          </button>

          <h1 className="watch-brand-name">KOHINOOR</h1>
          <p className="watch-edition-name">LIMITED EDITION</p>
        </header>

        <section className="watch-exploded-section">
          <ExplodedView />
        </section>

        <FeatureStrip />
        <BrandStory />
      </main>

      <Footer />
    </>
  );
}
