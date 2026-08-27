import { NavLink } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/build-your-own", label: "Build Your Own" },
];

export default function Navbar() {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-accent/20">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <NavLink to="/" className="font-display text-2xl md:text-3xl tracking-wide text-dark hover:text-accent transition-colors">
          Café
        </NavLink>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive ? "text-dark font-medium" : "text-muted hover:text-dark"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <NavLink to="/cart" className="relative">
          <ShoppingBag size={22} className="text-dark" />
          {count > 0 && (
            <span className="absolute -top-2 -right-2 bg-accent text-cream text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {count}
            </span>
          )}
        </NavLink>
      </div>
    </header>
  );
}