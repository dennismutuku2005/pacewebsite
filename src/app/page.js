"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import PartnersMarquee from './components/PartnersMarquee';

const platformModules = [
    {
        icon: "account_balance_wallet",
        title: "PPPoE Virtual Wallets",
        description: "Subscribers hold prepaid wallet balances for partial top-ups, advance credits, and zero-downtime automatic cycle renewals.",
    },
    {
        icon: "wifi_tethering",
        title: "Hotspot & Shared Plans",
        description: "Time-based vouchers, multi-device shared plans, and instant Smart TV MAC reconnect flows built into responsive captive portals.",
    },
    {
        icon: "payments",
        title: "Automated M-Pesa STK & Paybill",
        description: "Instant STK Push and Paybill/Till callbacks reconcile receipts and unlock MikroTik sessions within seconds.",
    },
    {
        icon: "troubleshoot",
        title: "Parallel Router Diagnostics",
        description: "Scan routers in parallel for DHCP/IP conflicts, monitor CPU & uptime, flush stale DNS/cookies, and push config batches.",
    },
    {
        icon: "campaign",
        title: "Captive Themes & Live Alerts",
        description: "Customize router login portals and push live Safaricom or maintenance notices directly to customer screens without downtime.",
    },
    {
        icon: "admin_panel_settings",
        title: "Staff RBAC & Audit Logs",
        description: "Assign granular permissions for finance, customer support, and network admins with full activity tracking and OTP guards.",
    },
];

const faqs = [
    {
        question: "What infrastructure does PACE support?",
        answer: "PACE integrates directly with MikroTik RouterOS API ports, OLTs, and RADIUS authentication hubs. It supports PPPoE queues, virtual wallet renewals, and Hotspot plans with instantaneous session control."
    },
    {
        question: "How do PPPoE Virtual Wallets work for subscribers?",
        answer: "Every PPPoE account gets a virtual wallet ledger. Customers can pay small partial amounts or pre-fund months ahead via M-Pesa. As soon as their cycle expires, PACE deducts from their wallet automatically and keeps their fiber or wireless link online."
    },
    {
        question: "How does the M-Pesa STK Push integration work?",
        answer: "Our system connects securely to Safaricom's Daraja API. When a subscriber checks out, an STK push prompt is sent immediately to their mobile number. Upon PIN verification, PACE reconciles the payment and activates the user session within seconds."
    },
    {
        question: "Is there a limit on concurrent subscribers or routers?",
        answer: "PACE is engineered for horizontal scalability with unlimited subscriber and router support. Your network throughput is only bounded by your physical MikroTik hardware capacity."
    },
    {
        question: "How reliable is the database and session synchronization?",
        answer: "Even during momentary upstream interruptions, active customer sessions continue uninterrupted on your MikroTik core. Data and accounting ledgers automatically reconnect and synchronize as soon as connectivity resumes."
    }
];

