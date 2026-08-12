import { CalendarDays, LayoutDashboard, LogOut, PawPrint, Scissors, Users } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/clientes", label: "Clientes", icon: Users },
  { to: "/admin/pets", label: "Pets", icon: PawPrint },
  { to: "/admin/servicos", label: "Servicos", icon: Scissors },
  { to: "/admin/agendamentos", label: "Agenda", icon: CalendarDays }
];

export function AdminLayout() {
  const { logout, user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-ink">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white p-4 md:block">
        <div className="mb-8 flex items-center gap-2 text-lg font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-leaf text-white">
            <Scissors size={18} />
          </span>
          Admin Aurora
        </div>
        <nav className="space-y-1">
          {adminLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/admin"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold ${
                  isActive ? "bg-skysoft text-ink" : "text-slate-600 hover:bg-slate-100 hover:text-ink"
                }`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="md:pl-64">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Painel administrativo</p>
              <h1 className="text-lg font-bold">{user?.nome ?? "Administrador"}</h1>
            </div>
            <button className="btn-secondary" onClick={logout} type="button">
              <LogOut size={16} />
              Sair
            </button>
          </div>
          <nav className="mt-3 flex gap-2 overflow-auto md:hidden">
            {adminLinks.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === "/admin"} className="btn-secondary whitespace-nowrap">
                {label}
              </NavLink>
            ))}
          </nav>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
