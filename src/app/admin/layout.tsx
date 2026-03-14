"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    BarChart3,
    Settings,
} from "lucide-react";

const sidebarItems = [
    { href: "/admin", name: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/products", name: "Products", icon: Package },
    { href: "/admin/orders", name: "Orders", icon: ShoppingCart },
    { href: "/admin/customers", name: "Customers", icon: Users },
    { href: "/admin/analytics", name: "Analytics", icon: BarChart3 },
    { href: "/admin/settings", name: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="min-h-screen pt-20" style={{ background: "var(--bg-primary)" }}>
            <div className="flex">
                {/* Sidebar */}
                <aside
                    className="w-64 min-h-[calc(100vh-80px)] shrink-0 hidden lg:block p-4 sticky top-20 self-start"
                    style={{ background: "var(--bg-secondary)", borderRight: "1px solid var(--border-color)" }}
                >
                    <div className="mb-6 px-2">
                        <h2 className="text-lg font-bold" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
                            Admin Panel
                        </h2>
                        <p className="text-xs mt-1" style={{ color: "var(--text-tertiary)" }}>Manage your store</p>
                    </div>

                    <nav className="space-y-1">
                        {sidebarItems.map((item) => {
                            const isActive = item.href === "/admin"
                                ? pathname === "/admin"
                                : pathname.startsWith(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all"
                                    style={{
                                        background: isActive ? "var(--gradient-accent)" : "transparent",
                                        color: isActive ? "white" : "var(--text-secondary)",
                                    }}
                                >
                                    <item.icon size={18} />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                </aside>

                {/* Mobile Nav */}
                <div
                    className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-around py-2 px-1"
                    style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)" }}
                >
                    {sidebarItems.slice(0, 5).map((item) => {
                        const isActive = item.href === "/admin"
                            ? pathname === "/admin"
                            : pathname.startsWith(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="flex flex-col items-center gap-1 px-2 py-1.5 rounded-lg text-[10px] font-medium transition-all"
                                style={{ color: isActive ? "var(--color-primary)" : "var(--text-tertiary)" }}
                            >
                                <item.icon size={18} />
                                {item.name}
                            </Link>
                        );
                    })}
                </div>

                {/* Main Content */}
                <main className="flex-1 p-6 md:p-8 pb-24 lg:pb-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
