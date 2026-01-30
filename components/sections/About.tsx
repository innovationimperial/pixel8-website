"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section className="relative py-32 md:py-48 px-6 bg-black text-white overflow-hidden">
            {/* Background Gradient Element */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-sm font-bold tracking-[0.3em] text-white/40 uppercase mb-8 block"
                >
                    The Origin
                </motion.span>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-4xl md:text-7xl font-bold tracking-tighter leading-tight mb-12"
                >
                    WE DIDN'T FIND THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">TRUTH</span>.<br />
                    SO WE BUILT IT.
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="space-y-8 text-lg md:text-xl text-white/70 font-light leading-relaxed max-w-2xl mx-auto"
                >
                    <p>
                        Most headphones color the sound. They boost the bass to hide the mud, or sharpen the highs to fake clarity.
                        That works for the commute. It destroys the mix.
                    </p>
                    <p>
                        The Pixel8 was born from a simple obsession: <strong className="text-white font-medium">Flat response. Zero fatigue. Absolute translation.</strong>
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
