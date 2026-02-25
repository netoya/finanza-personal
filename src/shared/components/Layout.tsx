import Link from "next/link";
import { useRouter } from "next/router";
import { ReactNode, useState } from "react";
import { useAuth } from "@/auth/front/AuthContext";

const navItems = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/configuracion", label: "Nuevo Período", icon: "🔄" },
  { href: "/ingresos", label: "Ingresos", icon: "💰" },
  { href: "/roles", label: "Roles", icon: "📋" },
  { href: "/movimientos", label: "Movimientos", icon: "📝" },
  { href: "/asignar", label: "Asignar", icon: "📥" },
  { href: "/cierre", label: "Cierre", icon: "🔒" },
];

export default function Layout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-bg-primary">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-bg-secondary/80 backdrop-blur-xl border-r border-border-default transition-all duration-300 flex flex-col`}
      >
        <div className="p-6 border-b border-border-default">
          <h1
            className={`font-bold text-accent-primary transition-all duration-300 ${
              sidebarOpen ? "text-xl" : "text-sm text-center"
            }`}
          >
            {sidebarOpen ? "💎 Contabilidad" : "💎"}
          </h1>
          {sidebarOpen && (
            <p className="text-text-muted text-xs mt-1">
              Sistema Financiero Personal
            </p>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              router.pathname === item.href ||
              (item.href !== "/" && router.pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? "bg-accent-primary/20 text-accent-primary-hover border border-accent-primary/30"
                    : "text-text-secondary hover:bg-bg-card hover:text-text-primary"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {sidebarOpen && (
                  <span className="text-sm font-medium">{item.label}</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User info + logout */}
        {user && (
          <div className="p-4 border-t border-border-default">
            {sidebarOpen ? (
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{user.nombre}</p>
                  <p className="text-xs text-text-muted truncate">{user.email}</p>
                </div>
                <button
                  onClick={logout}
                  className="text-text-muted hover:text-accent-danger transition-colors text-sm ml-2 shrink-0"
                  title="Cerrar sesión"
                >
                  🚪
                </button>
              </div>
            ) : (
              <button
                onClick={logout}
                className="w-full text-center text-text-muted hover:text-accent-danger transition-colors"
                title="Cerrar sesión"
              >
                🚪
              </button>
            )}
          </div>
        )}

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-4 border-t border-border-default text-text-muted hover:text-text-primary transition-colors text-sm"
        >
          {sidebarOpen ? "◀ Colapsar" : "▶"}
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