export default function Home() {
    const [openFaq, setOpenFaq] = useState(0);
    const prefersReducedMotion = useReducedMotion() ?? false;
    const revealProps = (delay = 0) => ({
        initial: prefersReducedMotion ? false : { opacity: 0, y: 8 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: {
            duration: prefersReducedMotion ? 0 : 0.35,
            delay: prefersReducedMotion ? 0 : Math.min(delay, 0.08),
            ease: "easeOut"
        }
    });

    return (
        <div className="min-h-screen bg-white text-on-surface overflow-x-clip relative selection:bg-primary selection:text-white font-inter">
            {/* HERO SECTION WITH MESH BACKGROUND */}
            <section className="relative overflow-hidden border-b border-gray-200 bg-pace-mesh px-6 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
                <div className="pointer-events-none absolute inset-0 bg-pace-mesh-grid [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)]" />

                <div className="relative mx-auto w-full max-w-7xl">
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: "easeOut" }}
                        className="mx-auto max-w-3xl text-center"
                    >
                        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                            Billing, customer access, and MikroTik tools in one place.
                        </h1>
                        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
                            Manage Hotspot plans, PPPoE virtual wallets, automated M-Pesa payments, and real-time MikroTik router diagnostics from a single unified workspace.
                        </p>

                        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                            <Link
                                href="/apply"
                                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                            >
                                Get started
                            </Link>
                            <Link
                                href="/features"
                                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-gray-300 bg-white px-6 text-sm font-semibold text-gray-800 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                            >
                                Explore features
                            </Link>
                        </div>
                    </motion.div>

                    <motion.figure
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : 0.04, ease: "easeOut" }}
                        className="mt-10 -mr-6 sm:mx-auto sm:mt-14 sm:max-w-6xl"
                    >
                        <div className="overflow-hidden rounded-l-xl rounded-r-none border border-r-0 border-gray-200 bg-white py-1.5 pl-1.5 pr-0 sm:rounded-xl sm:border-r sm:p-2">
                            <Image
                                src="/hero.png"
                                alt="PACE dashboard showing billing and network management tools"
                                width={1900}
                                height={800}
                                className="block h-auto w-[680px] max-w-none rounded-l-lg rounded-r-none sm:w-full sm:max-w-full sm:rounded-lg"
                                priority
                            />
                        </div>
                    </motion.figure>
                </div>
            </section>

            {/* PARTNERS MARQUEE */}
            <PartnersMarquee />

            {/* PLATFORM MODULES GRID */}
            <section className="border-b border-gray-200 bg-white px-6 py-20 sm:py-24">
                <div className="mx-auto w-full max-w-7xl">
                    <motion.div {...revealProps()} className="mx-auto mb-12 max-w-2xl text-center">
                        <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                            Everything your network needs to run automatically.
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-gray-600">
                            From captive portals and prepaid PPPoE wallets to deep MikroTik conflict scanning and revenue audits.
                        </p>
                    </motion.div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {platformModules.map((mod, index) => (
                            <motion.div
                                key={mod.title}
                                {...revealProps(index * 0.04)}
                                className="rounded-xl border border-gray-200 bg-white p-6 transition-colors hover:border-purple-300"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-purple-200 bg-pace-mesh text-primary">
                                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">{mod.icon}</span>
                                </div>
                                <h3 className="mt-4 text-lg font-semibold text-gray-900">{mod.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">{mod.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* LIVE SESSION ENTRIES SHOWCASE */}
            <section className="overflow-hidden border-b border-gray-200 bg-white px-4 py-16 sm:px-6 sm:py-24">
                <div className="mx-auto w-full max-w-[1600px]">
                    <motion.div {...revealProps()} className="mb-8 grid items-end gap-6 lg:grid-cols-2 lg:gap-12">
                        <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                            Track every active connection, MAC address, and device slot in real time.
                        </h2>
                        <p className="max-w-xl text-base leading-relaxed text-gray-600 lg:justify-self-end">
                            Inspect customer phone numbers, M-Pesa transaction codes, shared multi-device slots, reinitialize sessions, or revoke entries cleanly with full router synchronization.
                        </p>
                    </motion.div>
                    <motion.figure {...revealProps(0.04)} className="-mr-4 overflow-hidden rounded-l-xl rounded-r-none border border-r-0 border-gray-200 bg-white py-1.5 pl-1.5 pr-0 sm:mr-0 sm:rounded-xl sm:border-r sm:p-2">
                        <Image
                            src="/entries.png"
                            alt="PACE real-time hotspot and subscriber connection entries log"
                            width={1600}
                            height={800}
                            className="block h-auto w-[680px] max-w-none rounded-l-lg rounded-r-none sm:w-full sm:max-w-full sm:rounded-lg"
                        />
                    </motion.figure>
                </div>
            </section>

            {/* INCOME ANALYTICS */}
            <section className="overflow-hidden border-b border-gray-200 bg-white px-4 py-16 sm:px-6 sm:py-24">
                <div className="mx-auto w-full max-w-[1600px]">
                    <motion.div {...revealProps()} className="mb-8 grid items-end gap-6 lg:grid-cols-2 lg:gap-12">
                        <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                            Understand your ISP’s income at a glance.
                        </h2>
                        <p className="max-w-xl text-base leading-relaxed text-gray-600 lg:justify-self-end">
                            Review revenue across different periods, compare router performance, inspect M-Pesa callback logs, and export clean PDF reports from one workspace.
                        </p>
                    </motion.div>
                    <motion.figure {...revealProps(0.04)} className="-mr-4 overflow-hidden rounded-l-xl rounded-r-none border border-r-0 border-gray-200 bg-white py-1.5 pl-1.5 pr-0 sm:mr-0 sm:rounded-xl sm:border-r sm:p-2">
                        <Image
                            src="/income-analytics.png"
                            alt="PACE income analytics with revenue summaries and trend chart"
                            width={1600}
                            height={800}
                            className="block h-auto w-[680px] max-w-none rounded-l-lg rounded-r-none sm:w-full sm:max-w-full sm:rounded-lg"
                        />
                    </motion.figure>
                </div>
            </section>

            {/* MIKROTIK FLEET & DIAGNOSTICS (DARK MESH) */}
            <section className="overflow-hidden bg-pace-mesh-dark px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
                <div className="mx-auto w-full max-w-[1600px]">
                    <motion.div {...revealProps()} className="mb-8 grid items-end gap-6 text-white lg:grid-cols-2 lg:gap-12">
                        <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            Keep every MikroTik router in view.
                        </h2>
                        <div className="max-w-xl lg:justify-self-end">
                            <p className="text-base leading-relaxed text-purple-100">
                                Check router status, CPU load, uptime, parallel DHCP conflict scans, one-click DNS/cookie cleanup, and Paybill/Till configuration from one dashboard.
                            </p>
                            <Link
                                href="/features"
                                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-purple-100"
                            >
                                Explore network features
                                <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </motion.div>
                    <motion.figure {...revealProps(0.04)} className="-mr-4 overflow-hidden rounded-l-xl rounded-r-none border border-r-0 border-white/20 bg-white py-1.5 pl-1.5 pr-0 sm:mr-0 sm:rounded-xl sm:border-r sm:p-2">
                        <Image
                            src="/router-management.png"
                            alt="PACE router management showing device status, health, and payment configuration"
                            width={1600}
                            height={800}
                            className="block h-auto w-[680px] max-w-none rounded-l-lg rounded-r-none sm:w-full sm:max-w-full sm:rounded-lg"
                        />
                    </motion.figure>
                </div>
            </section>

            {/* SERVICE WORKFLOW (4 STEPS) */}
            <section className="border-b border-gray-200 bg-white px-6 py-20 sm:py-24">
                <div className="mx-auto w-full max-w-7xl">
                    <motion.div {...revealProps()} className="mx-auto mb-10 max-w-2xl text-center">
                        <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                            From router onboarding to automated revenue.
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-gray-600">
                            Go live cleanly in minutes without manual profile scripts or fragmented spreadsheets.
                        </p>
                    </motion.div>

                    <div className="grid overflow-hidden rounded-xl border border-gray-200 bg-white md:grid-cols-2 lg:grid-cols-4">
                        {[
                            {
                                number: "01",
                                title: "Connect MikroTik",
                                description: "Link your router API, assign Paybill or Till numbers, and sync your portal theme files."
                            },
                            {
                                number: "02",
                                title: "Configure Plans & Wallets",
                                description: "Create Hotspot packages, shared multi-device tiers, or PPPoE plans backed by virtual wallets."
                            },
                            {
                                number: "03",
                                title: "Collect Payments",
                                description: "Subscribers pay seamlessly via M-Pesa STK Push or Paybill top-ups with automatic receipt matching."
                            },
                            {
                                number: "04",
                                title: "Monitor & Scale",
                                description: "Track live income, push captive portal alerts, and scan routers for IP conflicts in real time."
                            }
                        ].map((step, index) => (
                            <motion.div
                                key={step.number}
                                {...revealProps(index * 0.05)}
                                className={`p-6 sm:p-7 ${index > 0 ? "border-t border-gray-200 lg:border-l lg:border-t-0" : ""}`}
                            >
                                <span className="text-sm font-semibold text-primary">{step.number}</span>
                                <h3 className="mt-4 text-lg font-semibold text-gray-900">{step.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PRICING */}
            <section className="border-b border-gray-200 bg-white px-6 py-20 sm:py-24">
                <div className="mx-auto w-full max-w-7xl">
                    <motion.div {...revealProps()} className="mx-auto mb-10 max-w-2xl text-center">
                        <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                            Choose the service you provide.
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-gray-600">
                            Clear plans for Hotspot and PPPoE operations. Contact us to confirm the right fit for your network.
                        </p>
                    </motion.div>

                    <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
                        <motion.article {...revealProps(0.04)} className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
                            <h3 className="mt-2 text-xl font-semibold text-gray-900">Hotspot billing</h3>
                            <div className="mt-6 border-b border-gray-200 pb-6">
                                <p className="flex flex-wrap items-baseline gap-x-2">
                                    <span className="text-3xl font-semibold tracking-tight text-gray-900">2.7%</span>
                                    <span className="text-sm text-gray-500">/ cycle earnings</span>
                                </p>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                    Pay strictly 2.7% of your total paid hotspot earnings each cycle — no fixed base fee or user caps.
                                </p>
                            </div>
                            <ul className="mt-6 space-y-3 text-sm text-gray-700">
                                {[
                                    "Multi-device & Smart TV support",
                                    "M-Pesa STK & Paybill verification",
                                    "Custom captive portals & alerts",
                                    "Batch plan sync & conflict scanning"
                                ].map((feature) => (
                                    <li key={feature} className="flex items-start gap-2.5">
                                        <span aria-hidden="true" className="mt-0.5 font-semibold text-green-700">✓</span>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href="/apply"
                                className="mt-8 inline-flex min-h-11 items-center justify-center rounded-xl border border-gray-300 bg-white px-5 text-sm font-semibold text-gray-800 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                            >
                                Ask about Hotspot
                            </Link>
                        </motion.article>

                        <motion.article {...revealProps(0.1)} className="flex flex-col rounded-xl border border-purple-200 bg-pace-mesh p-6 sm:p-8">
                            <h3 className="mt-2 text-xl font-semibold text-gray-900">PPPoE operations</h3>
                            <div className="mt-6 border-b border-gray-200 pb-6">
                                <p className="flex flex-wrap items-baseline gap-x-2">
                                    <span className="text-3xl font-semibold tracking-tight text-gray-900">KES 28</span>
                                    <span className="text-sm text-gray-500">/ active user / month</span>
                                </p>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                    Per active concurrent customer session.
                                </p>
                            </div>
                            <ul className="mt-6 space-y-3 text-sm text-gray-700">
                                {[
                                    "Subscriber Virtual Wallets & auto-renew",
                                    "Partial & advance M-Pesa wallet top-ups",
                                    "Queue, rate & expiry automation",
                                    "RouterOS API synchronization"
                                ].map((feature) => (
                                    <li key={feature} className="flex items-start gap-2.5">
                                        <span aria-hidden="true" className="mt-0.5 font-semibold text-green-700">✓</span>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href="/apply"
                                className="mt-8 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                            >
                                Ask about PPPoE
                            </Link>
                        </motion.article>
                    </div>
                    <p className="mt-5 text-center text-xs text-gray-500">
                        Pricing shown in Kenyan shillings. <Link href="/pricing" className="font-medium text-primary hover:text-primary-hover">View pricing details</Link>
                    </p>
                </div>
            </section>

            {/* FAQ */}
            <section className="bg-white px-6 py-20 sm:py-24">
                <div className="mx-auto w-full max-w-3xl">
                    <motion.div {...revealProps()} className="mb-9">
                        <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                            Questions about PACE?
                        </h2>
                    </motion.div>

                    <div className="divide-y divide-gray-200 border-y border-gray-200">
                        {faqs.map((faq, index) => {
                            const isOpen = openFaq === index;
                            const answerId = `home-faq-answer-${index}`;

                            return (
                                <motion.div key={faq.question} {...revealProps(index * 0.05)}>
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={answerId}
                                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                                        className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                                    >
                                        <span className={`text-sm font-semibold sm:text-base ${isOpen ? "text-primary" : "text-gray-900"}`}>
                                            {faq.question}
                                        </span>
                                        <span aria-hidden="true" className="text-xl font-normal text-primary">
                                            {isOpen ? "-" : "+"}
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                id={answerId}
                                                initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                                                transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="max-w-2xl pb-5 text-sm leading-relaxed text-gray-600">
                                                    {faq.answer}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>
                    <Link
                        href="/faqs"
                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
                    >
                        More frequently asked questions
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </section>

            {/* CALL TO ACTION (FULL SECTION) */}
            <section className="flex min-h-[80vh] items-center bg-pace-mesh-dark px-6 py-24 sm:py-28 lg:py-32">
                <div className="mx-auto w-full max-w-7xl">
                    <motion.div {...revealProps()} className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                        <div className="max-w-3xl">
                            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                                Bring your Hotspot &amp; PPPoE operations into one place.
                            </h2>
                            <p className="mt-4 max-w-2xl text-base leading-relaxed text-purple-100 sm:text-lg">
                                Tell us about your network and we'll help you launch PACE with virtual wallets, M-Pesa automation, and MikroTik sync.
                            </p>
                        </div>
                        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                            <Link
                                href="/apply"
                                className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-white px-7 text-sm font-semibold text-primary transition-colors hover:bg-purple-50"
                            >
                                Talk to our team
                            </Link>
                            <Link
                                href="/pricing"
                                className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                            >
                                View pricing
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
