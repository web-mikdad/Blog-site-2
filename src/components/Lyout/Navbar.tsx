import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="relative">
      {/* Desktop Navbar */}
      <ul className="hidden md:flex gap-6 font-semibold text-blue-600">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`px-4 py-2 rounded-xl transition-all duration-300 ease-in-out
                ${
                  location.pathname === item.path
                    ? "bg-blue-900 text-blue-200 scale-105"
                    : "hover:bg-blue-950 hover:text-blue-300 hover:scale-105"
                }`}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-blue-200 hover:text-blue-400 transition-all"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="absolute top-12 left-0 w-56 bg-blue-950/95 backdrop-blur-md border border-blue-800 rounded-xl shadow-lg p-4 z-50"
          >
            <ul className="flex flex-col gap-4 text-blue-200 font-semibold">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-3 py-2 rounded-lg transition-all
                      ${
                        location.pathname === item.path
                          ? "bg-blue-800 text-white scale-105"
                          : "hover:bg-blue-900 hover:text-blue-100"
                      }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
