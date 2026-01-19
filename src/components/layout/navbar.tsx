"use client";

import Link from "next/link";
import { Github, Menu, X } from "lucide-react";
import { useState } from "react";
import { GlitchText } from "@/components/ui/glitch-text";

export function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/" className="group flex items-center gap-2">
                        <span className="text-xl font-bold tracking-tighter text-white group-hover:text-neutral-400 transition-colors">
                            <GlitchText text="ASTRAL_" intensity="low" />
                        </span>
                    </Link>
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-500">
                        <Link href="/docs" className="hover:text-white transition-colors uppercase tracking-wider text-xs">
                            Docs
                        </Link>
                        <Link href="/concepts" className="hover:text-white transition-colors uppercase tracking-wider text-xs">
                            Concepts
                        </Link>
                        <Link href="/blog" className="hover:text-white transition-colors uppercase tracking-wider text-xs">
                            Blog
                        </Link>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <Link
                        href="https://github.com/codimo/astral"
                        target="_blank"
                        className="p-2 text-neutral-500 hover:text-white transition-colors"
                    >
                        <Github className="w-5 h-5" />
                    </Link>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden p-2 text-neutral-500 hover:text-white transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-neutral-900 bg-black">
                    <div className="px-6 py-4 space-y-3">
                        <Link
                            href="/docs"
                            className="block text-sm text-neutral-500 hover:text-white transition-colors uppercase tracking-wider"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Documentation
                        </Link>
                        <Link
                            href="/concepts"
                            className="block text-sm text-neutral-500 hover:text-white transition-colors uppercase tracking-wider"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Concepts
                        </Link>
                        <Link
                            href="/blog"
                            className="block text-sm text-neutral-500 hover:text-white transition-colors uppercase tracking-wider"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Blog
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
