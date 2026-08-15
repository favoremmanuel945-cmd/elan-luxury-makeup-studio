import { NavLink, Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        ÉLAN
        <span>Beauty Studio</span>
      </Link>

      <nav className="navbar__links" aria-label="Main navigation">
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/portfolio">Portfolio</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/bridal">Bridal</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <Link to="/booking" className="navbar__book">
        Book a session
        <span>↗</span>
      </Link>
    </header>
  );
}

export default Navbar;