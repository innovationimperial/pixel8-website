"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import About from "./sections/About";
import FeatureSlide from "./sections/FeatureSlide";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";

export default function Overlay() {
    const { scrollYProgress } = useScroll();

    // --- SECTION 1: HERO (0% - 10%) ---
    const heroOpacity = useTransform(scrollYProgress, [0, 0.08, 0.12], [1, 1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.12], [1, 1.1]);
    const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

    // --- SECTION 2: ABOUT BRAND (15% - 25%) ---
    const aboutOpacity = useTransform(scrollYProgress, [0.12, 0.15, 0.23, 0.26], [0, 1, 1, 0]);
    const aboutScale = useTransform(scrollYProgress, [0.12, 0.26], [0.95, 1.05]);

    // --- SECTION 3: FEATURE 1 - INNER WORLD (30% - 42%) ---
    const f1Opacity = useTransform(scrollYProgress, [0.28, 0.32, 0.40, 0.44], [0, 1, 1, 0]);
    const f1X = useTransform(scrollYProgress, [0.28, 0.32], [-50, 0]);

    // --- SECTION 4: FEATURE 2 - MODULAR DURABILITY (46% - 58%) ---
    const f2Opacity = useTransform(scrollYProgress, [0.44, 0.48, 0.56, 0.60], [0, 1, 1, 0]);
    const f2X = useTransform(scrollYProgress, [0.44, 0.48], [50, 0]);

    // --- SECTION 5: FEATURE 3 - CUSTOM IDENTITY (62% - 74%) ---
    const f3Opacity = useTransform(scrollYProgress, [0.60, 0.64, 0.72, 0.76], [0, 1, 1, 0]);
    const f3Scale = useTransform(scrollYProgress, [0.60, 0.64], [0.9, 1]);

    // --- SECTION 6: TESTIMONIALS (78% - 88%) ---
    const testOpacity = useTransform(scrollYProgress, [0.76, 0.80, 0.86, 0.90], [0, 1, 1, 0]);

    // --- SECTION 7: CONTACT FORM (92% - 100%) ---
    const contactOpacity = useTransform(scrollYProgress, [0.90, 0.94], [0, 1]);
    const contactY = useTransform(scrollYProgress, [0.90, 0.94], [50, 0]);

    return (
        <div className="fixed inset-0 z-10 pointer-events-none flex flex-col items-center justify-center">

            {/* 1. HERO */}
            <motion.div
                style={{ opacity: heroOpacity, scale: heroScale }}
                className="text-center absolute inset-0 flex flex-col items-center justify-center"
            >
                <h1 className="text-[12vw] leading-none font-bold tracking-tighter mix-blend-difference text-white">
                    PIXEL8.
                </h1>
                <p className="mt-4 text-xl md:text-2xl text-white/70 font-light tracking-wide">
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

            {/* 2. ABOUT BRAND */}
            <About opacity={aboutOpacity} scale={aboutScale} />

            {/* 3. FEATURE 1: INNER WORLD */}
            <FeatureSlide
                opacity={f1Opacity}
                x={f1X}
                align="left"
                title={
                    <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6">
                        ENGINEERED<br />PRECISION.
                    </h2>
                }
                description="Custom 50mm high-fidelity drivers designed for flat-response studio accuracy. Hear the truth, not the hype."
            />

            {/* 4. FEATURE 2: MODULAR DURABILITY */}
            <FeatureSlide
                opacity={f2Opacity}
                x={f2X}
                align="right"
                title={
                    <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6">
                        BUILT FOR<br />THE BOOTH.
                    </h2>
                }
                description="Modular architecture with sweat-resistant memory foam and unbreakable spring-steel hinges. Ready for the 12-hour set."
            />

            {/* 5. FEATURE 3: CUSTOM IDENTITY */}
            <FeatureSlide
                opacity={f3Opacity}
                scale={f3Scale}
                align="center"
                title={
                    <h2 className="text-7xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 mb-8">
                        YOUR<br />SIGNATURE.
                    </h2>
                }
                description="Interchangeable plates and engraving. Your gear, your identity."
            />

            {/* 6. TESTIMONIALS */}
            <Testimonials opacity={testOpacity} />

            {/* 7. CONTACT */}
            <Contact opacity={contactOpacity} y={contactY} />

        </div>
    );
}
