"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

interface DecryptedTextProps {
    text: string;
    speed?: number;
    maxIterations?: number;
    sequential?: boolean;
    revealDirection?: "start" | "end" | "center";
    useOriginalCharsOnly?: boolean;
    characters?: string;
    className?: string;
    parentClassName?: string;
    animateOn?: "view" | "hover";
    [key: string]: any;
}

export default function DecryptedText({
    text,
    speed = 50,
    maxIterations = 10,
    sequential = false,
    revealDirection = "start",
    useOriginalCharsOnly = false,
    characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+-=[]{}|;:,.<>/?",
    className = "",
    parentClassName = "",
    animateOn = "hover",
    ...props
}: DecryptedTextProps) {
    const [displayText, setDisplayText] = useState(text);
    const [isHovering, setIsHovering] = useState(false);
    const [isScrambling, setIsScrambling] = useState(false);
    const revealedIndices = useRef(new Set<number>());
    const iterationCount = useRef(0);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isHovering || animateOn === "view") {
            setIsScrambling(true);
            interval = setInterval(() => {
                setDisplayText((prevText) => {
                    return text
                        .split("")
                        .map((char, i) => {
                            if (char === " ") return " ";
                            if (revealedIndices.current.has(i) || iterationCount.current >= maxIterations) {
                                return char;
                            }
                            return characters[Math.floor(Math.random() * characters.length)];
                        })
                        .join("");
                });

                iterationCount.current += 1;

                if (iterationCount.current >= maxIterations) {
                    setIsScrambling(false);
                    clearInterval(interval);
                    setDisplayText(text);
                }

            }, speed);
        } else {
            setDisplayText(text);
            revealedIndices.current.clear();
            iterationCount.current = 0;
        }

        return () => clearInterval(interval);
    }, [
        isHovering,
        text,
        speed,
        maxIterations,
        sequential,
        revealDirection,
        useOriginalCharsOnly,
        characters,
        animateOn
    ]);

    return (
        <span
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            className={parentClassName}
            {...props}
        >
            <span className={className}>{displayText}</span>
        </span>
    );
}
