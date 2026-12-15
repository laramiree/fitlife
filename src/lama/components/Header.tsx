import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="page-container flex flex-wrap items-center justify-between gap-4 py-4">
        <Link className="logo" to="/" onClick={closeMenu}>
          <span aria-hidden="true">ϟ</span> FitLife
        </Link>
        <button
          className="menu-button md:hidden"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close ×" : "Menu ☰"}
        </button>
        <nav
          id="main-nav"
          aria-label="Main navigation"
          className={`${menuOpen ? "flex" : "hidden"} order-3 w-full flex-col gap-2 md:order-none md:flex md:w-auto md:flex-row md:items-center md:gap-3`}
        >
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/healthy-food" onClick={closeMenu}>
            Food & nutrition
          </NavLink>
          <Link to="/#programs" onClick={closeMenu}>
            Fitness
          </Link>
          <NavLink to="/about" onClick={closeMenu}>
            About us
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </nav>
        <Link
          to="/contact"
          className="btn ml-auto py-2 text-sm md:ml-0"
          onClick={closeMenu}
        >
          Get started
        </Link>
      </div>
    </header>
  );
}

export default Header;
