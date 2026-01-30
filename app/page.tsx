"use client";

import { useRef } from "react";
import CanvasViewer from "@/components/CanvasViewer";
import Overlay from "@/components/Overlay";
import About from "@/components/sections/About";
import FeatureSlide from "@/components/sections/FeatureSlide";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
    const heroRef = useRef<HTMLDivElement>(null);

    return (
        <main className="bg-black/95 min-h-screen">
            {/* 
                HERO SEQUENCE 
                The Ref acts as the scroll track. 
                Height determines animation duration.
            */}
            <div ref={heroRef} className="relative h-[400vh] z-10">
                <div className="sticky top-0 h-screen overflow-hidden">
                    {/* The Canvas listens to heroRef scroll progress */}
                    <CanvasViewer containerRef={heroRef} />
                    <Overlay containerRef={heroRef} />
                </div>
            </div>

            {/* STATIC CONTENT FLOW */}
            <div className="relative z-20 bg-black">
                <About />

                {/* Features Section Wrapper */}
                <section className="py-24 space-y-32">
                    <FeatureSlide />
                </section>

                <Testimonials />
                <Contact />
            </div>
        </main>
    );
}
