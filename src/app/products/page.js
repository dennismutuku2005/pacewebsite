"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";

const categories = [
    { id: "all", label: "All Systems" },
    { id: "access", label: "Hotspot & PPPoE" },
    { id: "finance", label: "Billing & Wallets" },
    { id: "network", label: "Network & Security" },
];

const products = [
    {
        category: "finance",
        name: "PPPoE Virtual Wallets",
        description: "Built-in subscriber wallets allowing partial M-Pesa deposits, advance multi-month credits, and automatic cycle renewals.",
        icon: "account_balance_wallet",
        features: [
            "Partial & Advance Top-Ups",
            "Automatic Renewal on Expiry",
            "Instant Disconnect & Unlock",
            "Full Per-Client Audit Trail",
        ],
    },
    {
        category: "access",
        name: "PPPoE Management",
        description: "Automated provisioning and queue control for fiber and wireless broadband customers on MikroTik.",
        icon: "router",
        features: [
            "RouterOS Secret Provisioning",
            "Speed & Queue Enforcement",
            "Static IP & Pool Assignment",
            "Mass Session Resync",
        ],
    },
    {
        category: "access",
        name: "Hotspot Billing Engine",
        description: "High-speed captive portal authentication with single-device, multi-device shared plans, and Smart TV support.",
        icon: "wifi_tethering",
        features: [
            "Shared Multi-Device Slots",
            "Smart TV MAC Reconnect",
            "Batch Plan & Data.json Sync",
            "Time & Data Limit Profiles",
        ],
    },
    {
        category: "finance",
        name: "M-Pesa STK & Reconciliation",
        description: "Direct Safaricom Daraja STK Push, Paybill, and Till integration that unlocks MikroTik sessions within seconds.",
        icon: "payments",
        features: [
            "Instant STK Push Prompts",
            "Full Callback & Reason Logs",
            "Paybill & Till Per-Router Routing",
            "Duplicate Code Protection",
        ],
    },
    {
        category: "network",
        name: "MikroTik Diagnostics",
        description: "Parallel multi-router health monitoring, real-time DHCP/IP conflict scanning, and one-click router cleanup.",
        icon: "troubleshoot",
        features: [
            "Parallel IP Conflict Scanner",
            "DNS Cache & Cookie Cleanup",
            "Live CPU, Uptime & Latency",
            "Zero-Hang Async Checks",
        ],
    },
    {
        category: "access",
        name: "Captive Themes & Alerts",
        description: "Manage customized login portals per router and broadcast live service notices without SSH or manual uploads.",
        icon: "campaign",
        features: [
            "Per-Router Portal Sync",
            "Live Safaricom Delay Notices",
            "Custom Brand & Price Lists",
            "Zero-Downtime Updates",
        ],
    },
    {
        category: "finance",
        name: "Financial Ledgers & Reports",
        description: "Structured income analytics, expense tracking, customer history, and downloadable PDF statements.",
        icon: "account_balance",
        features: [
            "Daily & Monthly Revenue Charts",
            "Per-Router Income Breakdown",
            "PDF & CSV Statement Exports",
            "Retention & Data Cleanup Tools",
        ],
    },
    {
        category: "network",
        name: "Staff RBAC & Security",
        description: "Fine-grained role-based permissions for finance, customer support, and field network technicians.",
        icon: "admin_panel_settings",
        features: [
            "Policy-Level Access Matrix",
            "OTP Verification for Billing Edits",
            "Complete Activity Audit Logs",
            "Tokenized API Authentication",
        ],
    },
];

