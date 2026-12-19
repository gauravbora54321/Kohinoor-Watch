
import { useEffect, useRef, useState } from "react";

export default function Navbar({
  cartCount = 0,
  isAccountPage = false,
  isAboutPage = false,
  isCartPage = false,
  isCollectionsPage = false,
  isContactPage = false,
  isInnerPage = false
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(
    () => new URLSearchParams(window.location.search).get("search") || ""
  );
  const searchInputRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);
  const submitSearch = (event) => {
    event.preventDefault();
    const query = searchTerm.trim();
    if (!query) {
      searchInputRef.current?.focus();
      return;
    }

    window.location.assign(
      `/collections?search=${encodeURIComponent(query)}#all-watches`
    );
  };

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const homePath = isInnerPage ? "/" : "";
  const aboutHref = isAboutPage ? "#about-page" : "/about";
  const collectionsHref = isCollectionsPage
    ? "#all-watches"
    : "/collections";
  const contactHref = isContactPage ? "#contact-page" : "/contact";
  const featuresHref = isInnerPage ? "/#features" : "#features";

  return (
    <header className="site-header">
      <nav className="navbar container">

        <a href={`${homePath}#home`} className="brand-logo" onClick={closeMenu}>
          <span className="brand-fallback">
            Kohinoor
            <small>Watches</small>
          </span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href={`${homePath}#home`} className="nav-link" onClick={closeMenu}>Home</a>
          <a
            href={collectionsHref}
            className="nav-link"
            aria-current={isCollectionsPage ? "page" : undefined}
            onClick={closeMenu}
          >
            Collections
          </a>
          <a
            href={aboutHref}
            className="nav-link"
            aria-current={isAboutPage ? "page" : undefined}
            onClick={closeMenu}
          >
            About
          </a>
          <a href={featuresHref} className="nav-link" onClick={closeMenu}>Features</a>
          <a
            href={contactHref}
            className="nav-link"
            aria-current={isContactPage ? "page" : undefined}
            onClick={closeMenu}
          >
            Contact
          </a>
        </div>

        <div className="nav-actions">
          <a
            href="/cart"
            className="bag-link nav-icon-link"
            aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            aria-current={isCartPage ? "page" : undefined}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 8h14l1.2 13H3.8L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <span className="bag-count">{cartCount}</span>
          </a>

          <a
            href="/account"
            className="nav-icon-link"
            aria-label="Your profile"
            aria-current={isAccountPage ? "page" : undefined}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
            </svg>
          </a>

          <button
            className="nav-icon-button"
            type="button"
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            aria-controls={searchOpen ? "navbar-search" : undefined}
            onClick={() => setSearchOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.3" />
              <path d="m15.5 15.5 4.2 4.2" />
            </svg>
          </button>

          {searchOpen && (
            <form
              className="nav-search-form"
              id="navbar-search"
              role="search"
              onSubmit={submitSearch}
            >
              <label className="sr-only" htmlFor="navbar-search-input">
                Search watches
              </label>
              <input
                ref={searchInputRef}
                id="navbar-search-input"
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search watches..."
              />
              <button type="submit">Search</button>
            </form>
          )}
        </div>

      </nav>
    </header>
  );
}
