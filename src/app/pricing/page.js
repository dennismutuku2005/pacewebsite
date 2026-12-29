"use client"
import React, { useState } from 'react';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import { motion } from 'framer-motion';

function HotspotCalculator() {
    const [earnings, setEarnings] = useState(50000);

    const ratePercent = 2.7;
    const totalPrice = Math.round(earnings * (ratePercent / 100));
    const netKept = Math.max(0, earnings - totalPrice);

    return (
        <div className="bg-white rounded-2xl p-8 lg:p-12 border border-gray-200 shadow-sm relative overflow-hidden">
            <h3 className="text-xl sm:text-2xl font-semibold mb-8 text-center text-gray-900">Hotspot Price Calculator</h3>

            <div className="max-w-md mx-auto space-y-8 relative z-10">
                <div>
                    <label className="flex items-center justify-between text-xs sm:text-sm font-medium text-gray-700 mb-3">
                        <span>Monthly Cycle Earnings:</span>
                        <span className="text-purple-700 text-lg font-bold tabular-nums">KES {earnings.toLocaleString()}</span>
                    </label>
                    <input
                        type="range"
                        min="0"
                        max="500000"
                        step="5000"
                        value={earnings}
                        onChange={(e) => setEarnings(parseInt(e.target.value, 10))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                    />
                    <div className="flex justify-between mt-2 text-[11px] text-gray-500">
                        <span>KES 0</span>
                        <span>KES 500,000+</span>
                    </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-4 text-xs sm:text-sm">
                        <span className="text-gray-600">Settlement Rate</span>
                        <span className="font-semibold text-purple-700">2.7% of cycle earnings</span>
                    </div>
                    <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-4 text-xs sm:text-sm">
                        <span className="text-gray-600">You Keep (97.3%)</span>
                        <span className="font-semibold text-emerald-700">KES {netKept.toLocaleString()}</span>
                    </div>
                    <div className="pt-2 flex justify-between items-center">
                        <span className="text-gray-900 font-semibold text-sm sm:text-base">Estimated Cycle Bill</span>
                        <span className="text-2xl sm:text-3xl font-bold text-gray-900 tabular-nums">KES {totalPrice.toLocaleString()}</span>
                    </div>
                </div>

                <p className="text-center text-xs text-gray-600 leading-relaxed">
                    No flat base fee or user caps — pay strictly 2.7% of your total paid hotspot earnings each cycle.
                </p>
            </div>
        </div>
    );
}

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-white text-gray-800 font-inter">
            <PageHero
                title="Simple, Scalable Pricing"
                subtitle="Predictable cost models built for growing and enterprise Internet Service Providers."
            />

            <section className="py-20 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">

                    {/* Pricing Cards */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20 max-w-5xl mx-auto">

                        {/* Hotspot Pricing */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white border border-gray-200 rounded-2xl p-8 sm:p-10 text-gray-900 flex flex-col group shadow-sm hover:border-gray-200 transition-all"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">Hotspot Billing</h3>
                                <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-primary">
                                    <span className="material-symbols-outlined text-2xl">wifi_tethering</span>
                                </div>
                            </div>

                            <div className="mb-8 border-b border-gray-200 pb-6">
                                <div className="flex items-baseline gap-2 mb-2">
                                    <span className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">2.7%</span>
                                    <span className="text-sm font-medium text-gray-600">of cycle earnings</span>
                                </div>
                                <p className="text-xs text-gray-600 font-normal">Pay only as you earn — no fixed monthly base fee</p>
                            </div>

                            <div className="space-y-3 mb-8 flex-grow">
                                {[
                                    "Strictly 2.7% of total paid cycle earnings",
                                    "Unlimited concurrent hotspot clients",
                                    "No minimum fee or user-cap overages",
                                    "Integrated M-Pesa STK Push included",
                                    "24/7 technical support"
                                ].map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700">
                                        <span className="text-purple-700 font-bold">✓</span>
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <Link href="/apply">
                                <button className="w-full bg-white hover:bg-primary hover:text-white text-gray-900 border border-gray-200 px-6 py-3.5 rounded-lg text-sm font-semibold transition-colors active:scale-95 cursor-pointer">
                                    Get Started
                                </button>
                            </Link>
                        </motion.div>

                        {/* PPPoE Pricing */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-white border border-purple-200 rounded-2xl p-8 sm:p-10 flex flex-col relative overflow-hidden"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-gray-900">PPPoE Management</h3>
                                <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-primary">
                                    <span className="material-symbols-outlined text-2xl">router</span>
                                </div>
                            </div>

                            <div className="mb-8 border-b border-gray-200 pb-6">
                                <div className="flex items-baseline gap-2 mb-2">
                                    <span className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">28</span>
                                    <span className="text-sm font-medium text-purple-700">KES / user</span>
                                </div>
                                <p className="text-xs text-gray-700 font-normal">Per active concurrent session / month</p>
                            </div>

                            <div className="space-y-3 mb-8 flex-grow">
                                {[
                                    "Only pay for active sessions",
                                    "Dynamic bandwidth rate-limiting",
                                    "Subscriber self-care portal",
                                    "Hardware independent setups",
                                    "Automated disconnection logic"
                                ].map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-gray-800">
                                        <span className="text-purple-700 font-bold">✓</span>
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <Link href="/apply">
                                <button className="w-full bg-primary hover:bg-primary-hover text-white px-6 py-3.5 rounded-lg text-sm font-semibold transition-colors active:scale-95 cursor-pointer">
                                    Get Started
                                </button>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Calculator tool */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="max-w-3xl mx-auto">
                            <HotspotCalculator />
                        </div>
                    </motion.div>

                </div>
            </section>
        </div>
    );
}
