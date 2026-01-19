"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

interface TerminalBlockProps {
    command?: string;
    output?: string;
    title?: string;
}

export function TerminalBlock({ command = "asl save", output = "", title = "sh" }: TerminalBlockProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-lg overflow-hidden bg-black border border-neutral-800 font-mono text-sm relative group"
        >
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-neutral-700" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-neutral-700" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-neutral-700" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-neutral-700" />

            {/* Header bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-neutral-950 border-b border-neutral-800">
                <div className="flex gap-1.5 opacity-50">
                    <div className="w-2 h-2 bg-neutral-700" />
                    <div className="w-2 h-2 bg-neutral-700" />
                    <div className="w-2 h-2 bg-neutral-700" />
                </div>
                <div className="ml-auto text-[10px] text-neutral-600 flex items-center gap-1.5 uppercase tracking-widest">
                    <Terminal size={10} />
                    <span>{title}</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-2 text-neutral-300">
                <div className="flex gap-2">
                    <span className="text-neutral-600 select-none">$</span>
                    <span className="text-white font-medium">{command}</span>
                    <span className="animate-pulse text-white">▋</span>
                </div>
                {output && (
                    <div className="text-neutral-500 whitespace-pre-wrap mt-2 pl-4 border-l border-neutral-900">
                        {output}
                    </div>
                )}
            </div>

            {/* Scanline effect */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.02]"
                style={{
                    background: 'repeating-linear-gradient(0deg, transparent 0px, transparent 1px, rgba(255,255,255,0.03) 1px, rgba(255,255,255,0.03) 2px)'
                }}
            />

            {/* Glow on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-t from-white/[0.02] to-transparent" />
        </motion.div>
    );
}
