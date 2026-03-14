"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
    User,
    Package,
    Heart,
    Settings,
    LogOut,
    MapPin,
    ChevronRight,
    Star,
} from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";

export default function AccountPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const tabParam = searchParams.get("tab");
    const [activeTab, setActiveTab] = useState(tabParam || "profile");
    const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);
    const wishlist = useCartStore((s) => s.wishlist);
    const toggleWishlist = useCartStore((s) => s.toggleWishlist);

    useEffect(() => {
        const stored = localStorage.getItem("luxemart-user");
        if (stored) {
            setUser(JSON.parse(stored));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("luxemart-token");
        localStorage.removeItem("luxemart-user");
        router.push("/login");
    };

    const wishlistProducts = products.filter((p) => wishlist.includes(p._id));

    const tabs = [
        { id: "profile", name: "Profile", icon: User },
        { id: "orders", name: "Orders", icon: Package },
        { id: "wishlist", name: "Wishlist", icon: Heart },
        { id: "addresses", name: "Addresses", icon: MapPin },
        { id: "settings", name: "Settings", icon: Settings },
    ];

    const mockOrders = [
        { id: "LXM-28374651", date: "Mar 5, 2026", status: "Delivered", total: 449.98, items: 2 },
        { id: "LXM-19284756", date: "Feb 28, 2026", status: "Shipped", total: 599.99, items: 1 },
        { id: "LXM-47382916", date: "Feb 15, 2026", status: "Processing", total: 189.99, items: 1 },
    ];

    return (
        <div className="min-h-screen pt-24" style={{ background: "var(--bg-primary)" }}>
            <div className="container-custom py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div>
                        <div className="premium-card p-6">
                            <div className="text-center mb-6">
                                <div className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold text-white" style={{ background: "var(--gradient-accent)" }}>
                                    {user?.name?.[0] || "U"}
                                </div>
                                <h3 className="font-semibold" style={{ color: "var(--text-primary)" }}>{user?.name || "Guest"}</h3>
                                <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>{user?.email || "Not signed in"}</p>
                            </div>

                            <nav className="space-y-1">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left"
                                        style={{
                                            background: activeTab === tab.id ? "var(--bg-card-hover)" : "transparent",
                                            color: activeTab === tab.id ? "var(--text-primary)" : "var(--text-secondary)",
                                        }}
                                    >
                                        <tab.icon size={18} />
                                        {tab.name}
                                        {tab.id === "wishlist" && wishlist.length > 0 && (
                                            <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--color-primary)", color: "white" }}>
                                                {wishlist.length}
                                            </span>
                                        )}
                                    </button>
                                ))}
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors text-left"
                                    style={{ color: "var(--color-error)" }}
                                >
                                    <LogOut size={18} />
                                    Sign Out
                                </button>
                            </nav>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-3">
                        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                            {/* Profile */}
                            {activeTab === "profile" && (
                                <div className="premium-card p-6 md:p-8">
                                    <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>Profile Information</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-sm font-medium mb-1 block" style={{ color: "var(--text-secondary)" }}>Full Name</label>
                                            <input type="text" defaultValue={user?.name || ""} className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={{ background: "var(--bg-tertiary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-1 block" style={{ color: "var(--text-secondary)" }}>Email</label>
                                            <input type="email" defaultValue={user?.email || ""} className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={{ background: "var(--bg-tertiary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-1 block" style={{ color: "var(--text-secondary)" }}>Phone</label>
                                            <input type="tel" placeholder="+1 (555) 000-0000" className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={{ background: "var(--bg-tertiary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
                                        </div>
                                    </div>
                                    <button className="btn-primary mt-6">Save Changes</button>
                                </div>
                            )}

                            {/* Orders */}
                            {activeTab === "orders" && (
                                <div className="space-y-4">
                                    <h2 className="text-xl font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>Order History</h2>
                                    {mockOrders.map((order) => (
                                        <div key={order.id} className="premium-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                            <div>
                                                <p className="font-semibold" style={{ color: "var(--text-primary)" }}>#{order.id}</p>
                                                <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>{order.date} • {order.items} item{order.items > 1 ? "s" : ""}</p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span
                                                    className="px-3 py-1 rounded-full text-xs font-medium"
                                                    style={{
                                                        background: order.status === "Delivered" ? "rgba(16,185,129,0.1)" : order.status === "Shipped" ? "rgba(99,102,241,0.1)" : "rgba(245,158,11,0.1)",
                                                        color: order.status === "Delivered" ? "var(--color-success)" : order.status === "Shipped" ? "var(--color-primary)" : "var(--color-warning)",
                                                    }}
                                                >
                                                    {order.status}
                                                </span>
                                                <span className="font-bold" style={{ color: "var(--text-primary)" }}>{formatPrice(order.total)}</span>
                                                <ChevronRight size={16} style={{ color: "var(--text-tertiary)" }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Wishlist */}
                            {activeTab === "wishlist" && (
                                <div>
                                    <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                                        My Wishlist ({wishlistProducts.length})
                                    </h2>
                                    {wishlistProducts.length === 0 ? (
                                        <div className="premium-card p-8 text-center">
                                            <Heart size={48} className="mx-auto mb-4" style={{ color: "var(--text-tertiary)" }} />
                                            <p style={{ color: "var(--text-secondary)" }}>Your wishlist is empty</p>
                                            <Link href="/products" className="btn-primary inline-block mt-4">Browse Products</Link>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {wishlistProducts.map((product) => (
                                                <div key={product._id} className="premium-card overflow-hidden group">
                                                    <div className="relative aspect-square overflow-hidden">
                                                        <Image src={product.thumbnail} alt={product.name} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="33vw" />
                                                        <button
                                                            onClick={() => toggleWishlist(product._id)}
                                                            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md"
                                                        >
                                                            <Heart size={16} fill="#ef4444" stroke="#ef4444" />
                                                        </button>
                                                    </div>
                                                    <div className="p-4">
                                                        <Link href={`/products/${product.slug}`}>
                                                            <h3 className="font-semibold text-sm mb-1 hover:underline" style={{ color: "var(--text-primary)" }}>{product.name}</h3>
                                                        </Link>
                                                        <div className="flex items-center gap-1 mb-2">
                                                            {Array.from({ length: 5 }).map((_, j) => (
                                                                <Star key={j} size={12} fill={j < Math.round(product.rating) ? "#f59e0b" : "none"} stroke={j < Math.round(product.rating) ? "#f59e0b" : "var(--text-tertiary)"} />
                                                            ))}
                                                        </div>
                                                        <span className="font-bold" style={{ color: "var(--text-primary)" }}>{formatPrice(product.price)}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Addresses */}
                            {activeTab === "addresses" && (
                                <div className="premium-card p-6 md:p-8">
                                    <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>Saved Addresses</h2>
                                    <p style={{ color: "var(--text-secondary)" }}>No saved addresses yet. Add one during checkout.</p>
                                    <button className="btn-primary mt-4">Add New Address</button>
                                </div>
                            )}

                            {/* Settings */}
                            {activeTab === "settings" && (
                                <div className="premium-card p-6 md:p-8">
                                    <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>Account Settings</h2>
                                    <div className="space-y-6">
                                        <div>
                                            <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>Email Notifications</h3>
                                            {["Order updates", "Promotional emails", "Product recommendations", "Newsletter"].map((item) => (
                                                <label key={item} className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid var(--border-color)" }}>
                                                    <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{item}</span>
                                                    <input type="checkbox" defaultChecked className="accent-[var(--color-primary)]" />
                                                </label>
                                            ))}
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>Change Password</h3>
                                            <input type="password" placeholder="Current password" className="w-full px-4 py-3 rounded-xl outline-none text-sm mb-3" style={{ background: "var(--bg-tertiary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
                                            <input type="password" placeholder="New password" className="w-full px-4 py-3 rounded-xl outline-none text-sm mb-3" style={{ background: "var(--bg-tertiary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }} />
                                            <button className="btn-primary">Update Password</button>
                                        </div>
                                        <div>
                                            <button className="text-sm font-medium" style={{ color: "var(--color-error)" }}>Delete Account</button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
