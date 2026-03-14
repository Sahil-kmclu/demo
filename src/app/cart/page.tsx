"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, Tag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import { useState } from "react";

export default function CartPage() {
    const { items, removeItem, updateQuantity, getSubtotal, clearCart } = useCartStore();
    const [coupon, setCoupon] = useState("");
    const [discount, setDiscount] = useState(0);
    const [couponApplied, setCouponApplied] = useState(false);

    const subtotal = getSubtotal();
    const shipping = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax - discount;

    const handleApplyCoupon = () => {
        if (coupon.toLowerCase() === "luxe20") {
            setDiscount(subtotal * 0.2);
            setCouponApplied(true);
        } else if (coupon.toLowerCase() === "save10") {
            setDiscount(10);
            setCouponApplied(true);
        }
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen pt-32 flex flex-col items-center justify-center" style={{ background: "var(--bg-primary)" }}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                    <ShoppingBag size={64} className="mx-auto mb-6" style={{ color: "var(--text-tertiary)" }} />
                    <h1 className="text-3xl font-bold mb-3" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                        Your Cart is Empty
                    </h1>
                    <p className="mb-8" style={{ color: "var(--text-secondary)" }}>
                        Looks like you haven&apos;t added any products yet.
                    </p>
                    <Link href="/products" className="btn-primary inline-flex items-center gap-2">
                        Start Shopping <ArrowRight size={18} />
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24" style={{ background: "var(--bg-primary)" }}>
            <div className="container-custom py-8">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl md:text-4xl font-bold mb-8"
                    style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
                >
                    Shopping Cart
                    <span className="text-lg font-normal ml-3" style={{ color: "var(--text-tertiary)" }}>
                        ({items.length} {items.length === 1 ? "item" : "items"})
                    </span>
                </motion.h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map((item, i) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                exit={{ opacity: 0, x: -100 }}
                                className="premium-card flex gap-4 p-4 md:p-6"
                            >
                                <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden shrink-0">
                                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="128px" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-semibold text-base md:text-lg line-clamp-1" style={{ color: "var(--text-primary)" }}>
                                                {item.name}
                                            </h3>
                                            {(item.color || item.size) && (
                                                <p className="text-sm mt-1" style={{ color: "var(--text-tertiary)" }}>
                                                    {item.color && `Color: ${item.color}`}
                                                    {item.color && item.size && " • "}
                                                    {item.size && `Size: ${item.size}`}
                                                </p>
                                            )}
                                        </div>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="p-2 rounded-lg transition-colors"
                                            style={{ color: "var(--text-tertiary)" }}
                                            aria-label="Remove item"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between mt-4">
                                        <div className="flex items-center rounded-xl" style={{ border: "1px solid var(--border-color)" }}>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="px-3 py-2"
                                                style={{ color: "var(--text-secondary)" }}
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="px-3 py-2 min-w-[40px] text-center text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="px-3 py-2"
                                                style={{ color: "var(--text-secondary)" }}
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <span className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                                            {formatPrice(item.price * item.quantity)}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        <button
                            onClick={clearCart}
                            className="text-sm font-medium transition-colors"
                            style={{ color: "var(--color-error)" }}
                        >
                            Clear Cart
                        </button>
                    </div>

                    {/* Order Summary */}
                    <div>
                        <div className="premium-card p-6 sticky top-24">
                            <h2 className="text-lg font-bold mb-6" style={{ color: "var(--text-primary)" }}>Order Summary</h2>

                            {/* Coupon */}
                            <div className="flex gap-2 mb-6">
                                <div
                                    className="flex items-center flex-1 gap-2 px-4 py-2.5 rounded-xl"
                                    style={{ background: "var(--bg-tertiary)", border: "1px solid var(--border-color)" }}
                                >
                                    <Tag size={16} style={{ color: "var(--text-tertiary)" }} />
                                    <input
                                        type="text"
                                        value={coupon}
                                        onChange={(e) => setCoupon(e.target.value)}
                                        placeholder="Coupon code"
                                        className="flex-1 bg-transparent outline-none text-sm"
                                        style={{ color: "var(--text-primary)" }}
                                    />
                                </div>
                                <button
                                    onClick={handleApplyCoupon}
                                    className="px-4 py-2.5 rounded-xl text-sm font-medium"
                                    style={{
                                        background: "var(--bg-glass)",
                                        color: "var(--text-primary)",
                                        border: "1px solid var(--border-color)",
                                    }}
                                >
                                    Apply
                                </button>
                            </div>
                            {couponApplied && (
                                <p className="text-sm mb-4" style={{ color: "var(--color-success)" }}>
                                    ✓ Coupon applied! You save {formatPrice(discount)}
                                </p>
                            )}

                            <div className="space-y-3 pb-6 mb-6" style={{ borderBottom: "1px solid var(--border-color)" }}>
                                <div className="flex justify-between text-sm">
                                    <span style={{ color: "var(--text-secondary)" }}>Subtotal</span>
                                    <span style={{ color: "var(--text-primary)" }}>{formatPrice(subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span style={{ color: "var(--text-secondary)" }}>Shipping</span>
                                    <span style={{ color: shipping === 0 ? "var(--color-success)" : "var(--text-primary)" }}>
                                        {shipping === 0 ? "Free" : formatPrice(shipping)}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span style={{ color: "var(--text-secondary)" }}>Tax</span>
                                    <span style={{ color: "var(--text-primary)" }}>{formatPrice(tax)}</span>
                                </div>
                                {discount > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span style={{ color: "var(--color-success)" }}>Discount</span>
                                        <span style={{ color: "var(--color-success)" }}>-{formatPrice(discount)}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-between mb-6">
                                <span className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>Total</span>
                                <span className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{formatPrice(total)}</span>
                            </div>

                            <Link href="/checkout" className="btn-primary w-full text-center block mb-3">
                                Proceed to Checkout
                            </Link>
                            <Link href="/products" className="btn-secondary w-full text-center block text-sm">
                                Continue Shopping
                            </Link>

                            {subtotal < 100 && (
                                <p className="text-xs text-center mt-4" style={{ color: "var(--text-tertiary)" }}>
                                    Add {formatPrice(100 - subtotal)} more for free shipping!
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
