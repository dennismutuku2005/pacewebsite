"use client";
import React from 'react';
import Link from 'next/link';
import PageHero from "../components/PageHero";

const sections = [
    {
        id: "scope",
        number: "01",
        title: "Scope, Applicability & Definitions",
        paragraphs: [
            "This Privacy Policy governs the collection, processing, storage, disclosure, and protection of personal and operational data by PACE WISP Technologies (\"PACE\", \"we\", \"our\", or \"us\") across our cloud billing platform, administrative portals, captive hotspot interfaces, MikroTik synchronization services, and associated application programming interfaces (collectively, the \"Services\").",
            "This Policy applies to all Internet Service Providers, Wireless Internet Service Providers (WISPs), network operators, corporate administrators, and authorized staff members (\"Customers\" or \"ISPs\") who register for or operate on PACE, as well as to the technical processing of end-user subscriber records routed through the Services on behalf of those Customers.",
            "All processing activities conducted by PACE are structured to align with the Data Protection Act, No. 24 of 2019 of the Republic of Kenya (the \"Kenya DPA\"), the Data Protection (General) Regulations, 2021, and internationally recognized information security principles."
        ],
        bullets: [
            "\"Data Controller\" means the ISP or network operator that determines the purpose and means of processing end-subscriber personal data.",
            "\"Data Processor\" means PACE when processing subscriber, session, or transaction records strictly on the documented instructions of an ISP.",
            "\"Subscriber\" means any end-user purchasing hotspot access, vouchers, or PPPoE broadband services from an ISP operating on PACE."
        ]
    },
    {
        id: "data-collected",
        number: "02",
        title: "Categories of Personal & Operational Data Collected",
        paragraphs: [
            "PACE collects only the categories of data strictly necessary to provision network access, reconcile payments, maintain billing ledgers, and safeguard platform integrity. We do not collect sensitive personal data such as biometric identifiers, health records, or political affiliations.",
            "Depending on how you interact with the platform, the data processed falls into four distinct operational categories:"
        ],
        bullets: [
            "ISP Account & Administrative Data: Business entity name, customer ID, account handle, physical location, authorized administrator names, email addresses, mobile phone numbers, hashed login credentials, role-based access policies (RBAC), and one-time password (OTP) verification logs.",
            "Network & Infrastructure Telemetry: MikroTik router hostnames, VPN/WireGuard or public IP addresses, API ports, encrypted RouterOS API credentials, interface profiles, DHCP/IP conflict scan outputs, CPU load, uptime metrics, and captive portal theme configurations.",
            "Subscriber & Session Records: End-user mobile phone numbers (normalized to E.164 / 254 format), device MAC addresses, active session start and expiry timestamps, selected hotspot or PPPoE plans, voucher redemption codes, shared-device slot counts, and virtual wallet balances.",
            "Payment & Reconciliation Data: Safaricom M-Pesa STK Push checkout and merchant request identifiers, M-Pesa receipt numbers, transaction amounts, Paybill or Till account references, callback result codes, billing cycle earnings totals, and ISP settlement invoices."
        ]
    },
    {
        id: "lawful-basis",
        number: "03",
        title: "Lawful Basis & Purpose of Processing",
        paragraphs: [
            "Every data element processed within PACE is tied to a documented lawful basis and specific operational purpose. We do not engage in secondary profiling, behavioral advertising, or unrelated commercial exploitation of network traffic or subscriber histories.",
            "Specifically, PACE processes data for the following strictly bounded purposes:"
        ],
        bullets: [
            "Contractual Performance: Authenticating hotspot and PPPoE sessions on MikroTik routers, reconciling M-Pesa payments in real time, generating 2.7% cycle settlement invoices, and managing subscriber virtual wallets.",
            "Network Integrity & Fraud Prevention: Detecting duplicate payments, enforcing device-slot limits, blocking abusive or blacklisted phone numbers, scanning for DHCP/IP conflicts, and maintaining immutable audit logs of administrative actions.",
            "Statutory & Financial Compliance: Preserving payment receipts, invoice ledgers, and reconciliation logs required under Kenyan tax, accounting, and telecommunications regulations.",
            "Service Communications & Support: Delivering automated payment confirmations, billing cycle reminders (5 days, 3 days, due date, and grace-period alerts), system health notifications, and technical support."
        ]
    },
    {
        id: "controller-processor",
        number: "04",
        title: "Data Controller & Data Processor Allocation",
        paragraphs: [
            "With respect to your ISP account registration, administrative users, and your commercial billing relationship with PACE, PACE acts as the Data Controller.",
            "With respect to all end-subscriber records, hotspot connection logs, voucher usage, PPPoE accounts, and customer payment histories stored in your isolated tenant database, you (the ISP) remain the sole Data Controller, and PACE acts strictly as a Data Processor.",
            "PACE shall never sell, rent, lease, aggregate for third-party marketing, or cross-pollinate your subscriber database with any competing ISP or external commercial entity. Your customer list and revenue history belong exclusively to your organization."
        ]
    },
    {
        id: "integrations",
        number: "05",
        title: "Third-Party Infrastructure & Payment Integrations",
        paragraphs: [
            "Delivering automated ISP billing requires controlled technical interoperability with external telecommunications and infrastructure providers. Data transmitted to third-party systems is minimized to the exact payload required to complete the requested operation.",
            "By configuring and enabling these integrations within your workspace, you authorize PACE to exchange operational payloads with the following categories of providers:"
        ],
        bullets: [
            "Safaricom M-Pesa (Daraja API): Transmits customer MSISDN, payment amount, Paybill/Till shortcode, and account reference to initiate Lipa Na M-Pesa STK Push prompts and receive asynchronous payment confirmation callbacks.",
            "MikroTik RouterOS Hardware: Communicates directly with your designated routers via RouterOS API or TLS to create, update, reconnect, or remove hotspot users, PPPoE secrets, and queue profiles.",
            "Messaging & Alert Gateways: Dispatches transactional SMS, OTP verification codes, and WhatsApp operational alerts through configured messaging providers solely as triggered by your portal settings.",
            "Cloud Hosting Sub-Processors: Runs isolated databases and application servers on enterprise cloud infrastructure governed by industry-standard physical, network, and logical security certifications."
        ]
    },
    {
        id: "security",
        number: "06",
        title: "Information Security & Cryptographic Controls",
        paragraphs: [
            "PACE maintains a defense-in-depth security posture designed to protect multi-tenant ISP environments against unauthorized access, alteration, disclosure, or destruction.",
            "Each ISP operates within a dedicated tenant database architecture to enforce logical data isolation. Administrative access is governed by signed JWT session tokens, idle session timeouts, granular staff RBAC policies, and OTP verification for sensitive operations.",
            "All web portal traffic and external API communications are encrypted in transit using TLS/HTTPS. Administrative passwords are stored using one-way cryptographic hashing, and sensitive integration secrets are restricted to server-side execution environments.",
            "Security is a shared responsibility: Customers remain responsible for securing their physical MikroTik routers, enforcing strict firewall rules on RouterOS API ports (8728/8729), rotating compromised credentials promptly, and limiting staff permissions to least-privilege roles."
        ]
    },
    {
        id: "retention",
        number: "07",
        title: "Data Retention, Archiving & Deletion",
        paragraphs: [
            "We retain personal and operational data only for as long as necessary to fulfill the operational, contractual, and statutory purposes described in this Policy.",
            "Active subscriber session records, hotspot logs, and router diagnostics are retained in your tenant database to support customer troubleshooting, seamless device reconnection, and historical revenue analytics. You may purge expired vouchers or manage operational records directly from your dashboard tools.",
            "Financial ledgers, M-Pesa transaction references, and cycle settlement invoices are retained for a minimum of seven (7) years where required to comply with Kenya Revenue Authority (KRA) tax audit and statutory accounting obligations.",
            "Upon formal account termination and settlement of outstanding balances, PACE provides a reasonable data-export window before permanently purging or anonymizing active tenant databases in accordance with our decommissioning schedule."
        ]
    },
    {
        id: "rights",
        number: "08",
        title: "Data Subject Rights Under the Kenya DPA",
        paragraphs: [
            "Under the Kenya Data Protection Act, 2019, individuals whose personal data is processed have enforceable statutory rights. PACE supports both our direct ISP account holders and, on behalf of ISPs, their end-subscribers in exercising these rights:"
        ],
        bullets: [
            "Right to Be Informed & Right of Access: Request confirmation of whether personal data is being processed and obtain a structured copy of that data.",
            "Right to Rectification: Request prompt correction of inaccurate, outdated, or incomplete personal or billing information.",
            "Right to Erasure: Request deletion of personal data where it is no longer necessary for the purpose collected, subject to mandatory statutory financial retention.",
            "Right to Restriction & Objection: Request temporary restriction of processing or object to processing based on legitimate interests.",
            "Right to Data Portability: Receive structured, machine-readable exports of account and ledger records."
        ],
        footerNote: "End-subscribers seeking to exercise their rights regarding hotspot or PPPoE records should contact their respective ISP directly as the Data Controller; PACE will promptly assist the ISP in fulfilling verified requests."
    },
    {
        id: "cross-border",
        number: "09",
        title: "Cross-Border Data Transfers",
        paragraphs: [
            "To guarantee high availability, low latency, and redundant disaster recovery, PACE may host application servers or encrypted database backups in reputable international data centers located outside the Republic of Kenya.",
            "Where any cross-border transfer of personal data occurs, PACE ensures compliance with Section 48 of the Kenya Data Protection Act by implementing appropriate contractual, technical, and organizational safeguards—including encryption in transit and at rest—ensuring an equivalent level of data protection."
        ]
    },
    {
        id: "breach",
        number: "10",
        title: "Security Incident & Breach Notification",
        paragraphs: [
            "PACE maintains continuous monitoring and logging to detect anomalous access patterns, unauthorized API calls, and infrastructure faults.",
            "In the event of a confirmed personal data breach affecting a Customer's tenant environment, PACE will initiate immediate containment and forensic investigation, notify the affected ISP without undue delay (and within 72 hours of confirmation where feasible), and provide reasonable technical documentation required to support any mandatory notification to the Office of the Data Protection Commissioner (ODPC) or affected subscribers."
        ]
    },
    {
        id: "cookies",
        number: "11",
        title: "Cookies, Local Storage & Captive Session State",
        paragraphs: [
            "Our administrative portals and captive login pages use strictly necessary browser storage mechanisms (including session storage, local storage, and authentication tokens) to maintain signed-in sessions, remember light/dark theme preferences, prevent duplicate reminder popups during an active session, and preserve subscriber device MAC binding during M-Pesa checkout.",
            "We do not deploy invasive third-party advertising trackers or cross-site behavioral cookies across ISP admin dashboards or subscriber captive portals."
        ]
    },
    {
        id: "amendments",
        number: "12",
        title: "Policy Amendments & Compliance Contact",
        paragraphs: [
            "PACE may periodically revise this Privacy Policy to reflect enhancements in platform architecture, new payment integrations, or updates to Kenyan data protection regulations. The \"Last Updated\" date at the top of this page indicates the most recent revision.",
            "Material changes that substantially affect how we handle Customer or subscriber data will be communicated via your administrative dashboard or registered account email prior to taking effect. Continued use of the Services following the effective date constitutes acknowledgement of the revised Policy.",
            "For privacy inquiries, Data Processing Addendum (DPA) requests, or compliance escalations, please reach our compliance team via our Support portal or registered corporate contact channels."
        ]
    }
];

