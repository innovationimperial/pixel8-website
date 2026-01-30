"use client";

import { motion } from "framer-motion";

export default function Testimonials() {
    return (
        <section className="py-32 px-6 bg-black text-white border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-center text-sm font-bold tracking-[0.3em] text-white/30 uppercase mb-20"
                >
                    Trusted By The Underground
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
                    {/* Testimonial 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="bg-zinc-900/30 p-10 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10 font-serif text-9xl leading-none">”</div>
                        <p className="text-2xl md:text-3xl font-serif text-white/90 leading-tight mb-8 relative z-10">
                            The only pair that survives a 12-hour set and sounds better than my studio monitors.
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/10 rounded-full" />
                            <div>
                                <h4 className="text-sm font-bold tracking-widest text-[#6495ED]">DJ KORI</h4>
                                <p className="text-xs text-white/40 uppercase tracking-wider">Resident Advisor</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Testimonial 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-zinc-900/30 p-10 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10 font-serif text-9xl leading-none">”</div>
                        <p className="text-2xl md:text-3xl font-serif text-white/90 leading-tight mb-8 relative z-10">
                            Finally, a brand that understands the difference between 'loud' and 'clear'. Essential gear.
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/10 rounded-full" />
                            <div>
                                <h4 className="text-sm font-bold tracking-widest text-[#6495ED]">ALEX STARK</h4>
                                <p className="text-xs text-white/40 uppercase tracking-wider">Mix Engineer</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
