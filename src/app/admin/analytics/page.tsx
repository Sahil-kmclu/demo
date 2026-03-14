"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { TrendingUp } from "lucide-react";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";

export default function AdminAnalyticsPage() {
    return (
        <>
            <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                Analytics
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Top Selling Products */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="premium-card p-6">
                    <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>Top Selling Products</h3>
                    {[...products].sort((a, b) => b.sold - a.sold).slice(0, 5).map((p, i) => (
                        <div key={p._id} className="flex items-center gap-3 py-3" style={{ borderBottom: i < 4 ? "1px solid var(--border-color)" : "none" }}>
                            <span className="text-sm font-bold w-6" style={{ color: "var(--text-tertiary)" }}>#{i + 1}</span>
                            <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
                                <Image src={p.thumbnail} alt={p.name} fill className="object-cover" sizes="40px" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium line-clamp-1" style={{ color: "var(--text-primary)" }}>{p.name}</p>
                                <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>{p.sold} sold</p>
                            </div>
                            <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{formatPrice(p.price)}</span>
                        </div>
                    ))}
                </motion.div>

                {/* Revenue by Category */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="premium-card p-6">
                    <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>Revenue by Category</h3>
                    {[
                        { name: "Electronics", percentage: 38, revenue: "$47,334" },
                        { name: "Fashion", percentage: 25, revenue: "$31,141" },
                        { name: "Gadgets", percentage: 18, revenue: "$22,421" },
                        { name: "Accessories", percentage: 12, revenue: "$14,948" },
                        { name: "Home Essentials", percentage: 7, revenue: "$8,719" },
                    ].map((cat) => (
                        <div key={cat.name} className="mb-4">
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{cat.name}</span>
                                <span className="text-sm" style={{ color: "var(--text-tertiary)" }}>{cat.revenue} ({cat.percentage}%)</span>
                            </div>
                            <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--bg-tertiary)" }}>
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${cat.percentage}%` }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    className="h-full rounded-full"
                                    style={{ background: "var(--gradient-accent)" }}
                                />
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Sales Trend Chart */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="premium-card p-6">
                    <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>Monthly Sales Trend</h3>
                    <div className="h-56 flex items-end justify-between gap-2">
                        {[
                            { month: "Jan", value: 40 },
                            { month: "Feb", value: 65 },
                            { month: "Mar", value: 45 },
                            { month: "Apr", value: 80 },
                            { month: "May", value: 55 },
                            { month: "Jun", value: 90 },
                            { month: "Jul", value: 70 },
                            { month: "Aug", value: 85 },
                            { month: "Sep", value: 60 },
                            { month: "Oct", value: 95 },
                            { month: "Nov", value: 75 },
                            { month: "Dec", value: 88 },
                        ].map((d, i) => (
                            <div key={d.month} className="flex flex-col items-center flex-1 gap-1">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${d.value}%` }}
                                    transition={{ delay: i * 0.05, duration: 0.5 }}
                                    className="w-full rounded-t-lg"
                                    style={{ background: i >= 9 ? "var(--gradient-accent)" : "var(--bg-card-hover)", minWidth: "12px" }}
                                />
                                <span className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>{d.month}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* KPIs */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="premium-card p-6">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                        <TrendingUp size={20} style={{ color: "var(--color-success)" }} />
                        Key Performance Indicators
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: "Avg. Order Value", value: "$245.50", change: "+5.2%" },
                            { label: "Conversion Rate", value: "3.8%", change: "+0.4%" },
                            { label: "Cart Abandonment", value: "24.3%", change: "-2.1%" },
                            { label: "Return Rate", value: "2.1%", change: "-0.3%" },
                        ].map((kpi) => (
                            <div key={kpi.label} className="p-4 rounded-xl" style={{ background: "var(--bg-glass)", border: "1px solid var(--border-color)" }}>
                                <p className="text-xs mb-1" style={{ color: "var(--text-tertiary)" }}>{kpi.label}</p>
                                <p className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>{kpi.value}</p>
                                <p className="text-xs mt-1" style={{ color: "var(--color-success)" }}>{kpi.change}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Traffic Sources */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="premium-card p-6 md:col-span-2">
                    <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>Traffic Sources</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { source: "Direct", visits: "12,847", percent: 35, color: "#6366f1" },
                            { source: "Organic Search", visits: "9,234", percent: 25, color: "#a78bfa" },
                            { source: "Social Media", visits: "8,456", percent: 23, color: "#10b981" },
                            { source: "Referral", visits: "6,123", percent: 17, color: "#f59e0b" },
                        ].map((item) => (
                            <div key={item.source} className="p-4 rounded-xl text-center" style={{ background: "var(--bg-glass)", border: "1px solid var(--border-color)" }}>
                                <div className="w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center relative">
                                    <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                                        <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--bg-tertiary)" strokeWidth="3" />
                                        <motion.circle
                                            cx="18" cy="18" r="15.5" fill="none"
                                            stroke={item.color} strokeWidth="3"
                                            strokeDasharray={`${item.percent} ${100 - item.percent}`}
                                            initial={{ strokeDashoffset: 100 }}
                                            animate={{ strokeDashoffset: 0 }}
                                            transition={{ duration: 1 }}
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    <span className="absolute text-xs font-bold" style={{ color: "var(--text-primary)" }}>{item.percent}%</span>
                                </div>
                                <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{item.source}</p>
                                <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>{item.visits} visits</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </>
    );
}