export default function Privacy() {
    return (
        <div className="min-h-screen bg-white text-gray-800 font-inter">
            <PageHero
                title="Privacy Policy"
                subtitle="Enterprise data governance, security architecture, and compliance commitments for PACE WISP operators and subscribers."
            />

            <div className="max-w-6xl mx-auto px-6 lg:px-12 py-14 sm:py-20 pb-28">
                {/* Document Metadata Strip (No Cards) */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-gray-200 text-xs sm:text-sm text-gray-500">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        <span><strong className="font-semibold text-gray-900">Effective Date:</strong> January 1, 2026</span>
                        <span><strong className="font-semibold text-gray-900">Last Updated:</strong> December 29, 2026</span>
                        <span><strong className="font-semibold text-gray-900">Jurisdiction:</strong> Republic of Kenya (DPA 2019)</span>
                    </div>
                    <Link
                        href="/terms"
                        className="font-medium text-primary hover:text-primary-hover transition-colors"
                    >
                        Read Terms of Service →
                    </Link>
                </div>

                {/* Editorial Two-Column Layout: Sticky Subject Index + Long-Form Prose */}
                <div className="mt-12 lg:grid lg:grid-cols-[250px_1fr] lg:gap-16 items-start">
                    {/* Subject Index */}
                    <aside className="mb-12 lg:mb-0 lg:sticky lg:top-28">
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-4">
                            Subjects
                        </p>
                        <nav aria-label="Privacy Policy Sections" className="border-l border-gray-200 pl-4 space-y-2.5">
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
                            PACE WISP Technologies is committed to upholding the highest standards of data stewardship for Internet Service Providers across Kenya and East Africa. Because our software orchestrates live telecommunications networks and real-time mobile money reconciliation, we treat privacy, tenant isolation, and cryptographic security as foundational engineering obligations rather than afterthoughts.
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
                            <p>Questions regarding data protection or compliance documentation?</p>
                            <Link
                                href="/support"
                                className="font-semibold text-primary hover:text-primary-hover transition-colors"
                            >
                                Contact PACE Compliance &amp; Support →
                            </Link>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    );
}
