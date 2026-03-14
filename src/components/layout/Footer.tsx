"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    Facebook,
    Twitter,
    Instagram,
    Youtube,
    Mail,
    MapPin,
    Phone,
    ArrowRight,
} from "lucide-react";
import { useState } from "react";

const footerSections = [
    {
        title: "Shop",
        links: [
            { name: "All Products", href: "/products" },
            { name: "New Arrivals", href: "/products?sort=newest" },
            { name: "Best Sellers", href: "/products?sort=popular" },
            { name: "Sale", href: "/products?sale=true" },
            { name: "Gift Cards", href: "#" },
        ],
    },
    {
        title: "Categories",
        links: [
            { name: "Electronics", href: "/products?category=electronics" },
            { name: "Fashion", href: "/products?category=fashion" },
            { name: "Accessories", href: "/products?category=accessories" },
            { name: "Home Essentials", href: "/products?category=home-essentials" },
            { name: "Gadgets", href: "/products?category=gadgets" },
        ],
    },
    {
        title: "Support",
        links: [
            { name: "Help Center", href: "#" },
            { name: "Shipping Info", href: "#" },
            { name: "Returns", href: "#" },
            { name: "Order Tracking", href: "#" },
            { name: "Size Guide", href: "#" },
        ],
    },
    {
        title: "Company",
        links: [
            { name: "About Us", href: "#about" },
            { name: "Careers", href: "#" },
            { name: "Press", href: "#" },
            { name: "Privacy Policy", href: "#" },
            { name: "Terms of Service", href: "#" },
        ],
    },
];

const socialLinks = [
    { icon: Facebook, href: "#", name: "Facebook" },
    { icon: Twitter, href: "#", name: "Twitter" },
    { icon: Instagram, href: "#", name: "Instagram" },
    { icon: Youtube, href: "#", name: "YouTube" },
];

export default function Footer() {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail("");
            setTimeout(() => setSubscribed(false), 3000);
        }
    };

    return (
        <footer
            className="relative overflow-hidden"
            style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)" }}
        >
            {/* Newsletter Bar */}
            <div className="container-custom py-12">
                <div
                    className="rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6"
                    style={{ background: "var(--gradient-accent)" }}
                >
                    <div>
                        <h3
                            className="text-2xl md:text-3xl font-bold text-white mb-2"
                            style={{ fontFamily: "var(--font-display)" }}
                        >
                            Join Our Premium Community
                        </h3>
                        <p className="text-white/80 text-sm md:text-base">
                            Receive exclusive offers, new arrivals, and insider-only discounts.
                        </p>
                    </div>
                    <form
                        onSubmit={handleSubscribe}
                        className="flex w-full md:w-auto gap-3"
                    >
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="flex-1 md:w-72 px-5 py-3 rounded-xl bg-white/20 text-white placeholder:text-white/60 outline-none border border-white/20 focus:border-white/40 transition-colors backdrop-blur-sm"
                            required
                        />
                        <button
                            type="submit"
                            className="px-6 py-3 rounded-xl bg-white text-[var(--color-primary)] font-semibold hover:bg-white/90 transition-all flex items-center gap-2 whitespace-nowrap"
                        >
                            {subscribed ? "Subscribed ✓" : "Subscribe"}
                            {!subscribed && <ArrowRight size={16} />}
                        </button>
                    </form>
                </div>
            </div>

            {/* Main Footer */}
            <div className="container-custom py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-4 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center">
                                <span className="text-white font-bold text-sm">L</span>
                            </div>
                            <span
                                className="text-xl font-bold"
                                style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
                            >
                                Luxe<span className="gradient-text">Mart</span>
                            </span>
                        </Link>
                        <p className="text-sm mb-6" style={{ color: "var(--text-tertiary)", lineHeight: 1.7 }}>
                            Premium products for modern living. Curated collection of the finest
                            products delivered to your doorstep.
                        </p>

                        {/* Contact Info */}
                        <div className="flex flex-col gap-3 mb-6">
                            <div className="flex items-center gap-3 text-sm" style={{ color: "var(--text-secondary)" }}>
                                <MapPin size={16} />
                                <span>123 Commerce St, New York, NY</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm" style={{ color: "var(--text-secondary)" }}>
                                <Phone size={16} />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm" style={{ color: "var(--text-secondary)" }}>
                                <Mail size={16} />
                                <span>hello@luxemart.com</span>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.name}
                                    href={social.href}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                                    style={{
                                        background: "var(--bg-glass)",
                                        border: "1px solid var(--border-color)",
                                        color: "var(--text-secondary)",
                                    }}
                                    aria-label={social.name}
                                >
                                    <social.icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Link Columns */}
                    {footerSections.map((section) => (
                        <div key={section.title}>
                            <h4
                                className="text-sm font-semibold uppercase tracking-wider mb-4"
                                style={{ color: "var(--text-primary)" }}
                            >
                                {section.title}
                            </h4>
                            <ul className="flex flex-col gap-2.5">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-sm transition-colors hover:translate-x-1 inline-block"
                                            style={{ color: "var(--text-tertiary)" }}
                                            onMouseEnter={(e) =>
                                                (e.currentTarget.style.color = "var(--text-primary)")
                                            }
                                            onMouseLeave={(e) =>
                                                (e.currentTarget.style.color = "var(--text-tertiary)")
                                            }
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Bar */}
            <div
                className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4"
                style={{ borderTop: "1px solid var(--border-color)" }}
            >
                <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
                    © 2026 LuxeMart. All rights reserved.
                </p>
                <div className="flex items-center gap-6">
                    <Link
                        href="#"
                        className="text-xs"
                        style={{ color: "var(--text-tertiary)" }}
                    >
                        Privacy Policy
                    </Link>
                    <Link
                        href="#"
                        className="text-xs"
                        style={{ color: "var(--text-tertiary)" }}
                    >
                        Terms of Service
                    </Link>
                    <Link
                        href="#"
                        className="text-xs"
                        style={{ color: "var(--text-tertiary)" }}
                    >
                        Cookie Policy
                    </Link>
                </div>
            </div>
        </footer>
    );
}
