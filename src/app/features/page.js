"use client"
import React from 'react';
import PageHero from "../components/PageHero";
import Link from "next/link";
import Image from "next/image";
import { motion } from 'framer-motion';

export default function Features() {
    const features = [
        {
            icon: "wifi_tethering",
            title: "Hotspot Access",
            description: "A complete voucher-based authentication engine built for Wi-Fi deployments. Generate, manage, and distribute access tokens easily.",
            benefits: [
                "Automated Voucher Generation",
                "Sub-Reseller Management",
                "Live Revenue Logs",
                "Multi-Tier Packages"
            ]
        },
        {
            icon: "router",
            title: "PPPoE Management",
            description: "User provisioning for broadband operators. Manage your clients directly with MikroTik routers using strict bandwidth rules.",
            benefits: [
                "Automated Provisioning",
                "Queue Management (QoS)",
                "Automated Disconnects",
                "Mass Network Operations"
            ]
        },
        {
            icon: "account_balance",
            title: "Financial Integrations",
            description: "Integrate Daraja API for STK push. Handle transactions to activate sessions seamlessly.",
            benefits: [
                "STK Push Triggers",
                "Automated Reconciliation",
                "Instant Session Unlock",
                "Financial Reports"
            ]
        },
        {
            icon: "query_stats",
            title: "Network Monitoring",
            description: "Observability for tracking your hardware. Get insights into CPU, active sessions, and core router health.",
            benefits: [
                "Live Dashboard",
                "Bandwidth Graphs",
                "Router Health Status",
                "Data Exports"
            ]
        },
        {
            icon: "person",
            title: "Client Portal",
            description: "Give end-users a clean interface to query their session expiry, initiate STK push, and log connection faults.",
            benefits: [
                "Session Viewing",
                "M-Pesa Gateways",
                "Package Scaling",
                "Ticketing System"
            ]
        },
        {
            icon: "health_and_safety",
            title: "System Reliability",
            description: "Core session failover. Even if connection drops occur, active routing remains untouched.",
            benefits: [
                "Data Persistence",
                "Automated Backups",
                "Decoupled Webhooks",
                "Scalable Architecture"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-white text-gray-800 font-inter">
            <PageHero
                title="Engineered for Scalable WISPs"
                subtitle="High-performance billing, subscriber provisioning, and MikroTik automation tools."
            />

            <section className="bg-white px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl space-y-20 lg:space-y-28">
                    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                        <motion.figure
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="overflow-hidden rounded-xl border border-gray-200 bg-white p-2"
                        >
                            <div className="relative aspect-[2/1] overflow-hidden rounded-lg">
                                <Image
                                    src="/income-analytics.png"
                                    alt="PACE income analytics and revenue trend chart"
                                    fill
                                    sizes="(min-width: 1024px) 600px, calc(100vw - 48px)"
                                    className="object-contain"
                                />
                            </div>
                        </motion.figure>
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="max-w-xl"
                        >
                            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                                Revenue reporting that stays close to your operations.
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-gray-600">
                                Review income over time, compare reporting periods, and export your financial data from one place.
                            </p>
                            <Link
                                href="/pricing"
                                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
                            >
                                View pricing
                                <span aria-hidden="true">→</span>
                            </Link>
                        </motion.div>
                    </div>

                    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="max-w-xl lg:order-1"
                        >
                            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                                Manage MikroTik routers with a clearer view.
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-gray-600">
                                Check router status, system health, uptime, and payment configuration in your network workspace.
                            </p>
                            <Link
                                href="/products"
                                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
                            >
                                Explore products
                                <span aria-hidden="true">→</span>
                            </Link>
                        </motion.div>
                        <motion.figure
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="overflow-hidden rounded-xl border border-gray-200 bg-white p-2 lg:order-2"
                        >
                            <div className="relative aspect-[2/1] overflow-hidden rounded-lg">
                                <Image
                                    src="/router-management.png"
                                    alt="PACE MikroTik router management table"
                                    fill
                                    sizes="(min-width: 1024px) 600px, calc(100vw - 48px)"
                                    className="object-contain"
                                />
                            </div>
                        </motion.figure>
                    </div>
                </div>
            </section>

            <section className="border-t border-gray-200 bg-white px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl">
                    <h2 className="mb-8 text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                        Tools for the day-to-day work of an ISP
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => (
                            <article key={feature.title} className="rounded-xl border border-gray-200 bg-white p-6">
                                <span className="material-symbols-outlined text-2xl text-primary" aria-hidden="true">
                                    {feature.icon}
                                </span>
                                <h3 className="mt-4 text-lg font-semibold text-gray-900">{feature.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">{feature.description}</p>
                                <ul className="mt-5 space-y-2 border-t border-gray-200 pt-4">
                                    {feature.benefits.map((benefit) => (
                                        <li key={benefit} className="flex items-start gap-2 text-sm text-gray-700">
                                            <span aria-hidden="true" className="font-semibold text-primary">✓</span>
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <div className="relative overflow-hidden py-24 border-t border-primary bg-primary">
                <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl lg:text-4xl font-semibold text-white mb-4 tracking-tight">
                            Ready to Upgrade Your ISP Operations?
                        </h2>
                        <p className="text-base text-purple-100 mb-8 max-w-xl mx-auto font-normal">
                            Join hundreds of WISPs running automated billing and MikroTik core orchestration.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
                            <Link href="/apply">
                                <button className="bg-white hover:bg-primary-hover text-primary hover:text-white px-8 py-3.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer">
                                    Get Started
                                </button>
                            </Link>
                            <Link href="/pricing">
                                <button className="px-8 py-3.5 border border-white/40 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-semibold transition-colors cursor-pointer">
                                    View Pricing
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
