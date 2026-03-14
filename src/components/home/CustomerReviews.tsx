"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/products";

export default function CustomerReviews() {
    const [current, setCurrent] = useState(0);

    const next = () =>
        setCurrent((p) => (p + 1) % testimonials.length);
    const prev = () =>
        setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

    return (
        <section className="section-padding" style={{ background: "var(--bg-secondary)" }}>
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--color-primary)" }}>
                        Testimonials
                    </span>
                    <h2
                        className="text-3xl md:text-5xl font-bold mt-3"
                        style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
                    >
                        What Our Customers Say
                    </h2>
                </motion.div>

                <div className="max-w-3xl mx-auto relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.4 }}
                            className="premium-card p-8 md:p-12 text-center"
                        >
                            <Quote
                                size={48}
                                className="mx-auto mb-6 opacity-20"
                                style={{ color: "var(--color-primary)" }}
                            />
                            <p
                                className="text-lg md:text-xl leading-relaxed mb-8"
                                style={{ color: "var(--text-primary)" }}
                            >
                                &ldquo;{testimonials[current].text}&rdquo;
                            </p>

                            <div className="flex items-center justify-center gap-1 mb-4">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        size={18}
                                        fill={i < testimonials[current].rating ? "#f59e0b" : "none"}
                                        stroke={i < testimonials[current].rating ? "#f59e0b" : "var(--text-tertiary)"}
                                    />
                                ))}
                            </div>

                            <div className="flex items-center justify-center gap-4">
                                <div className="relative w-14 h-14 rounded-full overflow-hidden">
                                    <Image
                                        src={testimonials[current].avatar}
                                        alt={testimonials[current].name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold" style={{ color: "var(--text-primary)" }}>
                                        {testimonials[current].name}
                                    </p>
                                    <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                                        {testimonials[current].role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Nav Buttons */}
                    <button
                        onClick={prev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-14 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                        style={{
                            background: "var(--bg-glass-strong)",
                            border: "1px solid var(--border-color)",
                            color: "var(--text-primary)",
                        }}
                        aria-label="Previous review"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button
                        onClick={next}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-14 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                        style={{
                            background: "var(--bg-glass-strong)",
                            border: "1px solid var(--border-color)",
                            color: "var(--text-primary)",
                        }}
                        aria-label="Next review"
                    >
                        <ChevronRight size={20} />
                    </button>

                    {/* Dots */}
                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrent(i)}
                                className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                                style={{
                                    background: i === current ? "var(--color-primary)" : "var(--border-color-strong)",
                                    transform: i === current ? "scale(1.3)" : "scale(1)",
                                }}
                                aria-label={`Go to review ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
