"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
    { name: "Features", href: "/features" },
    { name: "Products", href: "/products" },
    { name: "Pricing", href: "/pricing" },
    { name: "Support", href: "/support" },
];

export default function Header() {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [showNotice, setShowNotice] = useState(true);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    return (
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md">
            {/* Top Notification Bar */}
            {showNotice && (
                <div className="bg-primary text-white border-b border-primary-dark/40">
                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-8 sm:text-[13px] lg:px-12">
                        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 text-center">
                            <p className="truncate font-medium text-purple-50">
                                <span className="font-semibold text-white">New:</span> PPPoE Virtual Wallets &amp; Parallel MikroTik Conflict Scan are live.
                            </p>
                            <Link
                                href="/products"
                                className="hidden shrink-0 items-center gap-1 text-[12px] font-semibold text-white underline underline-offset-2 transition-colors hover:text-purple-100 sm:inline-flex"
                            >
                                Explore
                                <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                        <button
                            type="button"
                            onClick={() => setShowNotice(false)}
                            aria-label="Dismiss notification"
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-purple-200 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
                        >
                            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">close</span>
                        </button>
                    </div>
                </div>
            )}

            <nav
                aria-label="Main navigation"
                className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
            >
                <div className="flex min-h-16 items-center justify-between gap-6">
                    <Link href="/" aria-label="PACE home" className="inline-flex shrink-0 items-center">
                        <Image
                            src="/pace-wisp-icon.png"
                            alt="PACE WISP"
                            width={40}
                            height={40}
                            className="h-9 w-9 rounded-lg object-contain"
                            priority
                        />
                    </Link>

                    <div className="hidden items-center gap-8 md:flex">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    aria-current={isActive ? "page" : undefined}
                                    className={`relative inline-flex min-h-16 items-center text-sm transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:transition-transform ${
                                        isActive
                                            ? "font-semibold text-primary after:scale-x-100 after:bg-primary"
                                            : "font-medium text-gray-600 after:scale-x-0 after:bg-primary hover:text-gray-900 hover:after:scale-x-100"
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/apply"
                            className="hidden min-h-10 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover sm:inline-flex"
                        >
                            Get started
                        </Link>
                        <button
                            type="button"
                            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 md:hidden"
                            onClick={() => setMobileMenuOpen((open) => !open)}
                            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-navigation"
                        >
                            <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                                {mobileMenuOpen ? "close" : "menu"}
                            </span>
                        </button>
                    </div>
                </div>

                <AnimatePresence initial={false}>
                    {mobileMenuOpen && (
                        <motion.div
                            id="mobile-navigation"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="overflow-hidden border-t border-gray-200 md:hidden"
                        >
                            <div className="flex flex-col gap-1 py-3">
                                {navLinks.map((link) => {
                                    const isActive = pathname === link.href;

                                    return (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            aria-current={isActive ? "page" : undefined}
                                            className={`inline-flex min-h-11 items-center rounded-lg px-3 text-sm transition-colors ${
                                                isActive
                                                    ? "border-l-2 border-primary bg-white font-semibold text-primary"
                                                    : "border-l-2 border-transparent font-medium text-gray-700 hover:bg-white hover:text-gray-900"
                                            }`}
                                        >
                                            {link.name}
                                        </Link>
                                    );
                                })}
                                <Link
                                    href="/apply"
                                    className="mt-2 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                                >
                                    Get started
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
}
