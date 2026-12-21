
import { useNavigate } from "react-router-dom";

export default function CollectionCard({ item, index = 0 }) {
  const navigate = useNavigate();

  const hasOverlayArtwork = Boolean(item.overlayArtwork);

  const handleClick = () => {
    navigate(`/watch-details/${item.id}`);
  };

  return (
    <article
      className="collection-card"
      data-reveal="zoom"
      data-delay={index}
      onClick={handleClick}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") handleClick();
      }}
    >
      <div
        className={`collection-image-wrap${
          hasOverlayArtwork ? " has-overlay-artwork" : ""
        }`}
      >
        {!hasOverlayArtwork && (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
          />
        )}

        <div
          className={`collection-overlay${
            hasOverlayArtwork
              ? ` collection-overlay-artwork-${item.overlayArtwork}`
              : ""
          }`}
          aria-hidden="true"
        />

        {!hasOverlayArtwork && (
          <span className="collection-number">
            0{index + 1}
          </span>
        )}

        {!hasOverlayArtwork && (
          <span className="collection-arrow">↗</span>
        )}
      </div>

      <div className="collection-card-copy">
        <span>{item.tag}</span>
        <h3>{item.title}</h3>
        <p>{item.subtitle}</p>

        <span className="collection-view-link">
          DISCOVER WATCH →
        </span>
      </div>
    </article>
  );
}
