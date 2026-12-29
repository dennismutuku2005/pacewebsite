"use client";
import React from 'react';
import Link from 'next/link';
import PageHero from "../components/PageHero";

const sections = [
    {
        id: "acceptance",
        number: "01",
        title: "Acceptance & Binding Enterprise Agreement",
        paragraphs: [
            "These Terms of Service (\"Agreement\") constitute a legally binding contract between PACE WISP Technologies (\"PACE\", \"we\", \"our\", or \"us\") and the Internet Service Provider, corporate entity, or authorized operator (\"Customer\", \"ISP\", or \"you\") accessing or utilizing PACE's cloud billing software, administrative dashboards, captive portals, or APIs (collectively, the \"Services\").",
            "By onboarding an ISP account, connecting a MikroTik router to PACE, initiating transactions through our APIs, or clicking to accept during registration, you represent that you have full legal authority to bind your organization to this Agreement. If you do not agree to these terms, you must immediately cease using the Services.",
            "This Agreement, together with our Privacy Policy and any written enterprise order form executed between the parties, represents the entire understanding between PACE and the Customer and supersedes all prior oral or written representations."
        ]
    },
    {
        id: "services",
        number: "02",
        title: "Platform Architecture & Scope of Services",
        paragraphs: [
            "PACE provides a cloud-managed ISP operations, subscriber authentication, and automated payment reconciliation platform engineered for MikroTik-based wireless and fiber networks. Subject to compliance with this Agreement, PACE grants you access to the modules enabled for your deployment:"
        ],
        bullets: [
            "Hotspot Access & Voucher Management: Time-based and data-based hotspot plans, bulk voucher generation and cleanup, multi-device shared plans, Smart TV MAC reconnect flows, and customizable captive portals.",
            "PPPoE Subscriber Operations: Automated PPPoE provisioning, dynamic queue and bandwidth rate-limiting, virtual subscriber wallets, advance or partial M-Pesa wallet top-ups, and automated expiry disconnection.",
            "M-Pesa STK Push & Paybill Reconciliation: Real-time Safaricom Daraja API integration for STK Push checkout, Paybill/Till receipt matching, duplicate-payment protection, and automated ledger posting.",
            "Router Fleet Diagnostics & Governance: Parallel MikroTik RouterOS API synchronization, DHCP/IP conflict scanning, DNS/cookie cleanup, staff role-based access control (RBAC), OTP guards, and full audit logging."
        ]
    },
    {
        id: "pricing",
        number: "03",
        title: "Commercial Pricing & Billing Settlement",
        paragraphs: [
            "PACE operates on a transparent, usage-aligned commercial pricing structure designed to scale proportionally with your network revenue and active subscriber base:"
        ],
        bullets: [
            "Hotspot Billing Settlement: Strictly 2.7% of your total paid hotspot earnings recorded within each monthly billing cycle. There is no fixed monthly base fee and no concurrent user cap.",
            "PPPoE Management: KES 28 per active concurrent PPPoE subscriber session per monthly billing cycle.",
            "Billing Cycle & Invoice Generation: Invoices are generated automatically based on verified paid cycle earnings starting five (5) days prior to your billing cycle due date and are accessible directly within your Wisp Portal Invoices table.",
            "Settlement Methods & Partial Payments: Invoices may be settled directly via M-Pesa STK Push inside the Wisp Portal or via authorized manual settlement confirmed by PACE Administration. Short or partial payments are credited against your open invoice balance; however, the billing cycle is only considered settled and extended once the remaining balance reaches zero."
        ],
        footerNote: "All pricing is denominated in Kenyan Shillings (KES) and is exclusive of any applicable statutory taxes unless expressly stated otherwise on an invoice."
    },
    {
        id: "grace-suspension",
        number: "04",
        title: "Payment Deadlines, 1-Day Grace Period & Service Suspension",
        paragraphs: [
            "Timely settlement ensures uninterrupted API orchestration and continuous platform maintenance. To prevent unexpected service disruption, PACE provides proactive billing reminders inside your administrative dashboard at five (5) days before due date, three (3) days before due date, and on the due date itself.",
            "Following the invoice due date, PACE grants a strict one (1) calendar day grace period during which hotspot payment initiation and subscriber onboarding continue uninterrupted while an urgent grace-period notice is displayed.",
            "If an invoice remains unpaid (or carries an unsettled partial balance) after the 1-day grace period has elapsed, PACE reserves the right to automatically suspend payment initiation across your hotspot payment endpoints (blocking new subscriber purchases until settled) without liability for lost sales during the delinquency period.",
            "Upon full settlement of the overdue balance—whether via M-Pesa STK Push or confirmed manual settlement—your account status is restored immediately, your next billing cycle advances by one month, and subscriber purchases resume automatically."
        ]
    },
    {
        id: "account-responsibilities",
        number: "05",
        title: "ISP Account Security & Regulatory Responsibilities",
        paragraphs: [
            "You are solely responsible for all activity occurring under your ISP workspace, including actions performed by staff members granted RBAC credentials. You must safeguard administrative passwords, OTP channels, and MikroTik RouterOS API credentials using industry-standard security hygiene.",
            "As a commercial Internet Service Provider, you bear sole responsibility for obtaining and maintaining all required telecommunications, spectrum, municipal, and business licenses mandated by the Communications Authority of Kenya (CA) and other relevant authorities.",
            "You are solely responsible for your upstream bandwidth procurement, physical router maintenance, local network firewall hardening, and direct customer support obligations to your end-subscribers."
        ]
    },
    {
        id: "mpesa-gateways",
        number: "06",
        title: "M-Pesa & Third-Party Payment Gateways",
        paragraphs: [
            "Hotspot and PPPoE payments made by your end-subscribers are routed directly to the Safaricom M-Pesa Paybill, Till, or bank settlement account configured by you in your router registry. PACE does not hold, custody, or intermediate your subscriber funds.",
            "PACE functions strictly as a technical payment initiation and callback reconciliation layer interfacing with Safaricom's Daraja APIs. PACE is not liable for delays, timeouts, maintenance windows, transaction reversals, or settlement disputes originating within Safaricom M-Pesa or your receiving financial institution."
        ]
    },
    {
        id: "acceptable-use",
        number: "07",
        title: "Acceptable Use & Prohibited Conduct",
        paragraphs: [
            "You agree to use the Services solely for lawful telecommunications billing and network management. You shall not, and shall not permit any staff member or third party to:"
        ],
        bullets: [
            "Attempt to bypass, tamper with, manipulate, or falsify cycle earnings calculations, billing meters, invoice ledgers, or grace-period enforcement mechanisms.",
            "Reverse engineer, decompile, scrape, clone, or redistribute PACE source code, API endpoints, captive portal assets, or proprietary administrative interfaces.",
            "Use the platform to facilitate unlawful interception, phishing, unsolicited bulk messaging (spam), denial-of-service attacks, or distribution of malicious software.",
            "Probe, stress-test, or attempt unauthorized access to another ISP's tenant database, routers, or administrative credentials."
        ]
    },
    {
        id: "data-ownership",
        number: "08",
        title: "Data Ownership, Portability & Confidentiality",
        paragraphs: [
            "You retain 100% ownership of all subscriber records, phone numbers, MAC registries, voucher histories, and revenue ledgers stored within your tenant database. PACE claims no ownership interest in your Customer Data.",
            "Each party agrees to hold the other party's non-public technical, commercial, and financial information in strict confidence and to use such information solely as necessary to perform obligations under this Agreement. Confidentiality obligations survive termination for a period of three (3) years."
        ]
    },
    {
        id: "uptime",
        number: "09",
        title: "Service Availability, Maintenance & Local Resilience",
        paragraphs: [
            "PACE engineers its cloud infrastructure for a 99.9% monthly uptime target, excluding scheduled maintenance windows and outages caused by third-party networks, upstream ISPs, or Safaricom API interruptions.",
            "In the event of momentary cloud connectivity interruptions, active subscriber sessions and queues provisioned on your physical MikroTik hardware continue running locally without immediate disconnection, and financial reconciliation resumes automatically once connectivity stabilizes."
        ]
    },
    {
        id: "ip",
        number: "10",
        title: "Intellectual Property & License Grant",
        paragraphs: [
            "All right, title, and interest in and to the PACE platform—including its software architecture, APIs, dashboards, documentation, branding, and trademarks—remain the exclusive property of PACE WISP Technologies.",
            "During the active term of this Agreement and subject to timely payment of applicable fees, PACE grants you a limited, non-exclusive, non-transferable, revocable license to access and use the Services strictly for operating your own ISP network."
        ]
    },
    {
        id: "liability",
        number: "11",
        title: "Warranties, Disclaimers & Limitation of Liability",
        paragraphs: [
            "Except as expressly stated in this Agreement, the Services are provided on an \"AS IS\" and \"AS AVAILABLE\" basis. PACE disclaims all implied warranties, including warranties of merchantability, fitness for a particular purpose, and non-infringement, to the fullest extent permitted by law.",
            "To the maximum extent permitted under Kenyan law, neither PACE nor its directors, engineers, or affiliates shall be liable for any indirect, incidental, special, punitive, or consequential damages, including loss of revenue, loss of profits, loss of subscribers, or hardware failure arising from use of or inability to use the Services.",
            "In all events, PACE's aggregate cumulative liability for any claim arising out of or relating to this Agreement shall not exceed the total settlement fees actually paid by the Customer to PACE during the three (3) months immediately preceding the event giving rise to the claim."
        ]
    },
    {
        id: "indemnification",
        number: "12",
        title: "Indemnification",
        paragraphs: [
            "You agree to indemnify, defend, and hold harmless PACE and its officers, employees, and partners from and against any claims, damages, regulatory fines, or legal expenses arising out of: (a) your breach of this Agreement; (b) disputes between you and your end-subscribers regarding internet quality, refunds, or pricing; (c) your failure to maintain required CA licenses or tax compliance; or (d) unauthorized access resulting from unsecured MikroTik hardware or leaked staff credentials."
        ]
    },
    {
        id: "termination",
        number: "13",
        title: "Term, Termination & Offboarding",
        paragraphs: [
            "This Agreement commences on the date of account activation and continues on a rolling monthly billing cycle until terminated by either party.",
            "Either party may terminate this Agreement upon written notice, subject to full settlement of all accrued 2.7% cycle earnings and PPPoE fees incurred up to the effective termination date. PACE may suspend or terminate access immediately in the event of prolonged non-payment, material breach of Acceptable Use policies, or legal compulsion.",
            "Upon termination and settlement of outstanding balances, PACE will make your subscriber and financial records available for export for up to thirty (30) days prior to secure decommissioning."
        ]
    },
    {
        id: "governing-law",
        number: "14",
        title: "Governing Law, Dispute Resolution & General Provisions",
        paragraphs: [
            "This Agreement shall be governed by and construed exclusively in accordance with the laws of the Republic of Kenya, without regard to conflict-of-law principles.",
            "In the event of any dispute arising out of or in connection with this Agreement, the parties shall first attempt in good faith to resolve the matter amicably through executive negotiation within fourteen (14) days of written notice. Failing resolution, the dispute shall be submitted to the competent courts of the Republic of Kenya sitting in Nairobi, or to binding arbitration under the Arbitration Act of Kenya if mutually elected.",
            "Neither party shall be liable for delays or failures in performance caused by events beyond its reasonable control (Force Majeure), including acts of God, national telecommunications outages, power grid failures, or governmental directives.",
            "If any provision of this Agreement is held unenforceable, the remaining provisions shall continue in full force and effect. PACE may update these Terms upon reasonable notice through your administrative portal; continued use after the effective date constitutes acceptance."
        ]
    }
];

