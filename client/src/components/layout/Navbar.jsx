import { useState } from "react";
import { Link } from "react-router-dom";

import Container from "../ui/Container";
import Logo from "../common/Logo";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <Container>
        <nav className="flex items-center justify-between h-20">
          <Logo />

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8 font-medium">
            <li>
              <Link
                to="/"
                className="hover:text-blue-600 transition-colors"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/states"
                className="hover:text-blue-600 transition-colors"
              >
                States
              </Link>
            </li>

            <li>
              <Link
                to="/categories"
                className="hover:text-blue-600 transition-colors"
              >
                Categories
              </Link>
            </li>

            <li>
              <Link
                to="/search"
                className="hover:text-blue-600 transition-colors"
              >
                Search
              </Link>
            </li>
          </ul>

          {/* Desktop Admin Login */}
          <Link
            to="/admin"
            className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Admin Login
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700 text-3xl focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4">
            <ul className="flex flex-col gap-2 font-medium">
              <li>
                <Link
                  to="/"
                  onClick={closeMenu}
                  className="block px-4 py-3 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-colors"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/states"
                  onClick={closeMenu}
                  className="block px-4 py-3 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-colors"
                >
                  States
                </Link>
              </li>

              <li>
                <Link
                  to="/categories"
                  onClick={closeMenu}
                  className="block px-4 py-3 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-colors"
                >
                  Categories
                </Link>
              </li>

              <li>
                <Link
                  to="/search"
                  onClick={closeMenu}
                  className="block px-4 py-3 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-colors"
                >
                  Search
                </Link>
              </li>

              <li className="pt-2">
                <Link
                  to="/admin"
                  onClick={closeMenu}
                  className="block text-center bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>
        )}
      </Container>
    </header>
  );
}

export default Navbar;