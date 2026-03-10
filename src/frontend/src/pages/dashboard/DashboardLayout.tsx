import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  CreditCard,
  LayoutDashboard,
  Package,
  ShoppingBag,
} from "lucide-react";
import type React from "react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const navItems = [
    {
      to: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      exact: true,
    },
    { to: "/dashboard/products", label: "Products", icon: Package },
    { to: "/dashboard/orders", label: "Orders", icon: ShoppingBag },
    { to: "/dashboard/billing", label: "Billing Details", icon: CreditCard },
  ];

  const isActive = (to: string, exact?: boolean) => {
    if (exact) {
      return currentPath === to;
    }
    return currentPath.startsWith(to);
  };

  return (
    <div className="container py-8">
      <div className="grid md:grid-cols-[240px_1fr] gap-8">
        <aside className="space-y-4">
          <div className="px-3 py-2">
            <h2 className="mb-2 px-2 text-lg font-semibold">
              Seller Dashboard
            </h2>
          </div>
          <Separator />
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.to, item.exact);
              return (
                <Button
                  key={item.to}
                  variant={active ? "secondary" : "ghost"}
                  className="w-full justify-start gap-2"
                  asChild
                >
                  <Link to={item.to}>
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                </Button>
              );
            })}
          </nav>
        </aside>
        <main className="space-y-6">{children}</main>
      </div>
    </div>
  );
}
