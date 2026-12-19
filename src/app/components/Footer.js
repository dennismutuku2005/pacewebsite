import Link from "next/link";
import Image from "next/image";

const linkGroups = [
    {
        title: "Products",
        links: [
            ["Hotspot Billing", "/products"],
            ["PPPoE & Virtual Wallets", "/products"],
            ["Network Monitoring", "/features"],
            ["Pricing Plans", "/pricing"],
        ],
    },
    {
        title: "Company",
        links: [
            ["About us", "/about"],
            ["Apply now", "/apply"],
            ["Careers", "/careers"],
            ["Blog", "/blog"],
        ],
    },
    {
        title: "Support & Legal",
        links: [
            ["Contact support", "/support"],
            ["FAQs", "/faqs"],
            ["Privacy policy", "/privacy"],
            ["Terms of service", "/terms"],
        ],
    },
];

export default function Footer() {
    return (
        <footer className="flex min-h-screen w-full flex-col justify-between border-t border-gray-200 bg-pace-mesh font-inter">
            <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-between px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
                <div className="grid gap-12 border-b border-gray-200 pb-14 md:grid-cols-2 lg:grid-cols-12">
                    <div className="space-y-5 lg:col-span-5">
                        <Link href="/" aria-label="PACE home" className="inline-flex items-center">
                            <Image
                                src="/pace-wisp-icon.png"
                                alt="PACE WISP"
                                width={48}
                                height={48}
                                className="h-12 w-12 rounded-xl object-contain"
                            />
                        </Link>
                        <p className="max-w-md text-sm leading-relaxed text-gray-600 sm:text-base">
                            Unified Hotspot billing, PPPoE virtual wallets, automated M-Pesa STK Push, and real-time MikroTik network management built for growing internet service providers.
                        </p>
                    </div>

                    <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
                        {linkGroups.map((group) => (
                            <div key={group.title}>
                                <h2 className="mb-4 text-sm font-semibold text-gray-900">{group.title}</h2>
                                <ul className="space-y-3.5">
                                    {group.links.map(([label, href]) => (
                                        <li key={label}>
                                            <Link
                                                href={href}
                                                className="inline-flex min-h-8 items-center text-sm text-gray-600 transition-colors hover:text-primary"
                                            >
                                                {label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Large Wordmark Statement */}
                <div className="py-12 sm:py-16">
                    <p className="text-4xl font-bold tracking-tight text-primary/15 sm:text-6xl lg:text-8xl select-none">
                        PACE WISP
                    </p>
                    <p className="mt-3 max-w-xl text-sm text-gray-600 sm:text-base">
                        Automated Hotspot billing, PPPoE virtual wallets, M-Pesa STK &amp; Paybill reconciliation, and MikroTik router management.
                    </p>
                </div>

                <div className="flex flex-col gap-3 border-t border-gray-200 pt-8 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>&copy; {new Date().getFullYear()} PACE WISP. All rights reserved.</p>
                    <p>Engineered for MikroTik Hotspot &amp; PPPoE ISP networks</p>
                </div>
            </div>
        </footer>
    );
}
