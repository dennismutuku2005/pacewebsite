"use client"
import React from 'react';
import PageHero from "../components/PageHero";
import Link from "next/link";
import { motion } from 'framer-motion';

export default function Careers() {
    return (
        <div className="min-h-screen bg-white text-gray-800 font-inter">
            <PageHero
                title="Careers at PACE"
                subtitle="Build the modern billing, infrastructure orchestration, and API tooling that powers regional internet service providers."
            />

            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-center py-20 bg-white rounded-3xl border border-gray-200 relative overflow-hidden shadow-sm max-w-4xl mx-auto"
                >
                    <div className="relative z-10 px-6">
                        <div className="w-16 h-16 bg-white border border-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                            <span className="material-symbols-outlined text-3xl">engineering</span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-3">No Open Positions Currently</h3>
                        <p className="text-gray-700 max-w-xl mx-auto mb-8 text-xs sm:text-sm font-normal leading-relaxed">
                            Our core engineering team is currently fully staffed. However, we are always eager to connect with exceptional full-stack engineers and MikroTik network specialists.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                            <a href="mailto:hey@pace.com" className="bg-primary hover:bg-primary-hover text-white px-7 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer">
                                Send General Application
                            </a>
                            <Link href="/about" className="text-gray-700 hover:text-primary px-7 py-3 rounded-lg border border-gray-200 bg-white text-sm font-semibold transition-colors flex items-center gap-2">
                                <span>About Us</span>
                                <span>&rarr;</span>
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
