"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero";

const supportTopics = [
    "MikroTik RouterOS API Setup",
    "M-Pesa STK Push & Paybill Integration",
    "PPPoE & Virtual Wallets Configuration",
    "Hotspot Captive Portal & Smart TV",
    "Conflict Scan & Router Cleanup",
    "Billing & Account Onboarding",
];

const quickHelpItems = [
    {
        icon: "router",
        title: "MikroTik RouterOS Port 8728",
        description: "Ensure your MikroTik API service (port 8728) and VPN tunnel IP are reachable by PACE before running sync or conflict scans.",
    },
    {
        icon: "payments",
        title: "M-Pesa Daraja Callbacks",
        description: "Verify your Paybill or Till shortcode and passkey configuration inside your dashboard settings so STK callbacks unlock sessions immediately.",
    },
    {
        icon: "account_balance_wallet",
        title: "PPPoE Virtual Wallets",
        description: "Check subscriber wallet ledger entries and plan expiry rules when troubleshooting automatic cycle renewals.",
    },
    {
        icon: "troubleshoot",
        title: "IP Conflict & Cleanup Tools",
        description: "Use Conflict Scan to spot duplicate hotspot hosts and Router Cleanup to flush stale DNS cache and hotspot cookies safely.",
    },
];

export default function Support() {
    const [form, setForm] = useState({
        name: "",
        company: "",
        phone: "",
        topic: supportTopics[0],
        message: "",
    });
    const [submittedVia, setSubmittedVia] = useState("");

    const buildSupportText = () => {
        return [
            `Hello PACE WISP Support,`,
            `Name: ${form.name || "-"}`,
            `ISP / Network: ${form.company || "-"}`,
            `Phone: ${form.phone || "-"}`,
            `Topic: ${form.topic}`,
            `Details: ${form.message}`,
        ].join("\n");
    };

    const handleWhatsAppSubmit = (e) => {
        e.preventDefault();
        const url = `https://wa.me/254741390949?text=${encodeURIComponent(buildSupportText())}`;
        window.open(url, "_blank", "noopener,noreferrer");
        setSubmittedVia("WhatsApp");
    };

    const handleEmailClick = () => {
        if (!form.name.trim() || !form.message.trim()) return;
        const subject = encodeURIComponent(`[PACE Support] ${form.topic} - ${form.company || form.name}`);
        const body = encodeURIComponent(buildSupportText());
        window.location.href = `mailto:support@pacewisp.co.ke?subject=${subject}&body=${body}`;
        setSubmittedVia("Email");
    };

    return (
        <div className="min-h-screen bg-white text-gray-800 font-inter">
            <PageHero
                title="Engineering Support & Help Center"
                subtitle="Direct technical assistance for MikroTik configuration, M-Pesa Daraja integration, PPPoE virtual wallets, and live network troubleshooting."
            />

            {/* Direct Channels */}
            <section className="border-b border-gray-200 bg-white px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        <motion.article
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex flex-col justify-between rounded-2xl border border-purple-200 bg-pace-mesh p-7"
                        >
                            <div>
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-200 bg-white text-primary">
                                    <span className="material-symbols-outlined text-2xl" aria-hidden="true">chat</span>
                                </div>
                                <h2 className="mt-5 text-lg font-semibold text-gray-900">WhatsApp Support Desk</h2>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                    Fastest channel for live router diagnostics, STK Push checks, and urgent network issues.
                                </p>
                            </div>
                            <div className="mt-6">
                                <Link
                                    href="https://wa.me/254741390949"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                                >
                                    Chat on +254 741 390 949
                                </Link>
                            </div>
                        </motion.article>

                        <motion.article
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.05 }}
                            className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-7"
                        >
                            <div>
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-200 bg-pace-mesh text-primary">
                                    <span className="material-symbols-outlined text-2xl" aria-hidden="true">call</span>
                                </div>
                                <h2 className="mt-5 text-lg font-semibold text-gray-900">Direct Phone Line</h2>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                    Speak directly with an infrastructure engineer for MikroTik Winbox/API walkthroughs.
                                </p>
                            </div>
                            <div className="mt-6">
                                <a
                                    href="tel:+254741390949"
                                    className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-gray-300 bg-white px-5 text-sm font-semibold text-gray-800 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                                >
                                    Call +254 741 390 949
                                </a>
                            </div>
                        </motion.article>

                        <motion.article
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-7"
                        >
                            <div>
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-200 bg-pace-mesh text-primary">
                                    <span className="material-symbols-outlined text-2xl" aria-hidden="true">mail</span>
                                </div>
                                <h2 className="mt-5 text-lg font-semibold text-gray-900">Email &amp; Onboarding</h2>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                    Send documentation, billing account inquiries, or custom WISP deployment requests.
                                </p>
                            </div>
                            <div className="mt-6">
                                <a
                                    href="mailto:support@pacewisp.co.ke"
                                    className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-gray-300 bg-white px-5 text-sm font-semibold text-gray-800 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                                >
                                    support@pacewisp.co.ke
                                </a>
                            </div>
                        </motion.article>
                    </div>
                </div>
            </section>

            {/* Support Form + Quick Troubleshooting Guides */}
            <section className="border-b border-gray-200 bg-pace-mesh px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                        {/* Left: Technical Checklist */}
                        <div className="space-y-6 lg:col-span-5">
                            <div>
                                <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                                    Before opening a ticket
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
                                    Check these four common network items or jump straight to the support form on the right.
                                </p>
                            </div>

                            <div className="space-y-3.5">
                                {quickHelpItems.map((item) => (
                                    <div key={item.title} className="rounded-xl border border-gray-200 bg-white p-5">
                                        <div className="flex items-start gap-3.5">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-purple-200 bg-pace-mesh text-primary">
                                                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                                                    {item.icon}
                                                </span>
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-semibold text-gray-900">{item.title}</h3>
                                                <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:text-sm">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-1">
                                <Link
                                    href="/faqs"
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
                                >
                                    Browse frequently asked questions
                                    <span aria-hidden="true">→</span>
                                </Link>
                            </div>
                        </div>

                        {/* Right: Support Ticket Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 lg:col-span-7"
                        >
                            <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
                                Send a Support Request
                            </h2>
                            <p className="mt-1.5 text-sm text-gray-600">
                                Fill in your network details below and launch directly to our engineers on WhatsApp or Email.
                            </p>

                            <form onSubmit={handleWhatsAppSubmit} className="mt-6 space-y-4">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-700">Your Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                            placeholder="John Kamau"
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-primary focus:bg-white"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-700">ISP / Network Name</label>
                                        <input
                                            type="text"
                                            value={form.company}
                                            onChange={(e) => setForm({ ...form, company: e.target.value })}
                                            placeholder="e.g. Pace Fiber Net"
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-primary focus:bg-white"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-700">Phone / WhatsApp</label>
                                        <input
                                            type="tel"
                                            required
                                            value={form.phone}
                                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                            placeholder="07XX XXX XXX"
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-primary focus:bg-white"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-700">Support Topic</label>
                                        <select
                                            value={form.topic}
                                            onChange={(e) => setForm({ ...form, topic: e.target.value })}
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-medium text-gray-900 outline-none transition-colors focus:border-primary focus:bg-white cursor-pointer"
                                        >
                                            {supportTopics.map((topic) => (
                                                <option key={topic} value={topic}>
                                                    {topic}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="block text-xs font-semibold text-gray-700">Describe the Issue or Question</label>
                                    <textarea
                                        rows={5}
                                        required
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        placeholder="Share your router name, error message, or what you'd like help setting up..."
                                        className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-primary focus:bg-white"
                                    />
                                </div>

                                {submittedVia && (
                                    <div className="rounded-xl border border-purple-200 bg-pace-mesh px-4 py-3 text-xs font-medium text-primary sm:text-sm">
                                        Opened pre-filled support message via {submittedVia}. Our team will follow up shortly.
                                    </div>
                                )}

                                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                                    <button
                                        type="submit"
                                        className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover cursor-pointer"
                                    >
                                        Send via WhatsApp
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleEmailClick}
                                        disabled={!form.name.trim() || !form.message.trim()}
                                        className="inline-flex min-h-12 flex-1 items-center justify-center rounded-xl border border-gray-300 bg-white px-6 text-sm font-semibold text-gray-800 transition-colors hover:border-primary hover:text-primary disabled:opacity-50 cursor-pointer"
                                    >
                                        Send via Email
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Full-Page Side-by-Side Onboarding CTA */}
            <section className="flex min-h-[70vh] items-center bg-pace-mesh-dark px-6 py-20 sm:py-24">
                <div className="mx-auto w-full max-w-7xl">
                    <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                                Setting up a new ISP or migrating routers?
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-purple-100 sm:text-lg">
                                Submit an onboarding application and our engineers will help wire up your MikroTik gateways, M-Pesa Paybill/Till, and PPPoE virtual wallets end to end.
                            </p>
                        </div>
                        <Link
                            href="/apply"
                            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-xl bg-white px-8 text-sm font-semibold text-primary transition-colors hover:bg-purple-50 md:w-auto"
                        >
                            Apply for Onboarding
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
