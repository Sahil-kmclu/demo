"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";
import { Check, CreditCard, MapPin, User, ChevronRight } from "lucide-react";
import Image from "next/image";

const steps = [
    { id: 1, name: "Information", icon: User },
    { id: 2, name: "Shipping", icon: MapPin },
    { id: 3, name: "Payment", icon: CreditCard },
    { id: 4, name: "Confirmation", icon: Check },
];

export default function CheckoutPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const { items, getSubtotal, clearCart } = useCartStore();
    const [orderPlaced, setOrderPlaced] = useState(false);

    const subtotal = getSubtotal();
    const shipping = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const [form, setForm] = useState({
        email: "",
        firstName: "",
        lastName: "",
        phone: "",
        street: "",
        city: "",
        state: "",
        zip: "",
        country: "United States",
        shippingMethod: "standard",
        cardNumber: "",
        cardExpiry: "",
        cardCvc: "",
        cardName: "",
    });

    const updateForm = (key: string, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const handlePlaceOrder = () => {
        setOrderPlaced(true);
        setCurrentStep(4);
        clearCart();
    };

    const inputStyle = {
        background: "var(--bg-tertiary)",
        color: "var(--text-primary)",
        border: "1px solid var(--border-color)",
    };

    return (
        <div className="min-h-screen pt-24" style={{ background: "var(--bg-primary)" }}>
            <div className="container-custom py-8">
                {/* Step Indicator */}
                <div className="flex items-center justify-center mb-12">
                    {steps.map((step, i) => (
                        <div key={step.id} className="flex items-center">
                            <div className="flex items-center gap-2">
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                                    style={{
                                        background: currentStep >= step.id ? "var(--gradient-accent)" : "var(--bg-glass)",
                                        color: currentStep >= step.id ? "#fff" : "var(--text-tertiary)",
                                        border: currentStep >= step.id ? "none" : "1px solid var(--border-color)",
                                    }}
                                >
                                    {currentStep > step.id ? <Check size={18} /> : step.id}
                                </div>
                                <span
                                    className="hidden sm:block text-sm font-medium"
                                    style={{ color: currentStep >= step.id ? "var(--text-primary)" : "var(--text-tertiary)" }}
                                >
                                    {step.name}
                                </span>
                            </div>
                            {i < steps.length - 1 && (
                                <div className="w-8 md:w-16 h-px mx-2" style={{ background: currentStep > step.id ? "var(--color-primary)" : "var(--border-color)" }} />
                            )}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-2">
                        {/* Step 1: Information */}
                        {currentStep === 1 && (
                            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="premium-card p-6 md:p-8">
                                <h2 className="text-xl font-bold mb-6" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
                                    Contact Information
                                </h2>
                                <div className="space-y-4">
                                    <input
                                        type="email" placeholder="Email address" value={form.email} onChange={(e) => updateForm("email", e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle}
                                    />
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <input type="text" placeholder="First name" value={form.firstName} onChange={(e) => updateForm("firstName", e.target.value)} className="px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                                        <input type="text" placeholder="Last name" value={form.lastName} onChange={(e) => updateForm("lastName", e.target.value)} className="px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                                    </div>
                                    <input type="tel" placeholder="Phone number" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                                </div>
                                <button onClick={() => setCurrentStep(2)} className="btn-primary w-full mt-8 flex items-center justify-center gap-2">
                                    Continue to Shipping <ChevronRight size={18} />
                                </button>
                            </motion.div>
                        )}

                        {/* Step 2: Shipping */}
                        {currentStep === 2 && (
                            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="premium-card p-6 md:p-8">
                                <h2 className="text-xl font-bold mb-6" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
                                    Shipping Address
                                </h2>
                                <div className="space-y-4">
                                    <input type="text" placeholder="Street address" value={form.street} onChange={(e) => updateForm("street", e.target.value)} className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <input type="text" placeholder="City" value={form.city} onChange={(e) => updateForm("city", e.target.value)} className="px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                                        <input type="text" placeholder="State" value={form.state} onChange={(e) => updateForm("state", e.target.value)} className="px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <input type="text" placeholder="ZIP code" value={form.zip} onChange={(e) => updateForm("zip", e.target.value)} className="px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                                        <select value={form.country} onChange={(e) => updateForm("country", e.target.value)} className="px-4 py-3 rounded-xl outline-none text-sm cursor-pointer" style={inputStyle}>
                                            <option>United States</option>
                                            <option>Canada</option>
                                            <option>United Kingdom</option>
                                            <option>India</option>
                                        </select>
                                    </div>

                                    {/* Shipping Methods */}
                                    <div className="mt-6">
                                        <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>Shipping Method</h3>
                                        {[
                                            { id: "standard", name: "Standard Shipping", time: "5-7 business days", price: subtotal > 100 ? "Free" : "$9.99" },
                                            { id: "express", name: "Express Shipping", time: "2-3 business days", price: "$19.99" },
                                            { id: "overnight", name: "Overnight Shipping", time: "Next business day", price: "$39.99" },
                                        ].map((method) => (
                                            <label
                                                key={method.id}
                                                className="flex items-center justify-between p-4 rounded-xl mb-2 cursor-pointer transition-all"
                                                style={{
                                                    border: form.shippingMethod === method.id ? "2px solid var(--color-primary)" : "1px solid var(--border-color)",
                                                    background: form.shippingMethod === method.id ? "var(--bg-card-hover)" : "transparent",
                                                }}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <input
                                                        type="radio" name="shipping" value={method.id}
                                                        checked={form.shippingMethod === method.id}
                                                        onChange={(e) => updateForm("shippingMethod", e.target.value)}
                                                        className="accent-[var(--color-primary)]"
                                                    />
                                                    <div>
                                                        <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{method.name}</p>
                                                        <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>{method.time}</p>
                                                    </div>
                                                </div>
                                                <span className="text-sm font-semibold" style={{ color: method.price === "Free" ? "var(--color-success)" : "var(--text-primary)" }}>
                                                    {method.price}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-4 mt-8">
                                    <button onClick={() => setCurrentStep(1)} className="btn-secondary flex-1">Back</button>
                                    <button onClick={() => setCurrentStep(3)} className="btn-primary flex-1 flex items-center justify-center gap-2">
                                        Continue to Payment <ChevronRight size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 3: Payment */}
                        {currentStep === 3 && (
                            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="premium-card p-6 md:p-8">
                                <h2 className="text-xl font-bold mb-6" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
                                    Payment Details
                                </h2>
                                <div className="space-y-4">
                                    <input type="text" placeholder="Name on card" value={form.cardName} onChange={(e) => updateForm("cardName", e.target.value)} className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                                    <input type="text" placeholder="Card number" value={form.cardNumber} onChange={(e) => updateForm("cardNumber", e.target.value)} className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input type="text" placeholder="MM/YY" value={form.cardExpiry} onChange={(e) => updateForm("cardExpiry", e.target.value)} className="px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                                        <input type="text" placeholder="CVC" value={form.cardCvc} onChange={(e) => updateForm("cardCvc", e.target.value)} className="px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                                    </div>
                                </div>

                                <div className="flex gap-4 mt-8">
                                    <button onClick={() => setCurrentStep(2)} className="btn-secondary flex-1">Back</button>
                                    <button onClick={handlePlaceOrder} className="btn-primary flex-1 flex items-center justify-center gap-2">
                                        Place Order — {formatPrice(total)}
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 4: Confirmation */}
                        {currentStep === 4 && orderPlaced && (
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="premium-card p-8 md:p-12 text-center">
                                <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center" style={{ background: "var(--color-success)" }}>
                                    <Check size={40} className="text-white" />
                                </div>
                                <h2 className="text-3xl font-bold mb-3" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
                                    Order Confirmed!
                                </h2>
                                <p className="text-base mb-2" style={{ color: "var(--text-secondary)" }}>
                                    Thank you for your purchase. Your order has been placed successfully.
                                </p>
                                <p className="text-sm mb-8" style={{ color: "var(--text-tertiary)" }}>
                                    Order #LXM-{Date.now().toString().slice(-8)} • Confirmation sent to {form.email || "your email"}
                                </p>
                                <a href="/products" className="btn-primary inline-block">Continue Shopping</a>
                            </motion.div>
                        )}
                    </div>

                    {/* Order Summary Sidebar */}
                    <div>
                        <div className="premium-card p-6 sticky top-24">
                            <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>Order Summary</h3>
                            <div className="space-y-3 mb-6">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-3">
                                        <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />
                                            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center text-white bg-[var(--text-tertiary)]">
                                                {item.quantity}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium line-clamp-1" style={{ color: "var(--text-primary)" }}>{item.name}</p>
                                            <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>{item.color}{item.size && ` / ${item.size}`}</p>
                                        </div>
                                        <span className="text-sm font-medium shrink-0" style={{ color: "var(--text-primary)" }}>{formatPrice(item.price * item.quantity)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-2 pt-4" style={{ borderTop: "1px solid var(--border-color)" }}>
                                <div className="flex justify-between text-sm">
                                    <span style={{ color: "var(--text-secondary)" }}>Subtotal</span>
                                    <span style={{ color: "var(--text-primary)" }}>{formatPrice(subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span style={{ color: "var(--text-secondary)" }}>Shipping</span>
                                    <span style={{ color: shipping === 0 ? "var(--color-success)" : "var(--text-primary)" }}>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span style={{ color: "var(--text-secondary)" }}>Tax</span>
                                    <span style={{ color: "var(--text-primary)" }}>{formatPrice(tax)}</span>
                                </div>
                            </div>

                            <div className="flex justify-between pt-4 mt-4" style={{ borderTop: "1px solid var(--border-color)" }}>
                                <span className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>Total</span>
                                <span className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{formatPrice(total)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
