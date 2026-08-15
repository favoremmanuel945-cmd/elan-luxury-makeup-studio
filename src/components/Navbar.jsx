import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="navbar">
        <Link
          to="/"
          className="navbar__brand"
          onClick={closeMenu}
        >
          ÉLAN
          <span>Beauty Studio</span>
        </Link>

        <nav
          className="navbar__links"
          aria-label="Main navigation"
        >
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/portfolio">Portfolio</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/bridal">Bridal</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <Link
          to="/booking"
          className="navbar__book"
          onClick={closeMenu}
        >
          Book a session
          <span>↗</span>
        </Link>

        <button
          type="button"
          className={`navbar__menu-button ${
            menuOpen ? "navbar__menu-button--open" : ""
          }`}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            setMenuOpen((current) => !current);
          }}
        >
          <span />
          <span />
        </button>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-nav ${
          menuOpen ? "mobile-nav--open" : ""
        }`}
        inert={!menuOpen}
      >
        <div className="mobile-nav__background" />

        <div className="mobile-nav__inner">
          <p className="mobile-nav__eyebrow">
            Navigation
          </p>

          <nav
            className="mobile-nav__links"
            aria-label="Mobile navigation"
          >
            <NavLink
              to="/"
              onClick={closeMenu}
            >
              <span>01</span>
              Home
            </NavLink>

            <NavLink
              to="/services"
              onClick={closeMenu}
            >
              <span>02</span>
              Services
            </NavLink>

            <NavLink
              to="/portfolio"
              onClick={closeMenu}
            >
              <span>03</span>
              Portfolio
            </NavLink>

            <NavLink
              to="/about"
              onClick={closeMenu}
            >
              <span>04</span>
              About
            </NavLink>

            <NavLink
              to="/bridal"
              onClick={closeMenu}
            >
              <span>05</span>
              Bridal
            </NavLink>

            <NavLink
              to="/contact"
              onClick={closeMenu}
            >
              <span>06</span>
              Contact
            </NavLink>
          </nav>

          <div className="mobile-nav__bottom">
            <Link
              to="/booking"
              className="mobile-nav__booking"
              onClick={closeMenu}
            >
              Book a session
              <span>↗</span>
            </Link>

            <p>
              Lagos · Nigeria
              <br />
              Luxury Makeup Artistry
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;