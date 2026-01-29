import { motion, MotionValue } from "framer-motion";

interface AboutProps {
    opacity: MotionValue<number>;
    scale: MotionValue<number>;
}

export default function About({ opacity, scale }: AboutProps) {
    return (
        <motion.div
            style={{ opacity, scale }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
            <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-8">
                    THE SOUND<br />OF SILENCE.
                </h2>
                <div className="h-1 w-32 bg-white/20 mx-auto mb-8" />
                <p className="text-xl md:text-2xl text-white/80 font-light leading-relaxed">
                    Born in the underground clubs of Berlin and refined in the studios of Tokyo.
                    Pixel8 isn't just a headphone brand; it's a rebellion against compressed audio.
                    We believe in the raw, unfiltered truth of sound.
                </p>
            </div>
        </motion.div>
    );
}
