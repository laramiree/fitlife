import { useState } from "react";
import { Link } from "react-router";
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  function closeMenu() {
    setMenuOpen(false);
  }
  return (
    <nav className="bg-slate-950 px-4 py-4 text-white md:px-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <Link
          to="/" onClick={closeMenu}
          className="text-2xl font-bold" >
          <span className="text-green-400">ϟ</span> FitLife
        </Link>
        <button
          type="button"
          className="rounded-lg border border-slate-600 px-3 py-2 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="navigation-links"
          onClick={function () {
            setMenuOpen(!menuOpen);  }}  >
          {menuOpen ? "Close ✕" : "Menu ☰"}
        </button>
        <div
          id="navigation-links"
          className={
            (menuOpen ? "flex" : "hidden") +
            " w-full flex-col gap-3 md:flex md:w-auto md:flex-row md:items-center md:gap-6"
          }  >
          <Link
            to="/food"
            onClick={closeMenu}
            className="rounded-full px-4 py-2 hover:bg-slate-800"
          >
            Healthy Food
          </Link>

          <Link
            to="/recipes"
            onClick={closeMenu}
            className="rounded-full bg-green-500 px-4 py-2 font-semibold text-slate-950 hover:bg-green-400"
          >
            Healthy Recipes
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;