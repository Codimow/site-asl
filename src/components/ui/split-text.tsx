"use client";

import { motion } from "framer-motion";

interface SplitTextProps {
    text: string;
    className?: string;
    delay?: number;
    animationFrom?: { opacity: number; transform: string };
    animationTo?: { opacity: number; transform: string };
    threshold?: number;
    rootMargin?: string;
    textAlign?: "left" | "right" | "center" | "justify" | "start" | "end";
    onLetterAnimationComplete?: () => void;
}

export default function SplitText({
    text = "",
    className = "",
    delay = 50,
    animationFrom = { opacity: 0, transform: "translate3d(0,40px,0)" },
    animationTo = { opacity: 1, transform: "translate3d(0,0,0)" },
    threshold = 0.1,
    rootMargin = "-100px",
    textAlign = "center",
    onLetterAnimationComplete,
}: SplitTextProps) {
    const words = text.split(" ").map((word) => word.split(""));
    const letters = text.split("");

    return (
        <div className={className} style={{ textAlign }}>
            {words.map((word, wordIndex) => (
                <span
                    key={wordIndex}
                    style={{ display: "inline-block", whiteSpace: "nowrap" }}
                >
                    {word.map((letter, letterIndex) => {
                        const index =
                            words
                                .slice(0, wordIndex)
                                .reduce((acc, w) => acc + w.length, 0) + letterIndex;

                        return (
                            <motion.span
                                key={index}
                                initial={animationFrom}
                                whileInView={animationTo}
                                viewport={{ once: true, amount: threshold, margin: rootMargin }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * (delay / 1000),
                                    ease: "easeOut",
                                }}
                                className="inline-block"
                                onAnimationComplete={onLetterAnimationComplete}
                            >
                                {letter}
                            </motion.span>
                        );
                    })}
                    <span style={{ display: "inline-block" }}>&nbsp;</span>
                </span>
            ))}
        </div>
    );
}
