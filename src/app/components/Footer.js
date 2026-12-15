import Link from "next/link";
import Image from "next/image";

const linkGroups = [
    {
        title: "Products",
        links: [
            ["Hotspot Billing", "/products"],
            ["PPPoE Management", "/products"],
            ["Network Monitoring", "/features"],
            ["Customer Portal", "/products"],
        ],
    },
    {
        title: "Company",
        links: [
            ["About us", "/about"],
            ["Careers", "/careers"],
            ["Blog", "/blog"],
            ["Contact support", "/support"],
        ],
    },
    {
        title: "Legal",
        links: [
            ["Privacy policy", "/privacy"],
            ["Terms of service", "/terms"],
            ["FAQs", "/faqs"],
        ],
    },
];

export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white font-inter">
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-14">
                <div className="grid gap-10 border-b border-gray-200 pb-10 md:grid-cols-2 lg:grid-cols-5">
                    <div className="space-y-4 lg:col-span-2">
                        <Link href="/" aria-label="PACE home" className="inline-flex items-center">
                            <Image
                                src="/pace-wisp-wordmark.png"
                                alt="PACE WISP"
                                width={132}
                                height={64}
                                className="h-10 w-auto object-contain"
                            />
                        </Link>
                        <p className="max-w-sm text-sm leading-relaxed text-gray-600">
                            Billing, subscriber management, and MikroTik network automation for internet service providers.
                        </p>
                    </div>

                    {linkGroups.map((group) => (
                        <div key={group.title}>
                            <h2 className="mb-4 text-sm font-semibold text-gray-900">{group.title}</h2>
                            <ul className="space-y-3">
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

                <div className="flex flex-col gap-3 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>&copy; {new Date().getFullYear()} PACE. All rights reserved.</p>
                    <p>Engineered for MikroTik ISP networks</p>
                </div>
            </div>
        </footer>
    );
}
