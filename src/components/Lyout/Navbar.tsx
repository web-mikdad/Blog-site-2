import { Link, useLocation } from "react-router-dom";

export const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="flex justify-center py-4 bg-transparent">
      <ul className="flex gap-6 font-semibold text-blue-600">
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
    </nav>
  );
};
