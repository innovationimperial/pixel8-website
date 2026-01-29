import { motion, MotionValue } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface ContactProps {
    opacity: MotionValue<number>;
    y: MotionValue<number>;
}

export default function Contact({ opacity, y }: ContactProps) {
    return (
        <motion.div
            style={{ opacity, y }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-auto z-50"
        >
            <div className="w-full max-w-md mx-auto px-6 py-12 bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl">
                <h2 className="text-4xl font-bold tracking-tighter text-white mb-2 text-center">
                    JOIN THE LIST.
                </h2>
                <p className="text-white/60 text-center mb-8 text-sm">
                    Be the first to know when the new batch drops.
                </p>

                <form className="flex flex-col gap-4">
                    <div>
                        <label htmlFor="name" className="sr-only">Name</label>
                        <input
                            type="text"
                            id="name"
                            placeholder="NAME"
                            className="w-full bg-white/5 border border-white/20 text-white placeholder:text-white/30 px-4 py-3 focus:outline-none focus:border-white/50 transition-colors rounded-none"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="sr-only">Email</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="EMAIL"
                            className="w-full bg-white/5 border border-white/20 text-white placeholder:text-white/30 px-4 py-3 focus:outline-none focus:border-white/50 transition-colors rounded-none"
                        />
                    </div>
                    <button
                        type="button"
                        className="mt-2 w-full bg-white text-black font-bold uppercase tracking-widest py-4 hover:scale-[1.02] transition-transform active:scale-95 flex items-center justify-center gap-2"
                    >
                        Secure Priority <ChevronRight className="w-4 h-4" />
                    </button>
                </form>

                <p className="mt-6 text-xs text-white/30 text-center">
                    Limited release. First come, first served.
                </p>
            </div>
        </motion.div>
    );
}
