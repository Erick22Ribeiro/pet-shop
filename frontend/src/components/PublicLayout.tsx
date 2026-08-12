import { CalendarDays, Menu, Scissors } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";

const publicLinks = [
  { to: "/", label: "Home" },
  { to: "/servicos", label: "Servicos" },
  { to: "/sobre", label: "Sobre" },
  { to: "/agendar", label: "Agendar" }
];

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-ink">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-leaf text-white">
              <Scissors size={19} />
            </span>
            Petshop Aurora
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {publicLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-semibold ${isActive ? "bg-skysoft text-ink" : "text-slate-600 hover:text-leaf"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/admin/login" className="btn-secondary hidden sm:inline-flex">
              <Menu size={16} />
              Painel
            </Link>
            <Link to="/agendar" className="btn-primary">
              <CalendarDays size={16} />
              Solicitar
            </Link>
          </div>
        </div>
      </header>
      <Outlet />
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-8 text-sm text-slate-600 md:grid-cols-3">
          <strong className="text-ink">Petshop Aurora</strong>
          <span>Rua das Palmeiras, 120 - Centro</span>
          <span>WhatsApp: (11) 95555-0101</span>
        </div>
      </footer>
    </div>
  );
}
