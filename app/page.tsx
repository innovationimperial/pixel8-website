import CanvasViewer from "@/components/CanvasViewer";
import Overlay from "@/components/Overlay";

export default function Home() {
    return (
        <main className="relative min-h-screen bg-background">
            {/* The Stick Canvas Layer */}
            <CanvasViewer />
            <Overlay />

            {/* The Scroll Spacer Layer */}
            {/* 
         Height Strategy:
         We have ~5-6 sections. 
         Let's allocate roughly 100vh per transition/beat.
         Total height: 600vh - 800vh seems appropriate for the pacing.
         Let's start with 800vh to give plenty of room for "weighty" scrolling.
      */}
            <div className="relative z-10 h-[800vh]">
                {/* We will add the Overlay text sections here later */}
                <div className="sticky top-0 h-screen flex items-center justify-center pointer-events-none">
                    {/* Placeholder Overlay to verify scroll works */}
                    {/* <h1 className="text-white text-9xl font-bold mix-blend-overlay">SCROLL</h1> */}
                </div>
            </div>
        </main>
    );
}