export default function ProductsPage() {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredProducts = activeCategory === "all"
        ? products
        : products.filter((p) => p.category === activeCategory);

    return (
        <div className="min-h-screen bg-white text-gray-800 font-inter">
            <PageHero
                title="PACE Products & Core Systems"
                subtitle="One connected platform combining Hotspot captive portals, PPPoE virtual wallets, M-Pesa automation, and MikroTik router management."
            />

            {/* Flagship Dual Architecture */}
            <section className="border-b border-gray-200 bg-white px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 max-w-2xl">
                        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                            Two billing engines on one shared core.
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-gray-600 sm:text-base">
                            Run Wi-Fi Hotspot zones and monthly PPPoE broadband customers side by side without separate servers or fragmented ledgers.
                        </p>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-2">
                        <motion.article
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-7 sm:p-9"
                        >
                            <div>
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-200 bg-pace-mesh text-primary">
                                    <span className="material-symbols-outlined text-2xl" aria-hidden="true">wifi_tethering</span>
                                </div>
                                <h3 className="mt-5 text-xl font-semibold text-gray-900">Hotspot Operations Suite</h3>
                                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                                    Automate captive portals, shared multi-device slots, Smart TV connections, and instant M-Pesa voucherless access across every MikroTik hotspot node.
                                </p>
                                <ul className="mt-6 grid gap-2.5 border-t border-gray-200 pt-5 text-sm text-gray-700 sm:grid-cols-2">
                                    {[
                                        "Instant STK Push & reconnect",
                                        "Shared 2-to-5 device plans",
                                        "Batch plan sync & copy-from",
                                        "Real-time IP conflict checks",
                                    ].map((item) => (
                                        <li key={item} className="flex items-start gap-2">
                                            <span className="font-semibold text-primary" aria-hidden="true">✓</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-8">
                                <Link
                                    href="/apply"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-gray-300 bg-white px-5 text-sm font-semibold text-gray-800 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                                >
                                    Launch Hotspot Suite
                                </Link>
                            </div>
                        </motion.article>

                        <motion.article
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.05 }}
                            className="flex flex-col justify-between rounded-2xl border border-purple-200 bg-pace-mesh p-7 sm:p-9"
                        >
                            <div>
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-200 bg-white text-primary">
                                    <span className="material-symbols-outlined text-2xl" aria-hidden="true">account_balance_wallet</span>
                                </div>
                                <h3 className="mt-5 text-xl font-semibold text-gray-900">PPPoE &amp; Virtual Wallets</h3>
                                <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                                    Manage broadband subscribers with prepaid virtual wallets, partial M-Pesa deposits, strict RouterOS queue profiles, and automated expiry renewals.
                                </p>
                                <ul className="mt-6 grid gap-2.5 border-t border-gray-200 pt-5 text-sm text-gray-700 sm:grid-cols-2">
                                    {[
                                        "Prepaid wallet balances",
                                        "Auto-renew on cycle expiry",
                                        "Partial & advance M-Pesa deposits",
                                        "Instant suspend & unlock",
                                    ].map((item) => (
                                        <li key={item} className="flex items-start gap-2">
                                            <span className="font-semibold text-primary" aria-hidden="true">✓</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-8">
                                <Link
                                    href="/apply"
                                    className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                                >
                                    Launch PPPoE &amp; Wallets
                                </Link>
                            </div>
                        </motion.article>
                    </div>
                </div>
            </section>

            {/* Filterable Modules Catalog */}
            <section className="border-b border-gray-200 bg-white px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                        <div className="max-w-2xl">
                            <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                                Every module included out of the box
                            </h2>
                            <p className="mt-2 text-sm text-gray-600 sm:text-base">
                                Filter by capability to explore how PACE handles billing, customer access, and network automation.
                            </p>
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                            {categories.map((cat) => {
                                const isActive = activeCategory === cat.id;
                                return (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setActiveCategory(cat.id)}
                                        className={`w-full sm:w-auto rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                                            isActive
                                                ? "border-primary bg-primary text-white"
                                                : "border-gray-200 bg-white text-gray-700 hover:border-purple-300 hover:text-primary"
                                        }`}
                                    >
                                        {cat.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {filteredProducts.map((product, index) => (
                            <motion.article
                                key={product.name}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: Math.min(index * 0.04, 0.16) }}
                                className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 transition-colors hover:border-purple-300"
                            >
                                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-purple-200 bg-pace-mesh text-primary">
                                    <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                                        {product.icon}
                                    </span>
                                </div>

                                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                                <p className="mt-2 flex-grow text-xs leading-relaxed text-gray-600 sm:text-sm">
                                    {product.description}
                                </p>

                                <ul className="mt-5 space-y-2 border-t border-gray-200 pt-4">
                                    {product.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2 text-xs text-gray-700">
                                            <span className="font-semibold text-primary" aria-hidden="true">✓</span>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Visual Platform Snapshots */}
            <section className="overflow-hidden border-b border-gray-200 bg-pace-mesh px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 max-w-2xl">
                        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                            Built for speed in live ISP operations
                        </h2>
                        <p className="mt-2 text-sm text-gray-600 sm:text-base">
                            Inspect live subscriber sessions and MikroTik fleet health side by side in real time.
                        </p>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-2">
                        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 sm:p-5">
                            <div className="-mr-3 overflow-hidden rounded-l-xl rounded-r-none border border-r-0 border-gray-100 sm:mr-0 sm:rounded-xl sm:border-r">
                                <Image
                                    src="/entries.png"
                                    alt="PACE live entries and subscriber session log"
                                    width={1600}
                                    height={800}
                                    className="block h-auto w-[620px] max-w-none sm:w-full sm:max-w-full"
                                />
                            </div>
                            <h3 className="mt-4 text-base font-semibold text-gray-900">Live Connection &amp; Entry Control</h3>
                            <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:text-sm">
                                Track phones, MACs, shared devices, and M-Pesa receipts with instant reinitialize and revoke controls.
                            </p>
                        </div>

                        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 sm:p-5">
                            <div className="-mr-3 overflow-hidden rounded-l-xl rounded-r-none border border-r-0 border-gray-100 sm:mr-0 sm:rounded-xl sm:border-r">
                                <Image
                                    src="/router-management.png"
                                    alt="PACE MikroTik router fleet management"
                                    width={1600}
                                    height={800}
                                    className="block h-auto w-[620px] max-w-none sm:w-full sm:max-w-full"
                                />
                            </div>
                            <h3 className="mt-4 text-base font-semibold text-gray-900">Unified MikroTik Router Fleet</h3>
                            <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:text-sm">
                                Monitor uptime, CPU load, Paybill/Till routing, and diagnostic scans across every gateway.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Full-Page Side-by-Side Dark Mesh CTA */}
            <section className="flex min-h-screen items-center bg-pace-mesh-dark px-6 py-20 sm:py-24 lg:py-28">
                <div className="mx-auto w-full max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"
                    >
                        <div className="max-w-2xl">
                            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                                Seamless System Cohesion
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-purple-100 sm:text-lg">
                                Our modules are not isolated software patches. They operate seamlessly on a single shared core engine. A subscriber payment triggers the ledger and activates the MikroTik session in real time.
                            </p>
                        </div>
                        <Link
                            href="/apply"
                            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-xl bg-white px-8 text-sm font-semibold text-primary transition-colors hover:bg-purple-50 md:w-auto"
                        >
                            Get Started
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
