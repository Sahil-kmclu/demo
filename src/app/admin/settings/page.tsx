"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Save } from "lucide-react";

export default function AdminSettingsPage() {
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const inputStyle = {
        background: "var(--bg-tertiary)",
        color: "var(--text-primary)",
        border: "1px solid var(--border-color)",
    };

    return (
        <>
            <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                Settings
            </h1>

            <div className="space-y-6">
                {/* Store Information */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="premium-card p-6">
                    <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>Store Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium mb-1 block" style={{ color: "var(--text-secondary)" }}>Store Name</label>
                            <input type="text" defaultValue="LuxeMart" className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-1 block" style={{ color: "var(--text-secondary)" }}>Store URL</label>
                            <input type="url" defaultValue="https://luxemart.com" className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-1 block" style={{ color: "var(--text-secondary)" }}>Contact Email</label>
                            <input type="email" defaultValue="support@luxemart.com" className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-1 block" style={{ color: "var(--text-secondary)" }}>Phone Number</label>
                            <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="text-sm font-medium mb-1 block" style={{ color: "var(--text-secondary)" }}>Store Description</label>
                            <textarea rows={3} defaultValue="Premium e-commerce platform offering curated luxury products." className="w-full px-4 py-3 rounded-xl outline-none text-sm resize-none" style={inputStyle} />
                        </div>
                    </div>
                </motion.div>

                {/* Payment Settings */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="premium-card p-6">
                    <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>Payment Settings</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium mb-1 block" style={{ color: "var(--text-secondary)" }}>Currency</label>
                            <select className="w-full px-4 py-3 rounded-xl outline-none text-sm cursor-pointer" style={inputStyle}>
                                <option>USD ($)</option>
                                <option>EUR (€)</option>
                                <option>GBP (£)</option>
                                <option>INR (₹)</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-1 block" style={{ color: "var(--text-secondary)" }}>Tax Rate (%)</label>
                            <input type="number" defaultValue="8" className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-1 block" style={{ color: "var(--text-secondary)" }}>Stripe API Key</label>
                            <input type="password" defaultValue="sk_test_••••••••" className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-1 block" style={{ color: "var(--text-secondary)" }}>Free Shipping Threshold</label>
                            <input type="number" defaultValue="100" className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={inputStyle} />
                        </div>
                    </div>
                </motion.div>

                {/* Shipping Settings */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="premium-card p-6">
                    <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>Shipping</h3>
                    <div className="space-y-3">
                        {[
                            { name: "Standard Shipping", time: "5-7 business days", price: "$9.99" },
                            { name: "Express Shipping", time: "2-3 business days", price: "$19.99" },
                            { name: "Overnight Shipping", time: "Next business day", price: "$39.99" },
                        ].map((method) => (
                            <div key={method.name} className="flex items-center justify-between p-4 rounded-xl" style={{ border: "1px solid var(--border-color)" }}>
                                <div>
                                    <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{method.name}</p>
                                    <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>{method.time}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{method.price}</span>
                                    <input type="checkbox" defaultChecked className="accent-[var(--color-primary)]" />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Email Notifications */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="premium-card p-6">
                    <h3 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>Email Notifications</h3>
                    {[
                        "Send order confirmation emails",
                        "Send shipping update emails",
                        "Send promotional emails to customers",
                        "Send low stock alerts",
                        "Send daily sales report",
                    ].map((item) => (
                        <label key={item} className="flex items-center justify-between py-3 cursor-pointer" style={{ borderBottom: "1px solid var(--border-color)" }}>
                            <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{item}</span>
                            <input type="checkbox" defaultChecked className="accent-[var(--color-primary)]" />
                        </label>
                    ))}
                </motion.div>

                {/* Save Button */}
                <div className="flex justify-end">
                    <button onClick={handleSave} className="btn-primary flex items-center gap-2">
                        <Save size={18} />
                        {saved ? "Saved ✓" : "Save Changes"}
                    </button>
                </div>
            </div>
        </>
    );
}
