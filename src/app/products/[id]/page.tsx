"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Star,
    Heart,
    ShoppingBag,
    Minus,
    Plus,
    Truck,
    RotateCcw,
    Shield,
    ChevronRight,
} from "lucide-react";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";

export default function ProductDetailPage() {
    const params = useParams();
    const product = products.find((p) => p.slug === params.id);

    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState(0);
    const [selectedSize, setSelectedSize] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState<"description" | "specs" | "reviews">("description");

    const addItem = useCartStore((s) => s.addItem);
    const toggleWishlist = useCartStore((s) => s.toggleWishlist);
    const wishlist = useCartStore((s) => s.wishlist);

    if (!product) {
        return (
            <div className="min-h-screen pt-32 text-center" style={{ background: "var(--bg-primary)" }}>
                <h1 className="text-3xl font-bold" style={{ color: "var(--text-primary)" }}>Product Not Found</h1>
                <Link href="/products" className="btn-primary inline-block mt-6">Back to Shop</Link>
            </div>
        );
    }

    const isWished = wishlist.includes(product._id);

    const handleAddToCart = () => {
        addItem({
            id: product._id,
            name: product.name,
            price: product.price,
            image: product.thumbnail,
            quantity,
            color: product.colors[selectedColor]?.name,
            size: product.sizes[selectedSize],
            stock: product.stock,
        });
    };

    const relatedProducts = products
        .filter((p) => p.category === product.category && p._id !== product._id)
        .slice(0, 4);

    return (
        <div className="min-h-screen pt-24" style={{ background: "var(--bg-primary)" }}>
            <div className="container-custom py-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm mb-8" style={{ color: "var(--text-tertiary)" }}>
                    <Link href="/" className="hover:underline" style={{ color: "var(--text-secondary)" }}>Home</Link>
                    <ChevronRight size={14} />
                    <Link href="/products" className="hover:underline" style={{ color: "var(--text-secondary)" }}>Products</Link>
                    <ChevronRight size={14} />
                    <span style={{ color: "var(--text-primary)" }}>{product.name}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Gallery */}
                    <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                        <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 group cursor-zoom-in" style={{ background: "var(--bg-tertiary)" }}>
                            <Image
                                src={product.images[selectedImage]}
                                alt={product.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-150"
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            {product.discount > 0 && (
                                <span className="absolute top-4 left-4 px-4 py-1.5 rounded-full text-sm font-bold text-white bg-[var(--color-error)]">
                                    -{product.discount}% OFF
                                </span>
                            )}
                        </div>
                        <div className="flex gap-3 overflow-x-auto pb-2">
                            {product.images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedImage(i)}
                                    className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 transition-all"
                                    style={{
                                        border: selectedImage === i ? "2px solid var(--color-primary)" : "2px solid var(--border-color)",
                                        opacity: selectedImage === i ? 1 : 0.6,
                                    }}
                                >
                                    <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Product Info */}
                    <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                        <p className="text-sm font-medium uppercase tracking-wider mb-2" style={{ color: "var(--text-tertiary)" }}>{product.brand}</p>
                        <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>{product.name}</h1>

                        {/* Rating */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="flex gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} size={18} fill={i < Math.round(product.rating) ? "#f59e0b" : "none"} stroke={i < Math.round(product.rating) ? "#f59e0b" : "var(--text-tertiary)"} />
                                ))}
                            </div>
                            <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>{product.rating}</span>
                            <span className="text-sm" style={{ color: "var(--text-tertiary)" }}>({product.numReviews} reviews)</span>
                            <span className="text-sm" style={{ color: "var(--color-success)" }}>• {product.sold} sold</span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-3xl font-bold" style={{ color: "var(--text-primary)" }}>{formatPrice(product.price)}</span>
                            {product.comparePrice && (
                                <span className="text-xl line-through" style={{ color: "var(--text-tertiary)" }}>{formatPrice(product.comparePrice)}</span>
                            )}
                            {product.discount > 0 && (
                                <span className="px-3 py-1 rounded-full text-sm font-semibold text-white bg-[var(--color-success)]">
                                    Save {formatPrice((product.comparePrice || product.price) - product.price)}
                                </span>
                            )}
                        </div>

                        <p className="text-base mb-8 leading-relaxed" style={{ color: "var(--text-secondary)" }}>{product.shortDescription}</p>

                        {/* Colors */}
                        {product.colors.length > 0 && (
                            <div className="mb-6">
                                <p className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
                                    Color: <span style={{ color: "var(--text-secondary)" }}>{product.colors[selectedColor]?.name}</span>
                                </p>
                                <div className="flex gap-3">
                                    {product.colors.map((c, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setSelectedColor(i)}
                                            className="w-10 h-10 rounded-full transition-all"
                                            style={{
                                                background: c.hex,
                                                border: selectedColor === i ? "3px solid var(--color-primary)" : "3px solid var(--border-color)",
                                                boxShadow: selectedColor === i ? "0 0 0 2px var(--bg-primary)" : "none",
                                            }}
                                            aria-label={c.name}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Sizes */}
                        {product.sizes.length > 0 && (
                            <div className="mb-6">
                                <p className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>Size</p>
                                <div className="flex flex-wrap gap-3">
                                    {product.sizes.map((s, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setSelectedSize(i)}
                                            className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
                                            style={{
                                                background: selectedSize === i ? "var(--gradient-accent)" : "var(--bg-glass)",
                                                color: selectedSize === i ? "#fff" : "var(--text-secondary)",
                                                border: `1px solid ${selectedSize === i ? "transparent" : "var(--border-color)"}`,
                                            }}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantity & Add to Cart */}
                        <div className="flex items-center gap-4 mb-6">
                            <div
                                className="flex items-center rounded-xl overflow-hidden"
                                style={{ border: "1px solid var(--border-color)" }}
                            >
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="px-4 py-3 transition-colors"
                                    style={{ color: "var(--text-secondary)" }}
                                >
                                    <Minus size={16} />
                                </button>
                                <span className="px-4 py-3 min-w-[50px] text-center font-medium" style={{ color: "var(--text-primary)" }}>
                                    {quantity}
                                </span>
                                <button
                                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                    className="px-4 py-3 transition-colors"
                                    style={{ color: "var(--text-secondary)" }}
                                >
                                    <Plus size={16} />
                                </button>
                            </div>

                            <button onClick={handleAddToCart} className="btn-primary flex items-center gap-2 flex-1">
                                <ShoppingBag size={18} />
                                Add to Cart
                            </button>

                            <button
                                onClick={() => toggleWishlist(product._id)}
                                className="p-3.5 rounded-xl transition-all"
                                style={{
                                    border: "1px solid var(--border-color)",
                                    color: isWished ? "#ef4444" : "var(--text-secondary)",
                                }}
                            >
                                <Heart size={20} fill={isWished ? "#ef4444" : "none"} />
                            </button>
                        </div>

                        {/* Buy Now */}
                        <Link href="/checkout" onClick={handleAddToCart} className="btn-secondary w-full text-center block mb-8">
                            Buy Now
                        </Link>

                        {/* Benefits */}
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { icon: Truck, text: "Free Shipping" },
                                { icon: RotateCcw, text: "30-Day Returns" },
                                { icon: Shield, text: "2-Year Warranty" },
                            ].map((b) => (
                                <div
                                    key={b.text}
                                    className="flex flex-col items-center gap-2 py-4 rounded-xl"
                                    style={{ background: "var(--bg-glass)", border: "1px solid var(--border-color)" }}
                                >
                                    <b.icon size={20} style={{ color: "var(--color-primary)" }} />
                                    <span className="text-xs font-medium text-center" style={{ color: "var(--text-secondary)" }}>{b.text}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Tabs */}
                <div className="mt-16">
                    <div className="flex gap-1 mb-8" style={{ borderBottom: "1px solid var(--border-color)" }}>
                        {(["description", "specs", "reviews"] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className="px-6 py-4 text-sm font-semibold capitalize transition-all relative"
                                style={{ color: activeTab === tab ? "var(--text-primary)" : "var(--text-tertiary)" }}
                            >
                                {tab === "specs" ? "Specifications" : tab}
                                {activeTab === tab && (
                                    <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5" style={{ background: "var(--color-primary)" }} />
                                )}
                            </button>
                        ))}
                    </div>

                    {activeTab === "description" && (
                        <div className="max-w-3xl">
                            <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{product.description}</p>
                        </div>
                    )}

                    {activeTab === "specs" && (
                        <div className="max-w-2xl">
                            {product.specifications.map((spec, i) => (
                                <div
                                    key={i}
                                    className="flex py-4"
                                    style={{ borderBottom: "1px solid var(--border-color)" }}
                                >
                                    <span className="w-48 text-sm font-medium shrink-0" style={{ color: "var(--text-primary)" }}>{spec.key}</span>
                                    <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{spec.value}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === "reviews" && (
                        <div className="max-w-3xl">
                            {product.reviews.length === 0 ? (
                                <p style={{ color: "var(--text-secondary)" }}>No reviews yet. Be the first to review this product!</p>
                            ) : (
                                product.reviews.map((r, i) => (
                                    <div key={i} className="py-6" style={{ borderBottom: "1px solid var(--border-color)" }}>
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: "var(--gradient-accent)" }}>
                                                {r.userName[0]}
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{r.userName}</p>
                                                <div className="flex gap-0.5">
                                                    {Array.from({ length: 5 }).map((_, j) => (
                                                        <Star key={j} size={12} fill={j < r.rating ? "#f59e0b" : "none"} stroke={j < r.rating ? "#f59e0b" : "var(--text-tertiary)"} />
                                                    ))}
                                                </div>
                                            </div>
                                            <span className="text-xs ml-auto" style={{ color: "var(--text-tertiary)" }}>{r.createdAt}</span>
                                        </div>
                                        <h4 className="font-semibold text-sm mb-1" style={{ color: "var(--text-primary)" }}>{r.title}</h4>
                                        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{r.comment}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-20">
                        <h2 className="text-2xl font-bold mb-8" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                            You May Also Like
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((rp) => (
                                <Link key={rp._id} href={`/products/${rp.slug}`} className="premium-card overflow-hidden group">
                                    <div className="relative aspect-square overflow-hidden">
                                        <Image src={rp.thumbnail} alt={rp.name} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="25vw" />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-semibold text-sm mb-1 line-clamp-1" style={{ color: "var(--text-primary)" }}>{rp.name}</h3>
                                        <span className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{formatPrice(rp.price)}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
