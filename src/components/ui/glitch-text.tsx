"use client";

import { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';

interface GlitchTextProps {
    text: string;
    className?: string;
    intensity?: 'low' | 'medium' | 'high';
    continuous?: boolean;
}

export function GlitchText({ text, className, intensity = 'low', continuous = false }: GlitchTextProps) {
    const [glitchedText, setGlitchedText] = useState(text);
    const [isGlitching, setIsGlitching] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`░▒▓█▄▀';

    const intensitySettings = {
        low: { probability: 0.05, duration: 100, frequency: 3000 },
        medium: { probability: 0.1, duration: 150, frequency: 2000 },
        high: { probability: 0.2, duration: 200, frequency: 1000 },
    };

    const settings = intensitySettings[intensity];

    const glitchify = (str: string) => {
        return str.split('').map(char => {
            if (char === ' ' || char === '\n') return char;
            return Math.random() < settings.probability
                ? glitchChars[Math.floor(Math.random() * glitchChars.length)]
                : char;
        }).join('');
    };

    useEffect(() => {
        if (continuous) {
            intervalRef.current = setInterval(() => {
                setIsGlitching(true);

                const glitchInterval = setInterval(() => {
                    setGlitchedText(glitchify(text));
                }, 50);

                setTimeout(() => {
                    clearInterval(glitchInterval);
                    setGlitchedText(text);
                    setIsGlitching(false);
                }, settings.duration);
            }, settings.frequency);

            return () => {
                if (intervalRef.current) clearInterval(intervalRef.current);
            };
        }
    }, [text, continuous, settings.duration, settings.frequency]);

    const handleMouseEnter = () => {
        if (!continuous) {
            setIsGlitching(true);
            const interval = setInterval(() => {
                setGlitchedText(glitchify(text));
            }, 50);

            setTimeout(() => {
                clearInterval(interval);
                setGlitchedText(text);
                setIsGlitching(false);
            }, 300);
        }
    };

    return (
        <span
            className={cn(
                "relative inline-block transition-all",
                isGlitching && "text-neutral-400",
                className
            )}
            onMouseEnter={handleMouseEnter}
        >
            {continuous ? glitchedText : (isGlitching ? glitchedText : text)}

            {/* Glitch layers */}
            {isGlitching && (
                <>
                    <span
                        className="absolute top-0 left-0 opacity-50 text-neutral-600"
                        style={{
                            transform: 'translate(-2px, 1px)',
                            clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)'
                        }}
                    >
                        {glitchedText}
                    </span>
                    <span
                        className="absolute top-0 left-0 opacity-50 text-neutral-700"
                        style={{
                            transform: 'translate(2px, -1px)',
                            clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)'
                        }}
                    >
                        {glitchedText}
                    </span>
                </>
            )}
        </span>
    );
}
