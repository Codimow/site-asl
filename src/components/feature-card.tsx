"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="group relative p-6 border border-neutral-900 bg-black/50 hover:bg-neutral-950 transition-all duration-300 overflow-hidden hover-glow"
        >
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-neutral-800 group-hover:border-white transition-colors duration-300" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-neutral-800 group-hover:border-white transition-colors duration-300" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-neutral-800 group-hover:border-white transition-colors duration-300" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-neutral-800 group-hover:border-white transition-colors duration-300" />

            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Animated border glow on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </div>

            <div className="relative z-10">
                {/* Icon container */}
                <div className="w-12 h-12 mb-5 flex items-center justify-center border border-neutral-800 bg-black group-hover:border-neutral-600 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-neutral-600 group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Title with decorative element */}
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-neutral-800 font-mono text-xs group-hover:text-neutral-600 transition-colors">›</span>
                    <h3 className="text-lg font-bold text-white tracking-tight">{title}</h3>
                </div>

                {/* Description */}
                <p className="text-neutral-500 text-sm leading-relaxed group-hover:text-neutral-400 transition-colors">
                    {description}
                </p>

                {/* Bottom accent line */}
                <div className="mt-5 h-px w-0 bg-white/30 group-hover:w-full transition-all duration-500" />
            </div>
        </motion.div>
    );
}
