"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
    ShoppingCart,
    Package,
    Users,
    DollarSign,
    ArrowUpRight,
    ArrowDownRight,
    Eye,
    Check,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";

const stats = [
    { title: "Total Revenue", value: "$124,563.00", change: "+12.5%", up: true, icon: DollarSign },
    { title: "Total Orders", value: "1,245", change: "+8.2%", up: true, icon: ShoppingCart },
    { title: "Total Products", value: "156", change: "+3.1%", up: true, icon: Package },
    { title: "Total Customers", value: "8,432", change: "-2.4%", up: false, icon: Users },
];

const recentOrders = [
    { id: "LXM-28374651", customer: "John Smith", email: "john@email.com", amount: 449.98, status: "Delivered", date: "Mar 5, 2026" },
    { id: "LXM-19284756", customer: "Sarah Johnson", email: "sarah@email.com", amount: 599.99, status: "Shipped", date: "Mar 4, 2026" },
    { id: "LXM-47382916", customer: "Mike Davis", email: "mike@email.com", amount: 189.99, status: "Processing", date: "Mar 3, 2026" },
    { id: "LXM-56291847", customer: "Emily Brown", email: "emily@email.com", amount: 899.98, status: "Pending", date: "Mar 2, 2026" },
    { id: "LXM-73849261", customer: "Chris Wilson", email: "chris@email.com", amount: 339.99, status: "Delivered", date: "Mar 1, 2026" },
];

const statusColor = (s: string) => {
    switch (s) {
        case "Delivered": return { bg: "rgba(16,185,129,0.1)", color: "var(--color-success)" };
        case "Shipped": return { bg: "rgba(99,102,241,0.1)", color: "var(--color-primary)" };
        case "Processing": return { bg: "rgba(245,158,11,0.1)", color: "var(--color-warning)" };
        default: return { bg: "rgba(255,255,255,0.05)", color: "var(--text-secondary)" };
    }
};

export default function AdminDashboardPage() {
    return (
        <>
            <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                Dashboard Overview
            </h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="premium-card p-6"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "var(--bg-glass)", border: "1px solid var(--border-color)" }}>
                                <stat.icon size={22} style={{ color: "var(--color-primary)" }} />
                            </div>
                            <span className="flex items-center gap-1 text-sm font-medium" style={{ color: stat.up ? "var(--color-success)" : "var(--color-error)" }}>
                                {stat.up ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                {stat.change}
                            </span>
                        </div>
                        <p className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>{stat.value}</p>
                        <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>{stat.title}</p>
                    </motion.div>
                ))}
            </div>

            {/* Sales Chart */}
            <div className="premium-card p-6 mb-8">
                <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>Sales Overview</h3>
                <div className="h-64 flex items-end justify-between gap-2 px-4">
                    {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                        <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ delay: i * 0.05, duration: 0.5 }}
                            className="flex-1 rounded-t-lg"
                            style={{ background: i === 9 ? "var(--gradient-accent)" : "var(--bg-card-hover)", minWidth: "20px" }}
                        />
                    ))}
                </div>
                <div className="flex justify-between mt-2 px-4">
                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
                        <span key={m} className="text-xs" style={{ color: "var(--text-tertiary)" }}>{m}</span>
                    ))}
                </div>
            </div>

            {/* Recent Orders */}
            <div className="premium-card overflow-hidden">
                <div className="p-6 flex items-center justify-between">
                    <h3 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>Recent Orders</h3>
                    <a href="/admin/orders" className="text-sm font-medium" style={{ color: "var(--color-primary)" }}>View All</a>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                                {["Order ID", "Customer", "Amount", "Status", "Date"].map((h) => (
                                    <th key={h} className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-tertiary)" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((order) => {
                                const sc = statusColor(order.status);
                                return (
                                    <tr key={order.id} style={{ borderBottom: "1px solid var(--border-color)" }}>
                                        <td className="px-6 py-4 text-sm font-medium" style={{ color: "var(--text-primary)" }}>{order.id}</td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{order.customer}</p>
                                            <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>{order.email}</p>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{formatPrice(order.amount)}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: sc.bg, color: sc.color }}>{order.status}</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm" style={{ color: "var(--text-tertiary)" }}>{order.date}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
