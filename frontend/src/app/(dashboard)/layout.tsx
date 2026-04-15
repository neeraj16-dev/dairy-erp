"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AreaChart,
  Box,
  Briefcase,
  ChevronRight,
  Contact,
  CreditCard,
  Droplets,
  FileText,
  HelpCircle,
  LayoutDashboard,
  Loader2,
  Package,
  Settings,
  Truck,
  Users,
} from "lucide-react";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarInset,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Topbar } from "@/components/app/topbar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
  icon: React.ElementType;
  subItems?: { href: string; label: string }[];
};

const navItems: Record<string, NavItem[]> = {
  general: [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/farmers", label: "Farmers", icon: Users },
    { href: "/milk-collection", label: "Milk Collection", icon: Droplets },
    { href: "/transport", label: "Transport", icon: Truck },
    { href: "/stock", label: "Stock", icon: Package },
  ],
  management: [
    {
      href: "/products",
      label: "Products",
      icon: Package,
      subItems: [
        { href: "/products/inventory", label: "Inventory" },
        { href: "/products/type", label: "Type" },
        { href: "/products/packaged-inventory", label: "Packaged Inventory" },
        { href: "/products/packaged-type", label: "Packaged Type" },
      ],
    },
    { href: "/customers", label: "Customers", icon: Contact },
    {
      href: "/billing",
      label: "Billing",
      icon: CreditCard,
      subItems: [
        { href: "/billing/supplier", label: "Supplier" },
        { href: "/billing/orders", label: "Orders" },
        { href: "/billing/sales", label: "Sales" },
      ],
    },
    { href: "/employees", label: "Employees", icon: Briefcase },
  ],
  reports: [
    { href: "/reports", label: "Reports", icon: FileText },
    { href: "/statistics", label: "Statistics", icon: AreaChart },
  ],
  system: [
    { href: "/settings", label: "Settings", icon: Settings },
    { href: "/help", label: "Help & Support", icon: HelpCircle },
  ],
};


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/dashboard/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  if (isAuthenticated === null) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const renderNavSection = (items: NavItem[]) => (
    <SidebarMenu className="px-4">
      {items.map((item) => {
        if (item.subItems) {
          return (
            <Collapsible
              key={item.label}
              asChild
              defaultOpen={pathname === item.href || pathname.startsWith(item.href + "/")}
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton
                    tooltip={item.label}
                    className="text-foreground data-[active=true]:text-primary-foreground data-[active=true]:bg-primary"
                    isActive={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                    <ChevronRight className="ml-auto w-4 h-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.subItems.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.label}>
                        <SidebarMenuSubButton
                          asChild
                          isActive={pathname === subItem.href}
                        >
                          <Link href={subItem.href}>
                            <span>{subItem.label}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          );
        }

        return (
          <SidebarMenuItem key={item.label}>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))}
              tooltip={item.label}
              className="text-foreground data-[active=true]:text-primary-foreground data-[active=true]:bg-primary"
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Box className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">Dairy ERP</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <div className="flex flex-col gap-2">
            <Separator />
            <div>
              <p className="mb-2 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">General</p>
              {renderNavSection(navItems.general)}
            </div>
            <Separator />
            <div>
              <p className="mb-2 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Management</p>
              {renderNavSection(navItems.management)}
            </div>
            <Separator/>
            <div>
              <p className="mb-2 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Reports</p>
              {renderNavSection(navItems.reports)}
            </div>
          </div>

        </SidebarContent>
        <SidebarFooter>
          <Separator />
          <SidebarMenu className="px-4">
            {navItems.system.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.label} className="text-foreground data-[active=true]:text-primary-foreground data-[active=true]:bg-primary">
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Topbar title="Dashboard Overview" />
        <main className="p-4 lg:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
