"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function Contact() {
    return (
        <section className="py-32 px-6 bg-black text-white relative border-t border-white/5 overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-xl mx-auto text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="text-6xl md:text-9xl font-bold tracking-tighter mb-8 leading-none"
                >
                    OWN THE<br />SOUND.
                </motion.h2>

                <p className="text-lg text-white/60 mb-12">
                    Limited run. First come, first served.
                </p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-col gap-4"
                >
                    <button className="w-full py-5 bg-white text-black font-bold uppercase tracking-[0.2em] hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 text-sm md:text-base">
                        Build Your Pixel8 <ChevronRight className="w-4 h-4" />
                    </button>
                    <button className="w-full py-5 border border-white/20 text-white font-medium uppercase tracking-[0.2em] hover:bg-white/5 transition-colors text-sm md:text-base">
                        View Specs
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
