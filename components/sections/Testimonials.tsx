import { motion, MotionValue } from "framer-motion";

interface TestimonialsProps {
    opacity: MotionValue<number>;
}

export default function Testimonials({ opacity }: TestimonialsProps) {
    return (
        <motion.div
            style={{ opacity }}
            className="absolute inset-x-0 bottom-32 md:bottom-auto md:top-1/2 md:-translate-y-1/2 flex flex-col items-center justify-center"
        >
            <div className="max-w-6xl mx-auto px-4 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="bg-white/5 backdrop-blur-md p-8 border border-white/10 rounded-lg">
                        <p className="text-xl md:text-3xl italic font-serif text-white/90 mb-6">
                            “The only pair that survives a 12-hour set and sounds better than my studio monitors.”
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gray-600 rounded-full" /> {/* Placeholder Avatar */}
                            <div>
                                <p className="text-sm font-bold tracking-widest text-[#6495ED]">DJ KORI</p>
                                <p className="text-xs text-white/50 uppercase tracking-wide">Resident Advisor</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 backdrop-blur-md p-8 border border-white/10 rounded-lg translate-y-8 md:translate-y-12">
                        <p className="text-xl md:text-3xl italic font-serif text-white/90 mb-6">
                            “Finally, a brand that understands the difference between 'loud' and 'clear'. Essential gear.”
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gray-600 rounded-full" /> {/* Placeholder Avatar */}
                            <div>
                                <p className="text-sm font-bold tracking-widest text-[#6495ED]">ALEX STARK</p>
                                <p className="text-xs text-white/50 uppercase tracking-wide">Mix Engineer</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
