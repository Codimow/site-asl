"use client";

import { cn } from '@/lib/utils';

interface NoiseOverlayProps {
    opacity?: number;
    className?: string;
    animated?: boolean;
}

export function NoiseOverlay({ opacity = 0.05, className, animated = true }: NoiseOverlayProps) {
    return (
        <div
            className={cn(
                "pointer-events-none absolute inset-0 z-[100]",
                animated && "animate-[grain_8s_steps(10)_infinite]",
                className
            )}
            style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                opacity,
            }}
        />
    );
}

// Vignette effect
export function VignetteOverlay({ intensity = 0.4, className }: { intensity?: number; className?: string }) {
    return (
        <div
            className={cn("pointer-events-none absolute inset-0 z-[99]", className)}
            style={{
                background: `radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, ${intensity}) 100%)`,
            }}
        />
    );
}

// CRT screen effect
export function CRTEffect({ className }: { className?: string }) {
    return (
        <>
            {/* Scanlines */}
            <div
                className={cn("pointer-events-none absolute inset-0 z-[100]", className)}
                style={{
                    background: `repeating-linear-gradient(
                        0deg,
                        rgba(0, 0, 0, 0.15) 0px,
                        rgba(0, 0, 0, 0.15) 1px,
                        transparent 1px,
                        transparent 2px
                    )`,
                }}
            />
            {/* Screen flicker simulation */}
            <div
                className={cn(
                    "pointer-events-none absolute inset-0 z-[99] opacity-[0.02] animate-[flicker_0.15s_infinite]",
                    className
                )}
                style={{
                    background: 'linear-gradient(rgba(255,255,255,0.1) 0%, transparent 100%)',
                }}
            />
        </>
    );
}

// Grid overlay
export function GridOverlay({
    size = 40,
    color = 'rgba(255,255,255,0.03)',
    className
}: {
    size?: number;
    color?: string;
    className?: string;
}) {
    return (
        <div
            className={cn("pointer-events-none absolute inset-0", className)}
            style={{
                backgroundImage: `
                    linear-gradient(${color} 1px, transparent 1px),
                    linear-gradient(90deg, ${color} 1px, transparent 1px)
                `,
                backgroundSize: `${size}px ${size}px`,
            }}
        />
    );
}
