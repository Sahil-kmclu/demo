"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/products";
import { ArrowRight } from "lucide-react";

export default function FeaturedCategories() {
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
                    <span
                        className="text-sm font-semibold uppercase tracking-widest"
                        style={{ color: "var(--color-primary)" }}
                    >
                        Browse
                    </span>
                    <h2
                        className="text-3xl md:text-5xl font-bold mt-3"
                        style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
                    >
                        Featured Categories
                    </h2>
                    <p className="text-base mt-4 max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
                        Explore our carefully curated collection of premium products across every category.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((cat, i) => (
                        <motion.div
                            key={cat.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className={i === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""}
                        >
                            <Link href={`/products?category=${cat.slug}`}>
                                <div
                                    className="group relative overflow-hidden rounded-2xl cursor-pointer"
                                    style={{
                                        height: i === 0 ? "100%" : "280px",
                                        minHeight: i === 0 ? "400px" : "280px",
                                    }}
                                >
                                    <Image
                                        src={cat.image}
                                        alt={cat.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    />
                                    {/* Overlay */}
                                    <div
                                        className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-90"
                                        style={{
                                            background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
                                            opacity: 0.7,
                                        }}
                                    />
                                    {/* Content */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                                        <h3 className="text-xl md:text-2xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-display)" }}>
                                            {cat.name}
                                        </h3>
                                        <p className="text-white/70 text-sm mb-4">{cat.description}</p>
                                        <div className="flex items-center gap-2 text-white/80 text-sm font-medium group-hover:text-white transition-colors">
                                            <span>Explore</span>
                                            <ArrowRight
                                                size={16}
                                                className="transition-transform group-hover:translate-x-2"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
