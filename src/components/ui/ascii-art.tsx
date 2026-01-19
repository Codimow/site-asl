"use client";

import { useEffect, useState, useMemo } from 'react';
import { cn } from '@/lib/utils';

// Astral logo ASCII art with animation frames
const ASTRAL_LOGO_FRAMES = [
    `
    ╔═══════════════════════════╗
    ║   ▄▀▀▀▄  ▄▀▀▀▄ ▀▀█▀▀     ║
    ║  █     █ █       █       ║
    ║  █▀▀▀▀▀█ ▀▀▀▀▄   █       ║
    ║  █     █ ▄   █   █       ║
    ║  ▀     ▀  ▀▀▀    ▀       ║
    ╠═══════════════════════════╣
    ║  ▀▀█▀▀ █▀▀▄ ▄▀▀▀▄ █      ║
    ║    █   █▄▄▀ █▄▄▄█ █      ║
    ║    █   █ ▀▄ █   █ █▄▄▄   ║
    ╚═══════════════════════════╝
    `,
    `
    ╔═══════════════════════════╗
    ║   ▄▀▀▀▄  ▄▀▀▀▄ ▀▀█▀▀     ║
    ║  █     █ █       █   ·   ║
    ║  █▀▀▀▀▀█ ▀▀▀▀▄   █       ║
    ║  █     █ ▄   █   █   ·   ║
    ║  ▀     ▀  ▀▀▀    ▀       ║
    ╠═══════════════════════════╣
    ║  ▀▀█▀▀ █▀▀▄ ▄▀▀▀▄ █  ·   ║
    ║    █   █▄▄▀ █▄▄▄█ █      ║
    ║    █   █ ▀▄ █   █ █▄▄▄   ║
    ╚═══════════════════════════╝
    `
];

// Decorative patterns
const DECORATIVE_PATTERNS = {
    corner: `
┌──────┐
│ ◇◆◇  │
│ ◆◇◆  │
│ ◇◆◇  │
└──────┘`,
    wave: `
～～～～～～～～～
≈≈≈≈≈≈≈≈≈≈≈≈≈
～～～～～～～～～`,
    circuit: `
┌─┬─┬─┐
├─┼─┼─┤
└─┴─┴─┘`,
    dots: `
· · · · ·
 · · · ·
· · · · ·`,
    matrix: `
█▀▀▀▀▀▀█
█ ▄▀▄  █
█ ▀▄▀  █
█▄▄▄▄▄▄█`,
    star: `
    ·    
   /|\\   
  / | \\  
 /  |  \\ 
·───·───·
 \\  |  / 
  \\ | /  
   \\|/   
    ·    `,
    hexagon: `
  ╱╲  
 ╱  ╲ 
╱    ╲
╲    ╱
 ╲  ╱ 
  ╲╱  `,
    brackets: `
╔══╗
║▓▓║
║▓▓║
╚══╝`,
    lines: `
════════════
────────────
════════════`,
    geometric: `
◢◣ ◢◣ ◢◣
◥◤ ◥◤ ◥◤
◢◣ ◢◣ ◢◣`,
};

// Animated scanner line
const SCANNER_FRAMES = [
    `▓░░░░░░░░░░░░░░░░░░░▒`,
    `░▓░░░░░░░░░░░░░░░░░░▒`,
    `░░▓░░░░░░░░░░░░░░░░░▒`,
    `░░░▓░░░░░░░░░░░░░░░░▒`,
    `░░░░▓░░░░░░░░░░░░░░░▒`,
    `░░░░░▓░░░░░░░░░░░░░░▒`,
    `░░░░░░▓░░░░░░░░░░░░░▒`,
    `░░░░░░░▓░░░░░░░░░░░░▒`,
    `░░░░░░░░▓░░░░░░░░░░░▒`,
    `░░░░░░░░░▓░░░░░░░░░░▒`,
    `░░░░░░░░░░▓░░░░░░░░░▒`,
    `░░░░░░░░░░░▓░░░░░░░░▒`,
    `░░░░░░░░░░░░▓░░░░░░░▒`,
    `░░░░░░░░░░░░░▓░░░░░░▒`,
    `░░░░░░░░░░░░░░▓░░░░░▒`,
    `░░░░░░░░░░░░░░░▓░░░░▒`,
    `░░░░░░░░░░░░░░░░▓░░░▒`,
    `░░░░░░░░░░░░░░░░░▓░░▒`,
    `░░░░░░░░░░░░░░░░░░▓░▒`,
    `░░░░░░░░░░░░░░░░░░░▓▒`,
];

interface AsciiArtProps {
    variant?: 'logo' | 'pattern' | 'scanner' | 'custom';
    pattern?: keyof typeof DECORATIVE_PATTERNS;
    customArt?: string;
    animated?: boolean;
    className?: string;
    speed?: number;
    glitch?: boolean;
}

