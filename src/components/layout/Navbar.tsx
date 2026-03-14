"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    ShoppingBag,
    Heart,
    User,
    Menu,
    X,
    Sun,
    Moon,
    ChevronDown,
} from "lucide-react";
import { useTheme } from "@/providers/ThemeProvider";
import { useCartStore } from "@/store/cartStore";

const navLinks = [
    { name: "Home", href: "/" },
    {
        name: "Shop",
        href: "/products",
        submenu: [
            { name: "All Products", href: "/products" },
            { name: "Electronics", href: "/products?category=electronics" },
            { name: "Fashion", href: "/products?category=fashion" },
            { name: "Accessories", href: "/products?category=accessories" },
            { name: "Home Essentials", href: "/products?category=home-essentials" },
            { name: "Gadgets", href: "/products?category=gadgets" },
        ],
    },
    { name: "Categories", href: "/products" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
    const searchRef = useRef<HTMLInputElement>(null);
    const itemCount = useCartStore((s) => s.getItemCount());
    const wishlistCount = useCartStore((s) => s.wishlist.length);

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (searchOpen && searchRef.current) {
            searchRef.current.focus();
        }
    }, [searchOpen]);

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                        ? "glass-strong shadow-lg"
                        : "bg-transparent"
                    }`}
            >
                <nav className="container-custom flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center">
                            <span className="text-white font-bold text-sm">L</span>
                        </div>
                        <span
                            className="text-xl font-bold tracking-tight"
                            style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
                        >
                            Luxe<span className="gradient-text">Mart</span>
                        </span>
                    </Link>

                    {/* Desktop Nav Links */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <div
                                key={link.name}
                                className="relative"
                                onMouseEnter={() => link.submenu && setActiveSubmenu(link.name)}
                                onMouseLeave={() => setActiveSubmenu(null)}
                            >
                                <Link
                                    href={link.href}
                                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors"
                                    style={{ color: "var(--text-secondary)" }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.color = "var(--text-primary)")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.color = "var(--text-secondary)")
                                    }
                                >
                                    {link.name}
                                    {link.submenu && <ChevronDown size={14} />}
                                </Link>

                                {/* Submenu */}
                                <AnimatePresence>
                                    {link.submenu && activeSubmenu === link.name && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            transition={{ duration: 0.2 }}
                                            className="absolute top-full left-0 mt-1 py-2 min-w-[200px] rounded-xl glass-strong shadow-xl"
                                        >
                                            {link.submenu.map((sub) => (
                                                <Link
                                                    key={sub.name}
                                                    href={sub.href}
                                                    className="block px-4 py-2.5 text-sm transition-colors"
                                                    style={{ color: "var(--text-secondary)" }}
                                                    onMouseEnter={(e) => {
                                                        e.currentTarget.style.color = "var(--text-primary)";
                                                        e.currentTarget.style.background = "var(--bg-card-hover)";
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.currentTarget.style.color = "var(--text-secondary)";
                                                        e.currentTarget.style.background = "transparent";
                                                    }}
                                                >
                                                    {sub.name}
                                                </Link>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center gap-2">
                        {/* Search */}
                        <AnimatePresence>
                            {searchOpen && (
                                <motion.div
                                    initial={{ width: 0, opacity: 0 }}
                                    animate={{ width: 240, opacity: 1 }}
                                    exit={{ width: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="hidden md:block overflow-hidden"
                                >
                                    <input
                                        ref={searchRef}
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search products..."
                                        className="w-full px-4 py-2 rounded-lg text-sm outline-none"
                                        style={{
                                            background: "var(--bg-glass-strong)",
                                            color: "var(--text-primary)",
                                            border: "1px solid var(--border-color)",
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" && searchQuery.trim()) {
                                                window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
                                            }
                                        }}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            onClick={() => setSearchOpen(!searchOpen)}
                            className="p-2.5 rounded-xl transition-colors"
                            style={{ color: "var(--text-secondary)" }}
                            aria-label="Search"
                        >
                            <Search size={20} />
                        </button>

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2.5 rounded-xl transition-colors"
                            style={{ color: "var(--text-secondary)" }}
                            aria-label="Toggle theme"
                        >
                            <motion.div
                                key={theme}
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                transition={{ duration: 0.3 }}
                            >
                                {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                            </motion.div>
                        </button>

                        {/* Wishlist */}
                        <Link
                            href="/account?tab=wishlist"
                            className="p-2.5 rounded-xl transition-colors relative hidden md:block"
                            style={{ color: "var(--text-secondary)" }}
                            aria-label="Wishlist"
                        >
                            <Heart size={20} />
                            {wishlistCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center text-white bg-[var(--color-primary)]">
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>

                        {/* Cart */}
                        <Link
                            href="/cart"
                            className="p-2.5 rounded-xl transition-colors relative"
                            style={{ color: "var(--text-secondary)" }}
                            aria-label="Cart"
                        >
                            <ShoppingBag size={20} />
                            {itemCount > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center text-white bg-[var(--color-primary)]"
                                >
                                    {itemCount}
                                </motion.span>
                            )}
                        </Link>

                        {/* User */}
                        <Link
                            href="/login"
                            className="p-2.5 rounded-xl transition-colors hidden md:block"
                            style={{ color: "var(--text-secondary)" }}
                            aria-label="Account"
                        >
                            <User size={20} />
                        </Link>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="p-2.5 rounded-xl transition-colors lg:hidden"
                            style={{ color: "var(--text-secondary)" }}
                            aria-label="Menu"
                        >
                            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </nav>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-40 lg:hidden"
                        style={{ background: "var(--bg-primary)" }}
                    >
                        <div className="flex flex-col h-full pt-24 px-6 pb-8">
                            {/* Mobile Search */}
                            <div className="mb-6">
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    className="w-full px-4 py-3 rounded-xl text-base outline-none"
                                    style={{
                                        background: "var(--bg-tertiary)",
                                        color: "var(--text-primary)",
                                        border: "1px solid var(--border-color)",
                                    }}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" && searchQuery.trim()) {
                                            window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
                                            setIsMobileMenuOpen(false);
                                        }
                                    }}
                                />
                            </div>

                            {/* Mobile Nav Links */}
                            <div className="flex flex-col gap-1">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="block py-3 text-lg font-medium"
                                            style={{ color: "var(--text-primary)" }}
                                        >
                                            {link.name}
                                        </Link>
                                        {link.submenu && (
                                            <div className="pl-4 flex flex-col gap-1">
                                                {link.submenu.map((sub) => (
                                                    <Link
                                                        key={sub.name}
                                                        href={sub.href}
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                        className="block py-2 text-sm"
                                                        style={{ color: "var(--text-secondary)" }}
                                                    >
                                                        {sub.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>

                            {/* Mobile Bottom Actions */}
                            <div className="mt-auto flex gap-4">
                                <Link
                                    href="/login"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="btn-primary flex-1 text-center"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/account?tab=wishlist"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="btn-secondary flex-1 text-center"
                                >
                                    Wishlist
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
