// components/Navbar.js
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const location = useLocation();
  const pages = ["Home", "About", "Skills", "Projects", "Reviews", "Contact"];
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-md shadow-md px-8 py-4 flex justify-between items-center transition-all duration-300">
      <h1 className="text-2xl font-bold text-white">Ralph Portfolio</h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-6">
        {pages.map((page) => {
          const path =
            page.toLowerCase() === "home" ? "/" : `/${page.toLowerCase()}`;
          const isActive = location.pathname === path;
          return (
            <Link
              key={page}
              to={path}
              className={`text-white font-medium relative group hover:text-pink-400 transition-colors duration-300 ${
                isActive ? "text-pink-400" : ""
              }`}
            >
              {page}
              <span
                className={`absolute left-0 -bottom-1 w-0 h-[2px] bg-pink-400 transition-all group-hover:w-full ${
                  isActive ? "w-full" : ""
                }`}
              />
            </Link>
          );
        })}
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white text-2xl"
        >
          ☰
        </button>
        {menuOpen && (
          <div className="absolute right-4 top-16 bg-black/80 backdrop-blur-md rounded-xl shadow-lg flex flex-col p-4 gap-4">
            {pages.map((page) => {
              const path =
                page.toLowerCase() === "home" ? "/" : `/${page.toLowerCase()}`;
              return (
                <Link
                  key={page}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className="text-white font-medium hover:text-pink-400 transition"
                >
                  {page}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
