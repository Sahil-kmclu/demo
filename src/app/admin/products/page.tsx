"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Plus, Search, Eye, Edit, Trash2 } from "lucide-react";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";

export default function AdminProductsPage() {
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                    Products
                </h1>
                <button className="btn-primary flex items-center gap-2 text-sm">
                    <Plus size={16} /> Add Product
                </button>
            </div>

            {/* Search */}
            <div className="flex gap-4 mb-6">
                <div
                    className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl"
                    style={{ background: "var(--bg-tertiary)", border: "1px solid var(--border-color)" }}
                >
                    <Search size={16} style={{ color: "var(--text-tertiary)" }} />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search products..."
                        className="flex-1 bg-transparent outline-none text-sm"
                        style={{ color: "var(--text-primary)" }}
                    />
                </div>
            </div>

            {/* Products Table */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="premium-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                                {["Product", "Category", "Price", "Stock", "Sold", "Rating", "Actions"].map((h) => (
                                    <th key={h} className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-tertiary)" }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {products
                                .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
                                .map((product) => (
                                    <tr key={product._id} style={{ borderBottom: "1px solid var(--border-color)" }} className="hover:bg-[var(--bg-card-hover)] transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                                                    <Image src={product.thumbnail} alt={product.name} fill className="object-cover" sizes="48px" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium line-clamp-1" style={{ color: "var(--text-primary)" }}>{product.name}</p>
                                                    <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>SKU: {product.sku}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm capitalize" style={{ color: "var(--text-secondary)" }}>{product.category.replace("-", " ")}</td>
                                        <td className="px-6 py-4 text-sm font-medium" style={{ color: "var(--text-primary)" }}>{formatPrice(product.price)}</td>
                                        <td className="px-6 py-4 text-sm" style={{ color: product.stock < 50 ? "var(--color-warning)" : "var(--text-secondary)" }}>{product.stock}</td>
                                        <td className="px-6 py-4 text-sm" style={{ color: "var(--text-secondary)" }}>{product.sold}</td>
                                        <td className="px-6 py-4 text-sm" style={{ color: "var(--text-secondary)" }}>⭐ {product.rating}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <button className="p-2 rounded-lg transition-colors hover:bg-[var(--bg-glass)]" style={{ color: "var(--text-secondary)" }}><Eye size={16} /></button>
                                                <button className="p-2 rounded-lg transition-colors hover:bg-[var(--bg-glass)]" style={{ color: "var(--text-secondary)" }}><Edit size={16} /></button>
                                                <button className="p-2 rounded-lg transition-colors hover:bg-[var(--bg-glass)]" style={{ color: "var(--color-error)" }}><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </>
    );
}
