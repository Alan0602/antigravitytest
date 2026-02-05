'use client';

import { useScroll, useSpring, useMotionValueEvent, AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 210;

export default function AntiGravityCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    // Scroll hooks
    const { scrollYProgress } = useScroll();
    const smoothScroll = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.0001
    });

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const promises = [];

            for (let i = 0; i < FRAME_COUNT; i++) {
                const promise = new Promise<void>((resolve) => {
                    const img = new Image();
                    img.src = `/sequence/frame_${i}.jpg`;
                    img.onload = () => {
                        setLoadedCount((prev) => prev + 1);
                        resolve();
                    };
                    img.onerror = () => {
                        // console.error(`Failed to load frame_${i}.jpg`); 
                        // Suppress error log for cleaner console, but resolving is key
                        resolve();
                    };
                    loadedImages[i] = img;
                });
                promises.push(promise);
            }

            // We set the images reference immediately so the canvas can access them as they load
            setImages(loadedImages);

            await Promise.all(promises);
            // We don't wait for all promises here if we want true progressive loading, 
            // but the current Promise.all waits for everything.
            // To do progressive start, we should track loadedCount and set isLoading to false early.
            // Small delay to ensure smooth start - this will now only run after all images are loaded,
            // but the experience might start earlier due to the new useEffect.
            // setTimeout(() => setIsLoading(false), 800); // This line is now effectively superseded for early start
        };

        loadImages();
    }, []);

    // Effect to check if we can start early
    useEffect(() => {
        if (isLoading && loadedCount > FRAME_COUNT * 0.25) { // Start after 25%
            setIsLoading(false);
        }
    }, [loadedCount, isLoading]);

    // Draw frame
    const drawFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Clear
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const img = images[index];

        // Logic: Contain and Center
        const cw = canvas.width;
        const ch = canvas.height;
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;

        const scale = Math.min(cw / iw, ch / ih);
        const nw = iw * scale;
        const nh = ih * scale;
        const nx = (cw - nw) / 2;
        const ny = (ch - nh) / 2;

        ctx.fillStyle = '#050505'; // Ensure background fill matches
        ctx.fillRect(0, 0, cw, ch);
        ctx.drawImage(img, nx, ny, nw, nh);
    };

    // Update on scroll
    useMotionValueEvent(smoothScroll, "change", (latest) => {
        if (isLoading || images.length === 0) return;
        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(latest * (FRAME_COUNT - 1))
        );
        requestAnimationFrame(() => drawFrame(frameIndex));
    });

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                const canvas = canvasRef.current;
                const dpr = window.devicePixelRatio || 1;

                // Set actual size in memory (scaled to account for extra pixel density)
                canvas.width = window.innerWidth * dpr;
                canvas.height = window.innerHeight * dpr;

                // Normalize coordinate system to use css pixels
                // ctx.scale(dpr, dpr); // Actually for drawImage with pixel manipulation we might prefer full control or let drawImage handle scaling.
                // Let's stick to using full pixel width/height for maximum crispness.

                canvas.style.width = '100vw';
                canvas.style.height = '100vh';

                // Redraw current frame
                const currentProgress = smoothScroll.get();
                const frameIndex = Math.min(FRAME_COUNT - 1, Math.floor(currentProgress * (FRAME_COUNT - 1)));
                if (images.length > 0) {
                    drawFrame(frameIndex);
                }
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial sizing

        return () => window.removeEventListener('resize', handleResize);
    }, [images, isLoading]);

    // Initial draw once loaded
    useEffect(() => {
        if (!isLoading && images.length > 0) {
            drawFrame(0);
        }
    }, [isLoading, images]);

    return (
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-background">
            <canvas ref={canvasRef} className="block w-full h-full" />

            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background text-white select-none"
                    >
                        <div className="relative w-64 h-[2px] bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-accent-amber transition-all duration-100 ease-out shadow-[0_0_10px_rgba(255,191,0,0.5)]"
                                style={{ width: `${(loadedCount / FRAME_COUNT) * 100}%` }}
                            />
                        </div>

                        <div className="mt-6 flex flex-col items-center gap-2">
                            <div className="flex gap-2 items-center text-xs font-mono text-white/40 tracking-widest uppercase">
                                <span className="w-2 h-2 rounded-full bg-accent-amber/50 animate-pulse" />
                                System Initializing
                            </div>
                            <div className="text-[10px] sm:text-xs font-mono text-white/30">
                                LOADING ORBITAL OPTICS... {Math.round((loadedCount / FRAME_COUNT) * 100)}%
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>     </div>
    );
}
