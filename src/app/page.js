"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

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

    const faqs = [
        {
            question: "What infrastructure does PACE support?",
            answer: "PACE integrates directly with MikroTik RouterOS API ports, OLTs, and RADIUS authentication hubs. It supports PPPoE queues, IPoE, and Hotspot vouchers with instantaneous session control."
        },
        {
            question: "How does the M-Pesa STK Push integration work?",
            answer: "Our system connects securely to Safaricom's Daraja API. When a subscriber checks out, an STK push prompt is sent immediately to their mobile number. Upon PIN verification, PACE reconciles the payment and activates the user session within seconds."
        },
        {
            question: "Is there a limit on concurrent subscribers?",
            answer: "PACE is engineered for horizontal scalability with unlimited subscriber support. Your network throughput is only bounded by your physical MikroTik hardware capacity."
        },
        {
            question: "How reliable is the database and session synchronization?",
            answer: "Even during momentary upstream interruptions, active customer sessions continue uninterrupted on your MikroTik core. Data and accounting ledgers automatically reconnect and synchronize as soon as connectivity resumes."
        }
    ];

    return (
        <div className="min-h-screen bg-white text-on-surface overflow-hidden relative selection:bg-primary selection:text-white font-inter">
            {/* HERO SECTION */}
            <section className="flex min-h-screen items-center overflow-hidden border-b border-gray-200 bg-white px-6 pb-14 pt-28 sm:pb-20 lg:pt-32">
                <div className="mx-auto w-full max-w-7xl">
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
                            Manage Hotspot and PPPoE plans, M-Pesa payments, and subscriber connections from one workspace.
                        </p>

                        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                            <Link
                                href="/apply"
                                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                            >
                                Get started
                            </Link>
                            <Link
                                href="/features"
                                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-gray-300 bg-white px-6 text-sm font-semibold text-gray-800 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                            >
                                Explore features
                            </Link>
                        </div>
                    </motion.div>

                    <motion.figure
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : 0.04, ease: "easeOut" }}
                        className="mx-auto mt-12 max-w-6xl sm:mt-14"
                    >
                        <div className="relative aspect-[19/8] overflow-hidden rounded-lg border border-gray-200 bg-white">
                            <Image
                                src="/hero.png"
                                alt="PACE dashboard showing billing and network management tools"
                                fill
                                sizes="(min-width: 1280px) 1152px, calc(100vw - 48px)"
                                className="object-cover object-top"
                                priority
                            />
                        </div>
                    </motion.figure>
                </div>
            </section>

            {/* OPERATIONS OVERVIEW */}
            <section className="flex min-h-screen items-center bg-white px-6 py-20 sm:py-24 lg:py-28">
                <div className="mx-auto w-full max-w-[1600px]">
                    <motion.div {...revealProps()} className="mb-8 grid items-end gap-6 lg:grid-cols-2 lg:gap-12">
                        <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                            Understand your ISP’s income at a glance.
                        </h2>
                        <p className="max-w-xl text-base leading-relaxed text-gray-600 lg:justify-self-end">
                            Review revenue across different periods, follow income trends, and export reports from the same workspace you use to manage your network.
                        </p>
                    </motion.div>
                    <motion.figure {...revealProps(0.04)} className="overflow-hidden rounded-xl border border-gray-200 bg-white p-2">
                        <div className="relative aspect-[2/1] overflow-hidden rounded-lg">
                            <Image
                                src="/income-analytics.png"
                                alt="PACE income analytics with revenue summaries and trend chart"
                                fill
                                sizes="(min-width: 1600px) 1500px, calc(100vw - 48px)"
                                className="object-contain"
                            />
                        </div>
                    </motion.figure>
                </div>
            </section>

            {/* PLATFORM CAPABILITIES */}
            <section className="flex min-h-screen items-center bg-primary px-6 py-20 sm:py-24 lg:py-28">
                <div className="mx-auto w-full max-w-[1600px]">
                    <motion.div {...revealProps()} className="mb-8 grid items-end gap-6 text-white lg:grid-cols-2 lg:gap-12">
                        <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            Keep every MikroTik router in view.
                        </h2>
                        <div className="max-w-xl lg:justify-self-end">
                            <p className="text-base leading-relaxed text-purple-100">
                                Check router status, system health, uptime, and payment configuration from one place.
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
                    <motion.figure {...revealProps(0.04)} className="overflow-hidden rounded-xl border border-white/20 bg-white p-2">
                        <div className="relative aspect-[2/1] overflow-hidden rounded-lg">
                            <Image
                                src="/router-management.png"
                                alt="PACE router management showing device status, health, and payment configuration"
                                fill
                                sizes="(min-width: 1600px) 1500px, calc(100vw - 48px)"
                                className="object-contain"
                            />
                        </div>
                    </motion.figure>
                </div>
            </section>

            {/* SERVICE WORKFLOW */}
            <section className="flex min-h-screen items-center bg-white px-6 py-20 sm:py-24 lg:py-28">
                <div className="mx-auto w-full max-w-7xl">
                    <motion.div {...revealProps()} className="mx-auto mb-10 max-w-2xl text-center">
                        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                            From plan setup to subscriber access.
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-gray-600">
                            Keep the important steps connected, from configuring a service to confirming a payment.
                        </p>
                    </motion.div>

                    <div className="grid overflow-hidden rounded-xl border border-gray-200 bg-white md:grid-cols-3">
                        {[
                            {
                                number: "01",
                                title: "Set up a plan",
                                description: "Create Hotspot or PPPoE packages that fit the way you serve customers."
                            },
                            {
                                number: "02",
                                title: "Receive payment",
                                description: "Let subscribers renew with M-Pesa and keep payment records together."
                            },
                            {
                                number: "03",
                                title: "Manage access",
                                description: "Connect account status with service access through your MikroTik network."
                            }
                        ].map((step, index) => (
                            <motion.div
                                key={step.number}
                                {...revealProps(index * 0.08)}
                                className={`p-6 sm:p-8 ${index > 0 ? "border-t border-gray-200 md:border-l md:border-t-0" : ""}`}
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
            <section className="flex min-h-screen items-center bg-white px-6 py-20 sm:py-24 lg:py-28">
                <div className="mx-auto w-full max-w-7xl">
                    <motion.div {...revealProps()} className="mx-auto mb-10 max-w-2xl text-center">
                        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                            Choose the service you provide.
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-gray-600">
                            Clear plans for Hotspot and PPPoE operations. Contact us to confirm the right fit for your network.
                        </p>
                    </motion.div>

                    <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
                        <motion.article {...revealProps(0.04)} className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
                            <h3 className="mt-2 text-xl font-semibold text-gray-900">Hotspot billing</h3>
                            <div className="mt-6 border-b border-gray-200 pb-6">
                                <p className="flex flex-wrap items-baseline gap-x-2">
                                    <span className="text-3xl font-semibold tracking-tight text-gray-900">KES 1,500</span>
                                    <span className="text-sm text-gray-500">/ month</span>
                                </p>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                    Includes the first 110 active clients, then KES 13 per additional user.
                                </p>
                            </div>
                            <ul className="mt-6 space-y-3 text-sm text-gray-700">
                                {[
                                    "Voucher generation",
                                    "M-Pesa payment verification",
                                    "Captive portal options",
                                    "Session and revenue records"
                                ].map((feature) => (
                                    <li key={feature} className="flex items-start gap-2.5">
                                        <span aria-hidden="true" className="mt-0.5 font-semibold text-green-700">✓</span>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href="/apply"
                                className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg border border-gray-300 bg-white px-5 text-sm font-semibold text-gray-800 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                            >
                                Ask about Hotspot
                            </Link>
                        </motion.article>

                        <motion.article {...revealProps(0.1)} className="flex flex-col rounded-xl border border-purple-200 bg-white p-6 sm:p-8">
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
                                    "RouterOS API synchronization",
                                    "Queue and rate management",
                                    "Service status management",
                                    "Subscriber payment portal"
                                ].map((feature) => (
                                    <li key={feature} className="flex items-start gap-2.5">
                                        <span aria-hidden="true" className="mt-0.5 font-semibold text-green-700">✓</span>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href="/apply"
                                className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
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
            <section className="flex min-h-screen items-center bg-white px-6 py-20 sm:py-24 lg:py-28">
                <div className="mx-auto w-full max-w-3xl">
                    <motion.div {...revealProps()} className="mb-9">
                        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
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
                                        className="flex w-full items-center justify-between gap-4 py-5 text-left"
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

            {/* CALL TO ACTION */}
            <section className="flex min-h-screen items-center bg-primary px-6 py-20 sm:py-24 lg:py-28">
                <div className="mx-auto w-full max-w-7xl">
                    <motion.div {...revealProps()} className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
                        <div className="max-w-2xl">
                            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                                Bring your ISP operations into one place.
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-purple-100 sm:text-base">
                                Tell us about your network and we'll help you find the right PACE setup.
                            </p>
                        </div>
                        <Link
                            href="/apply"
                            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-lg bg-white px-6 text-sm font-semibold text-primary transition-colors hover:bg-primary-hover hover:text-white"
                        >
                            Talk to our team
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}