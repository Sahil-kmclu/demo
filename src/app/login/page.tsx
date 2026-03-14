"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Login failed");

            localStorage.setItem("luxemart-token", data.token);
            localStorage.setItem("luxemart-user", JSON.stringify(data.user));
            router.push("/account");
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center py-32 px-4"
            style={{ background: "var(--gradient-hero)" }}
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md"
            >
                <div className="glass-strong rounded-2xl p-8 md:p-10">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                            Welcome Back
                        </h1>
                        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                            Sign in to your LuxeMart account
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 p-3 rounded-xl text-sm text-center" style={{ background: "rgba(239,68,68,0.1)", color: "var(--color-error)" }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="relative">
                            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--text-tertiary)" }} />
                            <input
                                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                                placeholder="Email address" required
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl outline-none text-sm"
                                style={{ background: "var(--bg-tertiary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }}
                            />
                        </div>

                        <div className="relative">
                            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--text-tertiary)" }} />
                            <input
                                type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password" required
                                className="w-full pl-12 pr-12 py-3.5 rounded-xl outline-none text-sm"
                                style={{ background: "var(--bg-tertiary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2"
                                style={{ color: "var(--text-tertiary)" }}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 cursor-pointer" style={{ color: "var(--text-secondary)" }}>
                                <input type="checkbox" className="accent-[var(--color-primary)]" />
                                Remember me
                            </label>
                            <Link href="#" style={{ color: "var(--color-primary)" }} className="hover:underline">
                                Forgot password?
                            </Link>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {loading ? "Signing in..." : "Sign In"} <ArrowRight size={18} />
                        </button>
                    </form>

                    <div className="mt-6 text-center text-sm" style={{ color: "var(--text-secondary)" }}>
                        Don&apos;t have an account?{" "}
                        <Link href="/register" className="font-semibold hover:underline" style={{ color: "var(--color-primary)" }}>
                            Create one
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
