"use client";

import { motion } from "framer-motion";
import Image from "next/image";


// We will render all 3 features in this one component for the static flow
export default function FeatureSlide() {
    return (
        <div className="space-y-32 md:space-y-48 px-6 text-white">

            {/* FEATURE 1: INNER WORLD */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 relative">
                    {/* Placeholder for Feature Image specific to 'Drivers' */}
                    <div className="aspect-square bg-black rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden group relative">
                        <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl z-0" />
                        <Image
                            src="/h_assets/precision.png"
                            alt="Engineered Precision"
                            fill
                            priority
                            className="object-contain p-2 group-hover:scale-110 transition-transform duration-700 relative z-10"
                        />
                    </div>
                </div>
                <div className="order-1 md:order-2">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-sm font-bold tracking-[0.3em] text-blue-400 mb-4">01. DRIVERS</h3>
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
                            ENGINEERED<br />PRECISION.
                        </h2>
                        <div className="h-0.5 w-24 bg-white/20 mb-8" />
                        <p className="text-xl text-white/70 font-light max-w-md">
                            Custom 50mm high-fidelity drivers designed for flat-response studio accuracy.
                            Hear the truth, not the hype.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* FEATURE 2: MODULAR DURABILITY */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-sm font-bold tracking-[0.3em] text-blue-400 mb-4">02. ARCHITECTURE</h3>
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
                            BUILT FOR<br />THE BOOTH.
                        </h2>
                        <div className="h-0.5 w-24 bg-white/20 mb-8" />
                        <p className="text-xl text-white/70 font-light max-w-md">
                            Modular architecture with sweat-resistant memory foam and unbreakable spring-steel hinges.
                            Ready for the 12-hour set.
                        </p>
                    </motion.div>
                </div>
                <div className="relative">
                    {/* Placeholder for Feature Image specific to 'Hinges' */}
                    <div className="aspect-square bg-black rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden group relative">
                        <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl z-0" />
                        <Image
                            src="/h_assets/interchange.jpeg"
                            alt="Modular Architecture"
                            fill
                            className="object-contain p-2 group-hover:scale-110 transition-transform duration-700 relative z-10"
                        />
                    </div>
                </div>
            </div>

            {/* FEATURE 3: CUSTOM IDENTITY */}
            <div className="max-w-5xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h3 className="text-sm font-bold tracking-[0.3em] text-blue-400 mb-6">03. CUSTOMIZATION</h3>
                    <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 mb-8">
                        YOUR<br />SIGNATURE.
                    </h2>
                    <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto mb-12">
                        Interchangeable plates and engraving. Your gear, your identity.
                    </p>
                    {/* Placeholder for Identity Image */}
                    <div className="aspect-[16/9] bg-black rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden relative">
                        <Image
                            src="/h_assets/bluetooth.jpeg"
                            alt="Your Signature"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
                        />
                    </div>
                </motion.div>
            </div>

        </div>
    );
}
