'use client';

import { motion } from 'framer-motion';

export default function Vision() {
    return (
        <section id="vision" className="min-h-screen bg-black flex items-center justify-center py-24 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/30 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <span className="text-accent-amber text-sm font-mono tracking-[0.3em] uppercase mb-6 block">
                        The Philosophy
                    </span>

                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-12 leading-tight">
                        See the world <br />
                        <span className="text-white/40">as it truly is.</span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 text-left">
                        <p className="text-lg text-white/60 leading-relaxed">
                            Gravity is a constraint of the past. Our vision was to create an optic interface that decouples your perception from the physical limitations of mass and distance.
                        </p>
                        <p className="text-lg text-white/60 leading-relaxed">
                            By manipulating light fields at the photon level, Anti-Gravity Goggles don't just augment reality—they reconstruct it to match your potential.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
