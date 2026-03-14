"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section
            className="relative min-h-screen flex items-center overflow-hidden"
            style={{ background: "var(--gradient-hero)" }}
        >
            {/* Animated Background Orbs */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Large Primary Orb */}
                <motion.div
                    animate={{
                        x: [0, 30, -20, 0],
                        y: [0, -20, 10, 0],
                        scale: [1, 1.1, 0.95, 1],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[10%] right-[10%] w-[500px] h-[500px] rounded-full opacity-30 blur-3xl"
                    style={{ background: "radial-gradient(circle, #6366f1 0%, transparent 70%)" }}
                />

                {/* Secondary Orb */}
                <motion.div
                    animate={{
                        x: [0, -40, 20, 0],
                        y: [0, 30, -15, 0],
                        scale: [1, 0.9, 1.1, 1],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-[20%] right-[20%] w-[400px] h-[400px] rounded-full opacity-20 blur-3xl"
                    style={{ background: "radial-gradient(circle, #a78bfa 0%, transparent 70%)" }}
                />

                {/* Accent Orb */}
                <motion.div
                    animate={{
                        x: [0, 20, -30, 0],
                        y: [0, -40, 20, 0],
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[40%] left-[60%] w-[300px] h-[300px] rounded-full opacity-15 blur-3xl"
                    style={{ background: "radial-gradient(circle, #818cf8 0%, transparent 70%)" }}
                />

                {/* Floating 3D-style geometric shapes */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[15%] right-[25%]"
                >
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="w-64 h-64 border rounded-3xl opacity-10"
                        style={{
                            borderColor: "var(--color-primary)",
                            transform: "perspective(800px) rotateX(45deg) rotateZ(45deg)",
                        }}
                    />
                </motion.div>

                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[25%] right-[15%]"
                >
                    <motion.div
                        animate={{ y: [0, 15, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="w-48 h-48 border rounded-full opacity-10"
                        style={{ borderColor: "var(--color-accent)" }}
                    />
                </motion.div>

                <motion.div
                    animate={{ rotate: 180 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[50%] right-[30%]"
                >
                    <motion.div
                        animate={{ y: [0, -10, 0], scale: [1, 1.05, 1] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="w-32 h-32 opacity-15 rounded-2xl"
                        style={{
                            background: "var(--gradient-accent)",
                            transform: "perspective(600px) rotateY(30deg)",
                        }}
                    />
                </motion.div>

                {/* Subtle grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(var(--text-primary) 1px, transparent 1px), linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)`,
                        backgroundSize: "80px 80px",
                    }}
                />
            </div>

            {/* Gradient Overlay */}
            <div
                className="absolute inset-0"
                style={{
                    background: "radial-gradient(ellipse at 30% 50%, transparent 0%, var(--bg-primary) 70%)",
                }}
            />

            {/* Content */}
            <div className="container-custom relative z-10 py-32">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span
                            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6"
                            style={{
                                background: "var(--bg-glass)",
                                border: "1px solid var(--border-color)",
                                color: "var(--text-secondary)",
                            }}
                        >
                            ✦ New Collection 2026
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6"
                        style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
                    >
                        Premium Products
                        <br />
                        for{" "}
                        <span className="gradient-text">Modern</span>
                        <br />
                        Living
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="text-lg md:text-xl max-w-xl mb-10"
                        style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
                    >
                        Discover our curated collection of the world&apos;s finest products.
                        Designed for those who appreciate exceptional quality and timeless elegance.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link href="/products" className="btn-primary text-center text-lg px-10 py-4">
                            Shop Now
                        </Link>
                        <Link href="/products" className="btn-secondary text-center text-lg px-10 py-4">
                            Explore Collection
                        </Link>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        className="flex gap-12 mt-16"
                    >
                        {[
                            { value: "10K+", label: "Products" },
                            { value: "50K+", label: "Customers" },
                            { value: "99%", label: "Satisfaction" },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <div
                                    className="text-2xl md:text-3xl font-bold"
                                    style={{ color: "var(--text-primary)" }}
                                >
                                    {stat.value}
                                </div>
                                <div
                                    className="text-sm mt-1"
                                    style={{ color: "var(--text-tertiary)" }}
                                >
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-6 h-10 rounded-full flex items-start justify-center pt-2"
                    style={{ border: "2px solid var(--border-color-strong)" }}
                >
                    <motion.div
                        animate={{ opacity: [1, 0], y: [0, 12] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "var(--text-secondary)" }}
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}
