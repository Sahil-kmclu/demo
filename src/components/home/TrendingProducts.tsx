"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star, Eye } from "lucide-react";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";

export default function TrendingProducts() {
    const [activeFilter, setActiveFilter] = useState("all");
    const addItem = useCartStore((s) => s.addItem);
    const toggleWishlist = useCartStore((s) => s.toggleWishlist);
    const wishlist = useCartStore((s) => s.wishlist);

    const filters = [
        { key: "all", label: "All" },
        { key: "electronics", label: "Electronics" },
        { key: "fashion", label: "Fashion" },
        { key: "accessories", label: "Accessories" },
        { key: "gadgets", label: "Gadgets" },
    ];

    const filtered =
        activeFilter === "all"
            ? products.filter((p) => p.trending || p.featured).slice(0, 8)
            : products.filter((p) => p.category === activeFilter).slice(0, 8);

    return (
        <section className="section-padding" style={{ background: "var(--bg-secondary)" }}>
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <span
                        className="text-sm font-semibold uppercase tracking-widest"
                        style={{ color: "var(--color-primary)" }}
                    >
                        Trending
                    </span>
                    <h2
                        className="text-3xl md:text-5xl font-bold mt-3"
                        style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
                    >
                        Popular Products
                    </h2>
                    <p className="text-base mt-4 max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
                        Discover what everyone is talking about. Our most loved products curated just for you.
                    </p>
                </motion.div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {filters.map((f) => (
                        <button
                            key={f.key}
                            onClick={() => setActiveFilter(f.key)}
                            className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300"
                            style={{
                                background: activeFilter === f.key ? "var(--gradient-accent)" : "var(--bg-glass)",
                                color: activeFilter === f.key ? "white" : "var(--text-secondary)",
                                border: `1px solid ${activeFilter === f.key ? "transparent" : "var(--border-color)"}`,
                            }}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filtered.map((product, i) => (
                        <motion.div
                            key={product._id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.05 }}
                            layout
                        >
                            <div className="group premium-card overflow-hidden">
                                {/* Image */}
                                <div className="relative aspect-square overflow-hidden">
                                    <Image
                                        src={product.thumbnail}
                                        alt={product.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    />

                                    {/* Discount Badge */}
                                    {product.discount > 0 && (
                                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white bg-[var(--color-error)]">
                                            -{product.discount}%
                                        </span>
                                    )}

                                    {/* Hover Actions */}
                                    <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30">
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                addItem({
                                                    id: product._id,
                                                    name: product.name,
                                                    price: product.price,
                                                    image: product.thumbnail,
                                                    quantity: 1,
                                                    stock: product.stock,
                                                });
                                            }}
                                            className="w-11 h-11 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-lg"
                                            aria-label="Add to cart"
                                        >
                                            <ShoppingBag size={18} />
                                        </motion.button>

                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                toggleWishlist(product._id);
                                            }}
                                            className="w-11 h-11 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-lg"
                                            aria-label="Toggle wishlist"
                                        >
                                            <Heart
                                                size={18}
                                                fill={wishlist.includes(product._id) ? "#ef4444" : "none"}
                                                stroke={wishlist.includes(product._id) ? "#ef4444" : "currentColor"}
                                            />
                                        </motion.button>

                                        <Link href={`/products/${product.slug}`}>
                                            <motion.div
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="w-11 h-11 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-lg"
                                            >
                                                <Eye size={18} />
                                            </motion.div>
                                        </Link>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="p-5">
                                    <p className="text-xs font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-tertiary)" }}>
                                        {product.brand}
                                    </p>
                                    <Link href={`/products/${product.slug}`}>
                                        <h3
                                            className="font-semibold text-base mb-2 line-clamp-1 hover:underline"
                                            style={{ color: "var(--text-primary)" }}
                                        >
                                            {product.name}
                                        </h3>
                                    </Link>

                                    {/* Rating */}
                                    <div className="flex items-center gap-1.5 mb-3">
                                        <div className="flex items-center gap-0.5">
                                            {Array.from({ length: 5 }).map((_, j) => (
                                                <Star
                                                    key={j}
                                                    size={13}
                                                    fill={j < Math.round(product.rating) ? "#f59e0b" : "none"}
                                                    stroke={j < Math.round(product.rating) ? "#f59e0b" : "var(--text-tertiary)"}
                                                />
                                            ))}
                                        </div>
                                        <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>
                                            ({product.numReviews})
                                        </span>
                                    </div>

                                    {/* Price */}
                                    <div className="flex items-center gap-2">
                                        <span className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                                            {formatPrice(product.price)}
                                        </span>
                                        {product.comparePrice && (
                                            <span className="text-sm line-through" style={{ color: "var(--text-tertiary)" }}>
                                                {formatPrice(product.comparePrice)}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* View All */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <Link href="/products" className="btn-primary inline-block">
                        View All Products
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
