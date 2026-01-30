"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

interface OverlayProps {
    containerRef: React.RefObject<HTMLElement>;
}

export default function Overlay({ containerRef }: OverlayProps) {
    // Track scroll within the Hero Container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // --- HERO FADE OUT ---
    // Fade out elements as we scroll deep into the animation/hero
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 0.95], [1, 1, 0.5, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
    const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center z-10">
            <motion.div
                style={{ opacity, scale }}
                className="text-center flex flex-col items-center justify-center p-4"
            >
                <h1 className="text-[15vw] md:text-[12vw] leading-none font-bold tracking-tighter mix-blend-difference text-white">
                    PIXEL8.
                </h1>
                <p className="mt-4 text-xl md:text-2xl text-white/70 font-light tracking-wide max-w-lg">
                    The New Standard for the Sonic Architect.
                </p>

                <motion.div
                    style={{ opacity: scrollIndicatorOpacity }}
                    className="absolute bottom-12 flex flex-col items-center gap-2"
                >
                    <span className="text-xs uppercase tracking-widest text-white/50">Scroll to Explore</span>
                    <ArrowDown className="w-4 h-4 text-white/50 animate-bounce" />
                </motion.div>
            </motion.div>
        </div>
    );
}
