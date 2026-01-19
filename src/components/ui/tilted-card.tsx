"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "framer-motion";

interface TiltedCardProps {
    imageSrc: string;
    altText: string;
    caption: string;
    containerHeight?: string;
    containerWidth?: string;
    imageHeight?: string;
    imageWidth?: string;
    rotateAmplitude?: number;
    scaleOnHover?: number;
    showMobileWarning?: boolean;
    showTooltip?: boolean;
    displayOverlayContent?: boolean;
    overlayContent?: React.ReactNode;
}

export default function TiltedCard({
    imageSrc,
    altText = "Tilted card image",
    caption,
    containerHeight = "300px",
    containerWidth = "100%",
    imageHeight = "300px",
    imageWidth = "300px",
    rotateAmplitude = 12,
    scaleOnHover = 1.1,
    showMobileWarning = true,
    showTooltip = true,
    displayOverlayContent = false,
    overlayContent = null,
}: TiltedCardProps) {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useSpring(useTransform(y, [-100, 100], [rotateAmplitude, -rotateAmplitude]), {
        stiffness: 250,
        damping: 30,
    });
    const rotateY = useSpring(useTransform(x, [-100, 100], [-rotateAmplitude, rotateAmplitude]), {
        stiffness: 250,
        damping: 30,
    });

    const scale = useSpring(1, {
        stiffness: 250,
        damping: 30,
    });

    function handleMouse(e: React.MouseEvent<HTMLDivElement>) {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const offsetX = e.clientX - rect.left - rect.width / 2;
        const offsetY = e.clientY - rect.top - rect.height / 2;

        const rotationX = (offsetY / (rect.height / 2)) * -rotateAmplitude;
        const rotationY = (offsetX / (rect.width / 2)) * rotateAmplitude;

        rotateX.set(rotationX);
        rotateY.set(rotationY);

        x.set(offsetX);
        y.set(offsetY);
    }

    function handleMouseEnter() {
        scale.set(scaleOnHover);
    }

    function handleMouseLeave() {
        scale.set(1);
        rotateX.set(0);
        rotateY.set(0);
        x.set(0);
        y.set(0);
    }

    return (
        <figure
            ref={ref}
            className="relative w-full h-full flex flex-col items-center justify-center perspective-[800px]"
            style={{
                height: containerHeight,
                width: containerWidth,
            }}
            onMouseMove={handleMouse}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <motion.div
                className="relative overflow-hidden border border-neutral-800 bg-neutral-900"
                style={{
                    width: imageWidth,
                    height: imageHeight,
                    rotateX,
                    rotateY,
                    scale,
                    transformStyle: "preserve-3d",
                }}
            >
                <motion.img
                    src={imageSrc}
                    alt={altText}
                    className="absolute top-0 left-0 object-cover w-full h-full opacity-80 mix-blend-screen filter grayscale contrast-125"
                />

                {displayOverlayContent && overlayContent && (
                    <div className="absolute top-0 left-0 z-[2] w-full h-full">
                        {overlayContent}
                    </div>
                )}
            </motion.div>

            {showTooltip && (
                <motion.figcaption
                    className="pointer-events-none absolute left-0 top-0 rounded-[4px] bg-white px-[10px] py-[4px] text-[10px] text-[#2d2d2d] opacity-0 z-[3]"
                    style={{
                        x,
                        y,
                        opacity: useTransform(scale, [1, 1.1], [0, 1]),
                        rotateX,
                        rotateY,
                        scale,
                    }}
                >
                    {caption}
                </motion.figcaption>
            )}
        </figure>
    );
}
