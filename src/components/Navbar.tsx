import { Home, FileText, Newspaper, Wrench } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/transformations", label: "Transformations", icon: Wrench },
  { to: "/content-hub", label: "Content Hub", icon: Newspaper },
  { to: "/quote", label: "Get a Quote", icon: FileText },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/85 backdrop-blur">
      <div className="container-shell flex h-20 items-center justify-between">
        <div className="font-display text-3xl font-bold tracking-tight">JAWORKS</div>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `font-mono text-sm uppercase tracking-wider ${isActive ? "text-[--color-brand]" : "text-zinc-600 hover:text-zinc-900"}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
