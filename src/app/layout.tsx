import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
    title: "LuxeMart — Premium Products for Modern Living",
    description:
        "Discover our curated collection of premium products. Electronics, fashion, accessories, and more — all delivered with luxury service.",
    keywords: ["premium shopping", "luxury products", "online store", "electronics", "fashion"],
    openGraph: {
        title: "LuxeMart — Premium Products for Modern Living",
        description: "Discover our curated collection of premium products.",
        type: "website",
        siteName: "LuxeMart",
    },
    twitter: {
        card: "summary_large_image",
        title: "LuxeMart — Premium Products for Modern Living",
        description: "Discover our curated collection of premium products.",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="min-h-screen antialiased">
                <ThemeProvider>
                    <Navbar />
                    <main>{children}</main>
                    <Footer />
                </ThemeProvider>
            </body>
        </html>
    );
}
