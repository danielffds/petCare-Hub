import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Dog, LayoutDashboard, Calendar, ShoppingBag, Users, PawPrint, Star, Bell, Gift, FileText, MessageSquare, Settings, LogOut, ChevronLeft, Menu, Shield, Briefcase, UserCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useRole, UserRole } from "@/contexts/RoleContext";

const allNavItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard", roles: ["ADMIN", "EMPLOYEE"] as UserRole[] },
  { icon: Calendar, label: "Agendamentos", path: "/appointments", roles: ["ADMIN", "EMPLOYEE", "CLIENT"] as UserRole[] },
  { icon: PawPrint, label: "Meus Pets", path: "/pets", roles: ["CLIENT"] as UserRole[] },
  { icon: ShoppingBag, label: "Loja", path: "/shop", roles: ["ADMIN", "CLIENT"] as UserRole[] },
  { icon: Star, label: "Avaliações", path: "/reviews", roles: ["ADMIN", "CLIENT"] as UserRole[] },
  { icon: Bell, label: "Notificações", path: "/notifications", roles: ["ADMIN", "EMPLOYEE", "CLIENT"] as UserRole[] },
  { icon: Gift, label: "Fidelidade", path: "/loyalty", roles: ["ADMIN", "CLIENT"] as UserRole[] },
  { icon: MessageSquare, label: "Chat IA", path: "/chat", roles: ["CLIENT"] as UserRole[] },
  { icon: FileText, label: "Blog", path: "/blog", roles: ["ADMIN"] as UserRole[] },
  { icon: Users, label: "Funcionários", path: "/employees", roles: ["ADMIN"] as UserRole[] },
  { icon: Settings, label: "Configurações", path: "/settings", roles: ["ADMIN", "EMPLOYEE", "CLIENT"] as UserRole[] },
];

const roleLabels: Record<UserRole, { label: string; icon: typeof Shield; color: string }> = {
  ADMIN: { label: "Admin", icon: Shield, color: "bg-destructive/10 text-destructive" },
  EMPLOYEE: { label: "Funcionário", icon: Briefcase, color: "bg-secondary/10 text-secondary" },
  CLIENT: { label: "Cliente", icon: UserCircle, color: "bg-primary/10 text-primary" },
};

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { role, setRole } = useRole();

  const navItems = allNavItems.filter((item) => item.roles.includes(role));

  return (
    <div className="min-h-screen flex bg-background">
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-foreground/40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      <aside className={cn(
        "fixed lg:static z-50 h-screen flex flex-col bg-sidebar text-sidebar-foreground transition-all duration-300 border-r border-sidebar-border",
        collapsed ? "w-16" : "w-64",
        mobileOpen ? "left-0" : "-left-64 lg:left-0"
      )}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-sidebar-border">
          {!collapsed && (
            <Link to="/" className="flex items-center gap-2">
              <Dog className="h-7 w-7 text-sidebar-primary" />
              <span className="font-heading text-lg font-semibold">PetShop</span>
            </Link>
          )}
          {collapsed && <Dog className="h-7 w-7 text-sidebar-primary mx-auto" />}
          <button onClick={() => setCollapsed(!collapsed)} className="hidden lg:block text-sidebar-foreground/60 hover:text-sidebar-foreground">
            <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
          </button>
        </div>

        {/* Role Switcher */}
        {!collapsed && (
          <div className="px-3 pt-3 pb-1">
            <p className="text-[10px] uppercase tracking-wider text-sidebar-foreground/40 px-1 mb-1.5">Visualizar como</p>
            <div className="flex gap-1">
              {(["ADMIN", "EMPLOYEE", "CLIENT"] as UserRole[]).map((r) => {
                const info = roleLabels[r];
                const RoleIcon = info.icon;
                return (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-1 text-[11px] font-medium py-1.5 rounded-md transition-colors",
                      role === r
                        ? info.color + " ring-1 ring-current/20"
                        : "text-sidebar-foreground/50 hover:bg-sidebar-accent"
                    )}
                  >
                    <RoleIcon className="h-3 w-3" />
                    {info.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <nav className="flex-1 py-4 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-sm transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <Link to="/" className={cn(
            "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors",
          )}>
            <LogOut className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span>Sair</span>}
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 flex items-center gap-4 px-6 border-b bg-background">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden text-foreground">
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            {(() => {
              const info = roleLabels[role];
              const RoleIcon = info.icon;
              return (
                <span className={cn("text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1", info.color)}>
                  <RoleIcon className="h-3 w-3" /> {info.label}
                </span>
              );
            })()}
            <Bell className="h-5 w-5 text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-semibold">
              J
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
