"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
}

export function Button({
    className,
    variant = "primary",
    size = "md",
    children,
    ...props
}: ButtonProps) {
    const variants = {
        // Primary: White background, black text
        primary: "bg-white text-black hover:bg-neutral-200 border border-transparent font-medium",
        // Secondary: Dark gray background, white text
        secondary: "bg-neutral-900 text-white hover:bg-neutral-800 border border-neutral-800",
        // Outline: Transparent background, white border
        outline: "bg-transparent text-white border border-neutral-700 hover:bg-neutral-900 hover:border-neutral-500",
        // Ghost: Transparent, hover effect only
        ghost: "bg-transparent text-neutral-400 hover:text-white hover:bg-white/10",
    };

    const sizes = {
        sm: "px-3 py-1.5 text-xs",
        md: "px-5 py-2 text-sm",
        lg: "px-8 py-3 text-base",
    };

    return (
        <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "inline-flex items-center justify-center rounded-md transition-all focus:outline-none focus:ring-2 focus:ring-white/20 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
}
