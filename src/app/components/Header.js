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

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white">
            <nav
                aria-label="Main navigation"
                className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
            >
                <div className="flex min-h-16 items-center justify-between gap-6">
                    <Link href="/" aria-label="PACE home" className="inline-flex shrink-0 items-center">
                        <Image
                            src="/pace-wisp-wordmark.png"
                            alt="PACE WISP"
                            width={132}
                            height={64}
                            className="h-9 w-auto object-contain"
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
                            className="hidden min-h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover sm:inline-flex"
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
