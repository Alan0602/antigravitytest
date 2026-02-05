'use client';

import AntiGravityCanvas from "@/components/AntiGravityCanvas";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HeroScrollyTelling() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Opacity transforms for each beat
    // Beat A: 0-20%
    const opacityA = useTransform(scrollYProgress, [0, 0.1, 0.2, 0.25], [1, 1, 0, 0]);
    const yA = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    // Beat B: 25-45%
    const opacityB = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
    const yB = useTransform(scrollYProgress, [0.2, 0.3, 0.5], [50, 0, -50]);

    // Beat C: 50-70%
    const opacityC = useTransform(scrollYProgress, [0.45, 0.55, 0.65, 0.75], [0, 1, 1, 0]);
    const yC = useTransform(scrollYProgress, [0.45, 0.55, 0.75], [50, 0, -50]);

    // Beat D removed as per request
    // const opacityD = useTransform(scrollYProgress, [0.7, 0.8, 0.95, 1], [0, 1, 1, 1]); 
    // const yD = useTransform(scrollYProgress, [0.7, 0.85], [50, 0]);

    return (
        <section ref={containerRef} className="relative h-[400vh]">

            {/* Sticky Background Implementation */}
            <AntiGravityCanvas />

            {/* Scroll Explore Indicator */}
            <motion.div
                style={{ opacity: useTransform(scrollYProgress, [0, 0.05], [1, 0]) }}
                className="fixed bottom-10 left-1/2 -translate-x-1/2 text-white/40 text-xs tracking-[0.2em] font-mono pointer-events-none z-10"
            >
                SCROLL TO INITIALIZE
                <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-px h-12 bg-gradient-to-b from-transparent via-white/40 to-transparent mx-auto mt-4"
                />
            </motion.div>

            {/* Narrative Overlay Container */}
            <div className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-center">

                {/* Beat A - Hero */}
                <motion.div
                    style={{ opacity: opacityA, y: yA }}
                    className="absolute inset-0 flex items-center justify-center text-center px-4"
                >
                    <div>
                        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white/90 mb-4 mix-blend-difference">
                            DEFY GRAVITY
                        </h1>
                        <p className="text-lg md:text-xl text-white/60 tracking-wide font-light max-w-lg mx-auto">
                            Vision is no longer bound by physics
                        </p>
                    </div>
                </motion.div>

                {/* Beat B - Left Aligned */}
                <motion.div
                    style={{ opacity: opacityB, y: yB }}
                    className="absolute inset-0 flex items-center px-8 md:px-24"
                >
                    <div className="max-w-xl">
                        <div className="mb-2 flex items-center gap-2">
                            <span className="w-8 h-[1px] bg-accent-amber" />
                            <span className="text-accent-amber text-xs font-mono tracking-widest">SYSTEM CORE</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white/90 mb-4">
                            ANTI-GRAV CORE
                        </h2>
                        <p className="text-lg text-white/50 leading-relaxed font-light">
                            A new class of spatial propulsion optics. Levitating lenses that adjust to your environment in real-time.
                        </p>
                    </div>
                </motion.div>

                {/* Beat C - Right Aligned */}
                <motion.div
                    style={{ opacity: opacityC, y: yC }}
                    className="absolute inset-0 flex items-center justify-end px-8 md:px-24 text-right"
                >
                    <div className="max-w-xl">
                        <div className="mb-2 flex items-center gap-2 justify-end">
                            <span className="text-accent-amber text-xs font-mono tracking-widest">NEURAL LINK</span>
                            <span className="w-8 h-[1px] bg-accent-amber" />
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white/90 mb-4">
                            NEURAL-SYNC
                        </h2>
                        <p className="text-lg text-white/50 leading-relaxed font-light">
                            Thought-responsive, reality-adaptive optics. The interface dissolves into your subconscious.
                        </p>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
