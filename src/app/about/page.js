"use client"
import React from 'react';
import Image from "next/image";
import PageHero from "../components/PageHero";
import { motion } from 'framer-motion';

export default function About() {
    return (
        <div className="min-h-screen bg-white text-gray-800 font-inter">
            <PageHero
                title="Built for High-Growth WISPs"
                subtitle="Empowering network providers with automated subscriber provisioning, M-Pesa billing, and MikroTik core orchestration."
            />

            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
                {/* Our Story */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 mb-6">Our Mission & Origin</h3>
                        <div className="space-y-4 text-gray-700 font-normal leading-relaxed text-sm sm:text-base">
                            <p>
                                Born from firsthand experience operating wireless ISP deployments, PACE was engineered because traditional legacy billing tools were sluggish, complicated, and fragile.
                            </p>
                            <p>
                                We unified MikroTik RouterOS API control directly with real-time M-Pesa STK push reconciliation. Today, PACE empowers WISPs to manage thousands of concurrent subscribers effortlessly.
                            </p>
                            <p>
                                We believe network engineers should focus on expanding physical coverage—not troubleshooting manual billing records. PACE automates the entire subscriber lifecycle from voucher generation to router queue shaping.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative rounded-3xl h-[340px] sm:h-[380px] w-full flex items-center justify-center overflow-hidden border border-gray-200 bg-white shadow-sm"
                    >
                        <Image
                            src="/pace-wisp-icon.png"
                            alt="PACE WISP icon"
                            width={128}
                            height={128}
                            className="h-28 w-28 object-contain"
                        />
                    </motion.div>
                </div>

                {/* Mission & Vision */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white border border-gray-200 rounded-2xl p-8 relative overflow-hidden group hover:border-purple-500/30 transition-all"
                    >
                        <div className="w-12 h-12 bg-white border border-gray-200 rounded-xl flex items-center justify-center mb-5 text-primary">
                            <span className="material-symbols-outlined text-2xl">route</span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Mission</h3>
                        <p className="text-gray-700 leading-relaxed font-normal text-xs sm:text-sm">
                            To empower network operators with seamless automation tools, enabling them to expand high-speed internet access without operational friction.
                        </p>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-white border border-gray-200 rounded-2xl p-8 relative overflow-hidden group hover:border-purple-500/30 transition-all"
                    >
                        <div className="w-12 h-12 bg-white border border-gray-200 rounded-xl flex items-center justify-center mb-5 text-primary">
                            <span className="material-symbols-outlined text-2xl">public</span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Vision</h3>
                        <p className="text-gray-700 leading-relaxed font-normal text-xs sm:text-sm">
                            To be the premier operating system for Internet Service Providers across emerging markets, scaling subscriber growth through rock-solid reliability.
                        </p>
                    </motion.div>
                </div>

                {/* Core Values */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 mb-10 text-center">Core Engineering Principles</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                title: "Precision",
                                desc: "Infrastructure requires exactness. Every payment trigger and router session queue is mapped with sub-second accuracy.",
                                icon: "api",
                            },
                            {
                                title: "Resilience",
                                desc: "Our architecture is decoupled. Active router traffic remains completely uninterrupted even during upstream synchronizations.",
                                icon: "network_check",
                            },
                            {
                                title: "Partnership",
                                desc: "We are an extension of your engineering team, supporting your capacity upgrades as your subscriber base expands.",
                                icon: "handshake",
                            }
                        ].map((value, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-purple-500/30 transition-all">
                                <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-primary mb-5">
                                    <span className="material-symbols-outlined text-xl">{value.icon}</span>
                                </div>
                                <h4 className="text-lg font-semibold mb-2 text-gray-900">{value.title}</h4>
                                <p className="text-gray-700 leading-relaxed font-normal text-xs sm:text-sm">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