export default function Terms() {
    return (
        <div className="min-h-screen bg-white text-gray-800 font-inter">
            <PageHero
                title="Terms of Service"
                subtitle="Enterprise commercial agreement, billing settlement terms, and operational responsibilities governing the PACE WISP platform."
            />

            <div className="max-w-6xl mx-auto px-6 lg:px-12 py-14 sm:py-20 pb-28">
                {/* Document Metadata Strip (No Cards) */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-gray-200 text-xs sm:text-sm text-gray-500">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        <span><strong className="font-semibold text-gray-900">Effective Date:</strong> January 1, 2026</span>
                        <span><strong className="font-semibold text-gray-900">Last Updated:</strong> December 29, 2026</span>
                        <span><strong className="font-semibold text-gray-900">Governing Law:</strong> Republic of Kenya</span>
                    </div>
                    <Link
                        href="/privacy"
                        className="font-medium text-primary hover:text-primary-hover transition-colors"
                    >
                        Read Privacy Policy →
                    </Link>
                </div>

                {/* Editorial Two-Column Layout: Sticky Subject Index + Long-Form Prose */}
                <div className="mt-12 lg:grid lg:grid-cols-[250px_1fr] lg:gap-16 items-start">
                    {/* Subject Index */}
                    <aside className="mb-12 lg:mb-0 lg:sticky lg:top-28">
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-4">
                            Subjects
                        </p>
                        <nav aria-label="Terms of Service Sections" className="border-l border-gray-200 pl-4 space-y-2.5">
                            {sections.map((section) => (
                                <a
                                    key={section.id}
                                    href={`#${section.id}`}
                                    className="block text-xs sm:text-[13px] leading-snug text-gray-600 hover:text-primary transition-colors"
                                >
                                    <span className="font-mono text-gray-400 mr-2">{section.number}</span>
                                    {section.title}
                                </a>
                            ))}
                        </nav>
                    </aside>

                    {/* Main Document Body */}
                    <article className="max-w-3xl">
                        <p className="text-base sm:text-[17px] leading-8 text-gray-700 pb-10">
                            Please read this Terms of Service Agreement carefully before onboarding your network or processing subscriber payments through PACE. This Agreement establishes the commercial pricing, settlement schedule, grace-period policies, security obligations, and legal protections governing our partnership with your ISP.
                        </p>

                        <div className="divide-y divide-gray-200 border-t border-gray-200">
                            {sections.map((section) => (
                                <section
                                    key={section.id}
                                    id={section.id}
                                    className="py-10 scroll-mt-28"
                                >
                                    <div className="flex items-baseline gap-3 mb-5">
                                        <span className="font-mono text-xs font-semibold text-primary">
                                            {section.number}
                                        </span>
                                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-gray-900">
                                            {section.title}
                                        </h2>
                                    </div>

                                    <div className="space-y-4 text-[15px] leading-8 text-gray-700">
                                        {section.paragraphs.map((p, idx) => (
                                            <p key={idx}>{p}</p>
                                        ))}

                                        {section.bullets && (
                                            <ul className="list-disc pl-5 space-y-2.5 pt-2 text-[14.5px] leading-7 text-gray-700 marker:text-primary">
                                                {section.bullets.map((item, idx) => (
                                                    <li key={idx}>{item}</li>
                                                ))}
                                            </ul>
                                        )}

                                        {section.footerNote && (
                                            <p className="pt-2 text-sm leading-7 text-gray-600 italic">
                                                {section.footerNote}
                                            </p>
                                        )}
                                    </div>
                                </section>
                            ))}
                        </div>

                        {/* Footer Navigation Line */}
                        <div className="mt-10 pt-8 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-gray-600">
                            <p>Need a signed Enterprise Service Agreement or custom SLA?</p>
                            <Link
                                href="/support"
                                className="font-semibold text-primary hover:text-primary-hover transition-colors"
                            >
                                Contact PACE Legal &amp; Support →
                            </Link>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    );
}
