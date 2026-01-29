import { motion, MotionValue } from "framer-motion";

interface FeatureSlideProps {
    opacity: MotionValue<number>;
    x?: MotionValue<number>;
    scale?: MotionValue<number>;
    title: React.ReactNode;
    description: string;
    align?: "left" | "right" | "center";
}

export default function FeatureSlide({ opacity, x, scale, title, description, align = "left" }: FeatureSlideProps) {
    const alignmentClasses = {
        left: "text-left items-start left-8 md:left-24",
        right: "text-right items-end right-8 md:right-24",
        center: "text-center items-center inset-0 justify-center",
    };

    const containerStyle = align === "center" ? { opacity, scale } : { opacity, x };
    const positionClass = align === "center" ? "absolute flex flex-col" : `absolute top-1/2 -translate-y-1/2 max-w-xl flex flex-col ${alignmentClasses[align]}`;

    return (
        <motion.div
            style={containerStyle}
            className={positionClass}
        >
            {align === "center" ? (
                <div className="w-[80vw] mx-auto">
                    {title}
                    <p className="text-xl md:text-2xl text-white/70">
                        {description}
                    </p>
                </div>
            ) : (
                <>
                    {title}
                    <div className="h-0.5 w-24 bg-white/20 mb-6" />
                    <p className="text-lg md:text-xl text-white/80 font-light max-w-md">
                        {description}
                    </p>
                </>
            )}
        </motion.div>
    );
}
