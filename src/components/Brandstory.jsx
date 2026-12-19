
export default function Brandstory() {
  return (
    <>
      <section
        className="brand-story-section brand-story-section-legacy"
        aria-labelledby="legacy-story-title"
      >
        <div
          className="brand-story-content is-visible"
          data-reveal="left"
        >
          <h2 id="legacy-story-title">
            <strong>NOT MADE FOR EVERYONE.</strong>
          </h2>

          <p>
            Some things are created to be admired. Others are created to be
            remembered.
          </p>

          <p>
            Introducing the Kohinoor Limited Edition — a tribute to those who
            choose their own path and refuse to follow the ordinary.
          </p>

          <p>
            Every detail tells a story of precision, passion and individuality.
            Designed with an uncompromising eye for detail, this exclusive
            timepiece represents something beyond luxury.
          </p>

          <p>
            It represents the courage to be different, the ambition to achieve
            more, and the confidence to stand apart.
          </p>

          <p>
            Not every moment becomes history. But some deserve to be remembered
            forever.
          </p>

          <p className="brand-story-signoff">
            <strong>KOHINOOR — RARE BY DESIGN. TIMELESS BY NATURE.</strong>
          </p>

          <a className="text-link" href="/collections">
            Explore Limited Edition ↗
          </a>
        </div>

        <div
          className="brand-story-image brand-story-image-legacy"
          role="img"
          aria-label="Kohinoor watch representing a timeless legacy"
        />
      </section>

    </>
  );
}