export function AsciiArt({
    variant = 'logo',
    pattern = 'circuit',
    customArt,
    animated = true,
    className,
    speed = 500,
    glitch = false
}: AsciiArtProps) {
    const [frameIndex, setFrameIndex] = useState(0);
    const [glitchText, setGlitchText] = useState('');

    const frames = useMemo(() => {
        switch (variant) {
            case 'logo':
                return ASTRAL_LOGO_FRAMES;
            case 'scanner':
                return SCANNER_FRAMES;
            case 'pattern':
                return [DECORATIVE_PATTERNS[pattern]];
            case 'custom':
                return [customArt || ''];
            default:
                return ASTRAL_LOGO_FRAMES;
        }
    }, [variant, pattern, customArt]);

    useEffect(() => {
        if (!animated || frames.length <= 1) return;

        const interval = setInterval(() => {
            setFrameIndex(prev => (prev + 1) % frames.length);
        }, speed);

        return () => clearInterval(interval);
    }, [animated, frames.length, speed]);

    useEffect(() => {
        if (!glitch) return;

        const glitchChars = '░▒▓█▄▀■□▪▫';
        const interval = setInterval(() => {
            const currentFrame = frames[frameIndex];
            const glitched = currentFrame
                .split('')
                .map(char => {
                    if (Math.random() < 0.02 && char !== ' ' && char !== '\n') {
                        return glitchChars[Math.floor(Math.random() * glitchChars.length)];
                    }
                    return char;
                })
                .join('');
            setGlitchText(glitched);
        }, 100);

        return () => clearInterval(interval);
    }, [glitch, frames, frameIndex]);

    const displayText = glitch ? glitchText || frames[frameIndex] : frames[frameIndex];

    return (
        <pre
            className={cn(
                "font-mono text-[10px] leading-[12px] text-neutral-500 whitespace-pre select-none",
                className
            )}
        >
            {displayText}
        </pre>
    );
}

// Scanline overlay effect component
export function ScanlineOverlay({ opacity = 0.03 }: { opacity?: number }) {
    return (
        <div
            className="pointer-events-none absolute inset-0 z-50"
            style={{
                background: `repeating-linear-gradient(
                    0deg,
                    rgba(255, 255, 255, ${opacity}) 0px,
                    rgba(255, 255, 255, ${opacity}) 1px,
                    transparent 1px,
                    transparent 2px
                )`
            }}
        />
    );
}

// ASCII divider component
export function AsciiDivider({ variant = 'line' }: { variant?: 'line' | 'dots' | 'wave' | 'geometric' }) {
    const dividers = {
        line: '════════════════════════════════════════════════════════════════════════════════',
        dots: '· · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · · ·',
        wave: '～～～～～～～～～～～～～～～～～～～～～～～～～～～～～～～～～～～～～～～～',
        geometric: '◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣ ◢◣',
    };

    return (
        <div className="overflow-hidden">
            <pre className="font-mono text-[8px] text-neutral-800 whitespace-nowrap overflow-hidden">
                {dividers[variant]}
            </pre>
        </div>
    );
}

// ASCII border component
export function AsciiBorder({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={cn("relative", className)}>
            <div className="absolute -top-2 left-0 right-0 font-mono text-[8px] text-neutral-700 overflow-hidden">
                ┌{'─'.repeat(100)}┐
            </div>
            <div className="absolute -left-2 top-0 bottom-0 font-mono text-[8px] text-neutral-700 flex flex-col justify-between">
                <span>│</span>
                <span>│</span>
                <span>│</span>
            </div>
            <div className="absolute -right-2 top-0 bottom-0 font-mono text-[8px] text-neutral-700 flex flex-col justify-between">
                <span>│</span>
                <span>│</span>
                <span>│</span>
            </div>
            <div className="absolute -bottom-2 left-0 right-0 font-mono text-[8px] text-neutral-700 overflow-hidden">
                └{'─'.repeat(100)}┘
            </div>
            {children}
        </div>
    );
}

// Typing effect ASCII text
export function AsciiTyping({ text, speed = 50, className }: { text: string; speed?: number; className?: string }) {
    const [displayedText, setDisplayedText] = useState('');
    const [cursorVisible, setCursorVisible] = useState(true);

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            if (index < text.length) {
                setDisplayedText(text.slice(0, index + 1));
                index++;
            } else {
                clearInterval(interval);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed]);

    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setCursorVisible(prev => !prev);
        }, 530);

        return () => clearInterval(cursorInterval);
    }, []);

    return (
        <span className={cn("font-mono", className)}>
            {displayedText}
            <span className={cn("transition-opacity", cursorVisible ? "opacity-100" : "opacity-0")}>█</span>
        </span>
    );
}

// Matrix rain effect (simplified)
export function MatrixRain({ className }: { className?: string }) {
    const [columns, setColumns] = useState<string[]>([]);

    useEffect(() => {
        const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        const numCols = 20;

        const interval = setInterval(() => {
            setColumns(
                Array(numCols).fill(null).map(() =>
                    Array(5).fill(null).map(() =>
                        chars[Math.floor(Math.random() * chars.length)]
                    ).join('\n')
                )
            );
        }, 150);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className={cn("flex gap-2 font-mono text-[8px] text-neutral-800 opacity-30", className)}>
            {columns.map((col, i) => (
                <pre key={i} className="whitespace-pre">{col}</pre>
            ))}
        </div>
    );
}
