"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Mail, MoreVertical } from "lucide-react";

const customers = [
    { id: 1, name: "John Smith", email: "john@email.com", orders: 12, spent: 4563.50, joined: "Jan 15, 2026", status: "Active" },
    { id: 2, name: "Sarah Johnson", email: "sarah@email.com", orders: 8, spent: 2890.00, joined: "Feb 3, 2026", status: "Active" },
    { id: 3, name: "Mike Davis", email: "mike@email.com", orders: 5, spent: 1245.99, joined: "Dec 22, 2025", status: "Active" },
    { id: 4, name: "Emily Brown", email: "emily@email.com", orders: 3, spent: 899.98, joined: "Mar 1, 2026", status: "Active" },
    { id: 5, name: "Chris Wilson", email: "chris@email.com", orders: 15, spent: 6780.00, joined: "Nov 10, 2025", status: "VIP" },
    { id: 6, name: "Lisa Anderson", email: "lisa@email.com", orders: 1, spent: 274.50, joined: "Feb 28, 2026", status: "New" },
    { id: 7, name: "Tom Parker", email: "tom@email.com", orders: 22, spent: 9834.00, joined: "Sep 5, 2025", status: "VIP" },
    { id: 8, name: "Anna Martinez", email: "anna@email.com", orders: 0, spent: 0, joined: "Mar 10, 2026", status: "Inactive" },
];

const statusColor = (s: string) => {
    switch (s) {
        case "VIP": return { bg: "rgba(245,158,11,0.1)", color: "var(--color-warning)" };
        case "Active": return { bg: "rgba(16,185,129,0.1)", color: "var(--color-success)" };
        case "New": return { bg: "rgba(99,102,241,0.1)", color: "var(--color-primary)" };
        default: return { bg: "rgba(255,255,255,0.05)", color: "var(--text-tertiary)" };
    }
};

export default function AdminCustomersPage() {
    const [search, setSearch] = useState("");

    const filtered = customers.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>Customers</h1>
                    <p className="text-sm mt-1" style={{ color: "var(--text-tertiary)" }}>{customers.length} total customers</p>
                </div>
            </div>

            {/* Search */}
            <div className="flex gap-4 mb-6">
                <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl" style={{ background: "var(--bg-tertiary)", border: "1px solid var(--border-color)" }}>
                    <Search size={16} style={{ color: "var(--text-tertiary)" }} />
                    <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customers..." className="flex-1 bg-transparent outline-none text-sm" style={{ color: "var(--text-primary)" }} />
                </div>
            </div>

            {/* Customers Table */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="premium-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                                {["Customer", "Orders", "Total Spent", "Status", "Joined", ""].map((h) => (
                                    <th key={h} className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-tertiary)" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((customer) => {
                                const sc = statusColor(customer.status);
                                return (
                                    <tr key={customer.id} style={{ borderBottom: "1px solid var(--border-color)" }} className="hover:bg-[var(--bg-card-hover)] transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: "var(--gradient-accent)" }}>
                                                    {customer.name[0]}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{customer.name}</p>
                                                    <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>{customer.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm" style={{ color: "var(--text-secondary)" }}>{customer.orders}</td>
                                        <td className="px-6 py-4 text-sm font-semibold" style={{ color: "var(--text-primary)" }}>${customer.spent.toFixed(2)}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ background: sc.bg, color: sc.color }}>{customer.status}</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm" style={{ color: "var(--text-tertiary)" }}>{customer.joined}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <button className="p-2 rounded-lg hover:bg-[var(--bg-glass)] transition-colors"><Mail size={16} style={{ color: "var(--text-secondary)" }} /></button>
                                                <button className="p-2 rounded-lg hover:bg-[var(--bg-glass)] transition-colors"><MoreVertical size={16} style={{ color: "var(--text-secondary)" }} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </>
    );
}
