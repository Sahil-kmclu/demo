"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
    Heart,
    ShoppingBag,
    Star,
    Eye,
    SlidersHorizontal,
    Grid3X3,
    LayoutList,
    X,
} from "lucide-react";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";

type SortOption = "newest" | "price-low" | "price-high" | "rating" | "popular";

export default function ProductsPage() {
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get("category");
    const searchParam = searchParams.get("search");

    const [selectedCategory, setSelectedCategory] = useState(categoryParam || "all");
    const [sortBy, setSortBy] = useState<SortOption>("popular");
    const [priceRange, setPriceRange] = useState([0, 1000]);
    const [showFilters, setShowFilters] = useState(false);
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

    const addItem = useCartStore((s) => s.addItem);
    const toggleWishlist = useCartStore((s) => s.toggleWishlist);
    const wishlist = useCartStore((s) => s.wishlist);

    const allCategories = ["all", ...new Set(products.map((p) => p.category))];

    const filtered = useMemo(() => {
        let result = [...products];

        if (searchParam) {
            const q = searchParam.toLowerCase();
            result = result.filter(
                (p) =>
                    p.name.toLowerCase().includes(q) ||
                    p.description.toLowerCase().includes(q) ||
                    p.tags.some((t) => t.includes(q))
            );
        }

        if (selectedCategory !== "all") {
            result = result.filter((p) => p.category === selectedCategory);
        }

        result = result.filter(
            (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
        );

        switch (sortBy) {
            case "price-low":
                result.sort((a, b) => a.price - b.price);
                break;
            case "price-high":
                result.sort((a, b) => b.price - a.price);
                break;
            case "rating":
                result.sort((a, b) => b.rating - a.rating);
                break;
            case "popular":
                result.sort((a, b) => b.sold - a.sold);
                break;
            default:
                break;
        }

        return result;
    }, [selectedCategory, sortBy, priceRange, searchParam]);

    return (
        <div className="min-h-screen pt-24" style={{ background: "var(--bg-primary)" }}>
            <div className="container-custom py-8">
                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8"
                >
                    <h1
                        className="text-3xl md:text-5xl font-bold"
                        style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
                    >
                        {searchParam ? `Results for "${searchParam}"` : "All Products"}
                    </h1>
                    <p className="text-base mt-2" style={{ color: "var(--text-secondary)" }}>
                        {filtered.length} products found
                    </p>
                </motion.div>

                {/* Toolbar */}
                <div
                    className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8"
                    style={{ borderBottom: "1px solid var(--border-color)" }}
                >
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
                            style={{
                                background: "var(--bg-glass)",
                                border: "1px solid var(--border-color)",
                                color: "var(--text-secondary)",
                            }}
                        >
                            <SlidersHorizontal size={16} />
                            Filters
                        </button>

                        {/* Category Pills */}
                        <div className="hidden md:flex gap-2">
                            {allCategories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className="px-4 py-2 rounded-full text-xs font-medium capitalize transition-all"
                                    style={{
                                        background: selectedCategory === cat ? "var(--gradient-accent)" : "var(--bg-glass)",
                                        color: selectedCategory === cat ? "#fff" : "var(--text-secondary)",
                                        border: `1px solid ${selectedCategory === cat ? "transparent" : "var(--border-color)"}`,
                                    }}
                                >
                                    {cat === "all" ? "All" : cat.replace("-", " ")}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Sort */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as SortOption)}
                            className="px-4 py-2.5 rounded-xl text-sm outline-none cursor-pointer"
                            style={{
                                background: "var(--bg-glass)",
                                border: "1px solid var(--border-color)",
                                color: "var(--text-secondary)",
                            }}
                        >
                            <option value="popular">Most Popular</option>
                            <option value="newest">Newest</option>
                            <option value="price-low">Price: Low → High</option>
                            <option value="price-high">Price: High → Low</option>
                            <option value="rating">Highest Rated</option>
                        </select>

                        {/* View Toggle */}
                        <div className="hidden md:flex rounded-xl overflow-hidden" style={{ border: "1px solid var(--border-color)" }}>
                            <button
                                onClick={() => setViewMode("grid")}
                                className="p-2.5 transition-colors"
                                style={{
                                    background: viewMode === "grid" ? "var(--bg-glass-strong)" : "transparent",
                                    color: "var(--text-secondary)",
                                }}
                            >
                                <Grid3X3 size={18} />
                            </button>
                            <button
                                onClick={() => setViewMode("list")}
                                className="p-2.5 transition-colors"
                                style={{
                                    background: viewMode === "list" ? "var(--bg-glass-strong)" : "transparent",
                                    color: "var(--text-secondary)",
                                }}
                            >
                                <LayoutList size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex gap-8">
                    {/* Filters Sidebar */}
                    {showFilters && (
                        <motion.aside
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="w-64 shrink-0 hidden md:block"
                        >
                            <div className="premium-card p-6 sticky top-24">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-semibold" style={{ color: "var(--text-primary)" }}>
                                        Filters
                                    </h3>
                                    <button onClick={() => setShowFilters(false)}>
                                        <X size={18} style={{ color: "var(--text-tertiary)" }} />
                                    </button>
                                </div>

                                {/* Categories */}
                                <div className="mb-6">
                                    <h4 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
                                        Category
                                    </h4>
                                    {allCategories.map((cat) => (
                                        <button
                                            key={cat}
                                            onClick={() => setSelectedCategory(cat)}
                                            className="block w-full text-left px-3 py-2 rounded-lg text-sm capitalize transition-colors mb-1"
                                            style={{
                                                background: selectedCategory === cat ? "var(--bg-card-hover)" : "transparent",
                                                color: selectedCategory === cat ? "var(--text-primary)" : "var(--text-secondary)",
                                            }}
                                        >
                                            {cat === "all" ? "All Categories" : cat.replace("-", " ")}
                                        </button>
                                    ))}
                                </div>

                                {/* Price Range */}
                                <div>
                                    <h4 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
                                        Price Range
                                    </h4>
                                    <div className="flex gap-3">
                                        <input
                                            type="number"
                                            placeholder="Min"
                                            value={priceRange[0] || ""}
                                            onChange={(e) =>
                                                setPriceRange([Number(e.target.value) || 0, priceRange[1]])
                                            }
                                            className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                                            style={{
                                                background: "var(--bg-tertiary)",
                                                color: "var(--text-primary)",
                                                border: "1px solid var(--border-color)",
                                            }}
                                        />
                                        <input
                                            type="number"
                                            placeholder="Max"
                                            value={priceRange[1] || ""}
                                            onChange={(e) =>
                                                setPriceRange([priceRange[0], Number(e.target.value) || 1000])
                                            }
                                            className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                                            style={{
                                                background: "var(--bg-tertiary)",
                                                color: "var(--text-primary)",
                                                border: "1px solid var(--border-color)",
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.aside>
                    )}

                    {/* Product Grid */}
                    <div className="flex-1">
                        <div
                            className={
                                viewMode === "grid"
                                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                                    : "flex flex-col gap-4"
                            }
                        >
                            {filtered.map((product, i) => (
                                <motion.div
                                    key={product._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: i * 0.03 }}
                                    layout
                                >
                                    {viewMode === "grid" ? (
                                        <div className="group premium-card overflow-hidden">
                                            <div className="relative aspect-square overflow-hidden">
                                                <Image
                                                    src={product.thumbnail}
                                                    alt={product.name}
                                                    fill
                                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                                />
                                                {product.discount > 0 && (
                                                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white bg-[var(--color-error)]">
                                                        -{product.discount}%
                                                    </span>
                                                )}
                                                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30">
                                                    <motion.button
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() =>
                                                            addItem({
                                                                id: product._id,
                                                                name: product.name,
                                                                price: product.price,
                                                                image: product.thumbnail,
                                                                quantity: 1,
                                                                stock: product.stock,
                                                            })
                                                        }
                                                        className="w-11 h-11 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-lg"
                                                    >
                                                        <ShoppingBag size={18} />
                                                    </motion.button>
                                                    <motion.button
                                                        whileHover={{ scale: 1.1 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => toggleWishlist(product._id)}
                                                        className="w-11 h-11 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-lg"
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
                                                            className="w-11 h-11 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-lg"
                                                        >
                                                            <Eye size={18} />
                                                        </motion.div>
                                                    </Link>
                                                </div>
                                            </div>
                                            <div className="p-5">
                                                <p className="text-xs font-medium uppercase tracking-wider mb-1" style={{ color: "var(--text-tertiary)" }}>
                                                    {product.brand}
                                                </p>
                                                <Link href={`/products/${product.slug}`}>
                                                    <h3 className="font-semibold text-base mb-2 line-clamp-1 hover:underline" style={{ color: "var(--text-primary)" }}>
                                                        {product.name}
                                                    </h3>
                                                </Link>
                                                <div className="flex items-center gap-1.5 mb-3">
                                                    <div className="flex gap-0.5">
                                                        {Array.from({ length: 5 }).map((_, j) => (
                                                            <Star key={j} size={13} fill={j < Math.round(product.rating) ? "#f59e0b" : "none"} stroke={j < Math.round(product.rating) ? "#f59e0b" : "var(--text-tertiary)"} />
                                                        ))}
                                                    </div>
                                                    <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>({product.numReviews})</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{formatPrice(product.price)}</span>
                                                    {product.comparePrice && <span className="text-sm line-through" style={{ color: "var(--text-tertiary)" }}>{formatPrice(product.comparePrice)}</span>}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        /* List View */
                                        <div className="premium-card flex overflow-hidden">
                                            <div className="relative w-48 h-48 shrink-0 overflow-hidden">
                                                <Image src={product.thumbnail} alt={product.name} fill className="object-cover" />
                                            </div>
                                            <div className="flex-1 p-6">
                                                <p className="text-xs uppercase tracking-wider mb-1" style={{ color: "var(--text-tertiary)" }}>{product.brand}</p>
                                                <Link href={`/products/${product.slug}`}>
                                                    <h3 className="font-semibold text-lg mb-2 hover:underline" style={{ color: "var(--text-primary)" }}>{product.name}</h3>
                                                </Link>
                                                <p className="text-sm mb-3 line-clamp-2" style={{ color: "var(--text-secondary)" }}>{product.shortDescription}</p>
                                                <div className="flex items-center gap-4">
                                                    <span className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>{formatPrice(product.price)}</span>
                                                    {product.comparePrice && <span className="text-sm line-through" style={{ color: "var(--text-tertiary)" }}>{formatPrice(product.comparePrice)}</span>}
                                                    <button
                                                        onClick={() => addItem({ id: product._id, name: product.name, price: product.price, image: product.thumbnail, quantity: 1, stock: product.stock })}
                                                        className="btn-primary text-sm px-6 py-2 ml-auto"
                                                    >
                                                        Add to Cart
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        {filtered.length === 0 && (
                            <div className="text-center py-20">
                                <p className="text-xl font-semibold mb-2" style={{ color: "var(--text-primary)" }}>No products found</p>
                                <p style={{ color: "var(--text-secondary)" }}>Try adjusting your filters or search term.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
