"use client";

import { motion } from "framer-motion";
import { Truck, Shield, Award, Headphones } from "lucide-react";

const benefits = [
    {
        icon: Truck,
        title: "Free Shipping",
        description: "Complimentary shipping on all orders over $100. Delivered with care to your doorstep.",
    },
    {
        icon: Shield,
        title: "Secure Payments",
        description: "256-bit SSL encryption ensures your payment information is always safe and secure.",
    },
    {
        icon: Award,
        title: "Premium Quality",
        description: "Every product is carefully inspected and meets our rigorous quality standards.",
    },
    {
        icon: Headphones,
        title: "24/7 Support",
        description: "Our dedicated team is available around the clock to assist you with any questions.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="section-padding" style={{ background: "var(--bg-primary)" }}>
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--color-primary)" }}>
                        Why Us
                    </span>
                    <h2
                        className="text-3xl md:text-5xl font-bold mt-3"
                        style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
                    >
                        Why Choose LuxeMart
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {benefits.map((b, i) => (
                        <motion.div
                            key={b.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="premium-card p-8 text-center group"
                        >
                            <div
                                className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center transition-all duration-500 group-hover:scale-110"
                                style={{
                                    background: "var(--gradient-accent)",
                                    boxShadow: "0 8px 30px rgba(99,102,241,0.3)",
                                }}
                            >
                                <b.icon size={28} className="text-white" />
                            </div>
                            <h3
                                className="text-lg font-bold mb-3"
                                style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}
                            >
                                {b.title}
                            </h3>
                            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                                {b.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
