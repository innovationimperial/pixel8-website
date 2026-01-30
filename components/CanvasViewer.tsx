"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent, useSpring, useTransform } from "framer-motion";

const FRAME_COUNT = 192;

interface CanvasViewerProps {
    containerRef: React.RefObject<HTMLElement>;
}

export default function CanvasViewer({ containerRef }: CanvasViewerProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(0);

    // Track scroll of the specifically passed container (The Hero Section)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Smooth the scroll progress to give the "heavy" feel requested
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    useEffect(() => {
        // Preload images
        let isMounted = true;
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];

            for (let i = 0; i < FRAME_COUNT; i++) {
                if (!isMounted) return;
                const img = new Image();
                img.src = `/frames/frame_${i.toString().padStart(3, "0")}.jpg`;
                await new Promise<void>((resolve) => {
                    img.onload = () => resolve();
                    img.onerror = () => resolve(); // Graceful failure
                });
                loadedImages.push(img);
                setLoadingProgress(Math.round(((i + 1) / FRAME_COUNT) * 100));
            }

            if (isMounted) {
                setImages(loadedImages);
                setIsLoaded(true);
            }
        };
        loadImages();

        return () => { isMounted = false; };
    }, []);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];

        // Responsive contain logic
        // We calculate the scale to fit the image ensuring it is FULLY visible (contain)
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const imgRatio = img.width / img.height;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            // Canvas is wider than image -> constrain by height
            drawHeight = canvasHeight;
            drawWidth = drawHeight * imgRatio;
            offsetX = (canvasWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            // Canvas is taller than image -> constrain by width
            drawWidth = canvasWidth;
            drawHeight = drawWidth / imgRatio;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            const canvas = canvasRef.current;
            if (canvas) {
                // Set actual canvas size to match display size for sharp rendering
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;

                // Re-render current frame immediately on resize
                if (isLoaded) {
                    const currentProgress = smoothProgress.get();
                    const frameIndex = Math.min(
                        FRAME_COUNT - 1,
                        Math.floor(currentProgress * FRAME_COUNT)
                    );
                    renderFrame(frameIndex);
                }
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize();

        return () => window.removeEventListener("resize", handleResize);
    }, [isLoaded, images]);

    // Handle Scroll Subscription
    useMotionValueEvent(smoothProgress, "change", (latest) => {
        if (!isLoaded) return;
        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(latest * FRAME_COUNT)
        );
        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial render when loaded
    useEffect(() => {
        if (isLoaded) {
            renderFrame(0);
        }
    }, [isLoaded]);

    return (
        <div className="fixed inset-0 z-0 bg-background pointer-events-none">
            <canvas ref={canvasRef} className="block w-full h-full" />

            {/* Loading Screen */}
            <div
                className={`absolute inset-0 z-50 flex flex-col items-center justify-center bg-background transition-opacity duration-1000 ${isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            >
                <div className="text-4xl font-bold tracking-tighter mb-4 text-white">PIXEL8.</div>
                <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-white transition-all duration-100 ease-out"
                        style={{ width: `${loadingProgress}%` }}
                    />
                </div>
                <div className="mt-2 text-xs text-white/50 font-mono">{loadingProgress}%</div>
            </div>
        </div>
    );
}
