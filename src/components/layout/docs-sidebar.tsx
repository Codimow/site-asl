"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { AsciiDivider } from "@/components/ui/ascii-art";

const sidebarItems = [
    {
        title: "Getting Started",
        items: [
            { title: "Introduction", href: "/docs/introduction" },
            { title: "Quick Start", href: "/docs/quick-start" },
        ],
    },
    {
        title: "Core Concepts",
        items: [
            { title: "The Stack", href: "/docs/concepts/stack" },
            { title: "Object Store", href: "/docs/concepts/object-store" },
            { title: "Merging", href: "/docs/concepts/merging" },
        ],
    },
    {
        title: "Reference",
        items: [
            { title: "CLI Commands", href: "/docs/reference/cli" },
            { title: "Configuration", href: "/docs/reference/configuration" },
        ],
    },
    {
        title: "Architecture",
        items: [
            { title: "Overview", href: "/docs/architecture/overview" },
            { title: "Blake3 Hashing", href: "/docs/architecture/hashing" },
        ],
    },
];

export function DocsSidebar() {
    const pathname = usePathname();

    return (
        <div className="w-64 shrink-0 hidden md:block border-r border-neutral-900 bg-black sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
            {/* Header decoration */}
            <div className="px-6 pt-6 pb-2">
                <div className="font-mono text-[10px] text-neutral-700 uppercase tracking-widest mb-2">
                    ┌─ Navigation ─┐
                </div>
            </div>

            <div className="px-6 pb-6 space-y-8">
                {sidebarItems.map((section, idx) => (
                    <div key={section.title}>
                        <h4 className="font-semibold text-xs text-neutral-400 mb-3 uppercase tracking-widest flex items-center gap-2">
                            <span className="text-neutral-700">›</span>
                            {section.title}
                        </h4>
                        <ul className="space-y-1">
                            {section.items.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            "block text-sm transition-all py-1.5 font-mono",
                                            pathname === item.href
                                                ? "text-white bg-neutral-900/50 border-l-2 border-white pl-3 -ml-0.5"
                                                : "text-neutral-600 hover:text-neutral-300 hover:pl-2"
                                        )}
                                    >
                                        {item.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        {idx < sidebarItems.length - 1 && (
                            <div className="mt-6 opacity-30">
                                <AsciiDivider variant="dots" />
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Footer decoration */}
            <div className="px-6 py-4 border-t border-neutral-900">
                <div className="font-mono text-[8px] text-neutral-800 uppercase tracking-widest">
                    └─────────────────┘
                </div>
            </div>
        </div>
    );
}
