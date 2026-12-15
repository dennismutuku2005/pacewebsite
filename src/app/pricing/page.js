"use client"
import React, { useState } from 'react';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import { motion } from 'framer-motion';

function HotspotCalculator() {
    const [clients, setClients] = useState(110);

    const baseFee = 1500;
    const limit = 110;
    const overageRate = 13;

    const overageUnits = Math.max(0, clients - limit);
    const totalPrice = baseFee + (overageUnits * overageRate);

    return (
        <div className="bg-white rounded-2xl p-8 lg:p-12 border border-gray-200 shadow-sm relative overflow-hidden">
            <h3 className="text-xl sm:text-2xl font-semibold mb-8 text-center text-gray-900">Interactive Price Calculator</h3>

            <div className="max-w-md mx-auto space-y-8 relative z-10">
                <div>
                    <label className="flex items-center justify-between text-xs sm:text-sm font-medium text-gray-700 mb-3">
                        <span>Concurrent Users:</span>
                        <span className="text-purple-700 text-lg font-bold tabular-nums">{clients}</span>
                    </label>
                    <input
                        type="range"
                        min="0"
                        max="1000"
                        step="5"
                        value={clients}
                        onChange={(e) => setClients(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                    />
                    <div className="flex justify-between mt-2 text-[11px] text-gray-500">
                        <span>0 users</span>
                        <span>1,000+ users</span>
                    </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-4 text-xs sm:text-sm">
                        <span className="text-gray-600">Base Fee (110 users)</span>
                        <span className="font-semibold text-gray-900">KES 1,500</span>
                    </div>
                    {overageUnits > 0 && (
                        <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-4 text-xs sm:text-sm">
                            <span className="text-purple-700">Overage ({overageUnits} x KES 13)</span>
                            <span className="font-semibold text-purple-700">+ KES {(overageUnits * overageRate).toLocaleString()}</span>
                        </div>
                    )}
                    <div className="pt-2 flex justify-between items-center">
                        <span className="text-gray-900 font-semibold text-sm sm:text-base">Estimated Total</span>
                        <span className="text-2xl sm:text-3xl font-bold text-gray-900 tabular-nums">KES {totalPrice.toLocaleString()}</span>
                    </div>
                </div>

                <p className="text-center text-xs text-gray-600 leading-relaxed">
                    Pay a flat KES 1,500 for the first 110 clients. Beyond that, just KES 13 per user.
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
                                    <span className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">1,500</span>
                                    <span className="text-sm font-medium text-gray-600">KES / mo</span>
                                </div>
                                <p className="text-xs text-gray-600 font-normal">Monthly flat fee for up to 110 concurrent users</p>
                            </div>

                            <div className="space-y-3 mb-8 flex-grow">
                                {[
                                    "Up to 110 concurrent clients covered",
                                    "KES 13 per additional active user",
                                    "Zero hidden transaction fees",
                                    "Integrated STK Push Included",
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
