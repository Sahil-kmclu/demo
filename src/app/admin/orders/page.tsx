"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Search, ChevronDown } from "lucide-react";
import { formatPrice } from "@/lib/utils";

const allOrders = [
    { id: "LXM-28374651", customer: "John Smith", email: "john@email.com", amount: 449.98, status: "Delivered", date: "Mar 5, 2026", items: 2 },
    { id: "LXM-19284756", customer: "Sarah Johnson", email: "sarah@email.com", amount: 599.99, status: "Shipped", date: "Mar 4, 2026", items: 1 },
    { id: "LXM-47382916", customer: "Mike Davis", email: "mike@email.com", amount: 189.99, status: "Processing", date: "Mar 3, 2026", items: 3 },
    { id: "LXM-56291847", customer: "Emily Brown", email: "emily@email.com", amount: 899.98, status: "Pending", date: "Mar 2, 2026", items: 2 },
    { id: "LXM-73849261", customer: "Chris Wilson", email: "chris@email.com", amount: 339.99, status: "Delivered", date: "Mar 1, 2026", items: 1 },
    { id: "LXM-84950372", customer: "Lisa Anderson", email: "lisa@email.com", amount: 274.50, status: "Shipped", date: "Feb 28, 2026", items: 2 },
    { id: "LXM-95061483", customer: "Tom Parker", email: "tom@email.com", amount: 1249.00, status: "Delivered", date: "Feb 27, 2026", items: 4 },
    { id: "LXM-06172594", customer: "Anna Martinez", email: "anna@email.com", amount: 89.99, status: "Cancelled", date: "Feb 26, 2026", items: 1 },
];

const statusColor = (s: string) => {
    switch (s) {
        case "Delivered": return { bg: "rgba(16,185,129,0.1)", color: "var(--color-success)" };
        case "Shipped": return { bg: "rgba(99,102,241,0.1)", color: "var(--color-primary)" };
        case "Processing": return { bg: "rgba(245,158,11,0.1)", color: "var(--color-warning)" };
        case "Cancelled": return { bg: "rgba(239,68,68,0.1)", color: "var(--color-error)" };
        default: return { bg: "rgba(255,255,255,0.05)", color: "var(--text-secondary)" };
    }
};

export default function AdminOrdersPage() {
    const [filterStatus, setFilterStatus] = useState("all");
    const [search, setSearch] = useState("");

    const filtered = allOrders.filter((o) => {
        const matchStatus = filterStatus === "all" || o.status.toLowerCase() === filterStatus;
        const matchSearch = o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase());
        return matchStatus && matchSearch;
    });

    return (
        <>
            <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                Orders
            </h1>

            {/* Status Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
                {["all", "delivered", "shipped", "processing", "pending", "cancelled"].map((s) => (
                    <button
                        key={s}
                        onClick={() => setFilterStatus(s)}
                        className="px-4 py-2 rounded-full text-xs font-medium capitalize transition-all"
                        style={{
                            background: filterStatus === s ? "var(--gradient-accent)" : "var(--bg-glass)",
                            color: filterStatus === s ? "#fff" : "var(--text-secondary)",
                            border: `1px solid ${filterStatus === s ? "transparent" : "var(--border-color)"}`,
                        }}
                    >
                        {s}
                    </button>
                ))}
            </div>

            {/* Search */}
            <div className="flex gap-4 mb-6">
                <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl" style={{ background: "var(--bg-tertiary)", border: "1px solid var(--border-color)" }}>
                    <Search size={16} style={{ color: "var(--text-tertiary)" }} />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by order ID or customer..."
                        className="flex-1 bg-transparent outline-none text-sm"
                        style={{ color: "var(--text-primary)" }}
                    />
                </div>
            </div>

            {/* Orders Table */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="premium-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                                {["Order ID", "Customer", "Email", "Items", "Amount", "Status", "Date", ""].map((h) => (
                                    <th key={h} className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-tertiary)" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((order) => {
                                const sc = statusColor(order.status);
                                return (
                                    <tr key={order.id} style={{ borderBottom: "1px solid var(--border-color)" }} className="hover:bg-[var(--bg-card-hover)] transition-colors">
                                        <td className="px-6 py-4 text-sm font-medium" style={{ color: "var(--text-primary)" }}>{order.id}</td>
                                        <td className="px-6 py-4 text-sm font-medium" style={{ color: "var(--text-primary)" }}>{order.customer}</td>
                                        <td className="px-6 py-4 text-sm" style={{ color: "var(--text-tertiary)" }}>{order.email}</td>
                                        <td className="px-6 py-4 text-sm" style={{ color: "var(--text-secondary)" }}>{order.items}</td>
                                        <td className="px-6 py-4 text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{formatPrice(order.amount)}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: sc.bg, color: sc.color }}>{order.status}</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm" style={{ color: "var(--text-tertiary)" }}>{order.date}</td>
                                        <td className="px-6 py-4">
                                            <button className="p-2 rounded-lg transition-colors hover:bg-[var(--bg-glass)]"><Eye size={16} style={{ color: "var(--text-secondary)" }} /></button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-12">
                        <p style={{ color: "var(--text-secondary)" }}>No orders match your filters.</p>
                    </div>
                )}
            </motion.div>
        </>
    );
}
