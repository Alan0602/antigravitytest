'use client';

import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';

export default function Experience() {
    return (
        <section id="experience" className="min-h-screen bg-black relative flex items-center overflow-hidden py-24">
            {/* Abstract visuals */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-3/4 h-full bg-gradient-to-l from-white/5 to-transparent skew-x-12" />
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                    className="absolute -right-1/4 -bottom-1/2 w-[100vw] h-[100vw] border-[1px] border-white/5 rounded-full border-dashed"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-8 leading-none">
                            FEEL <br />THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-amber to-white">VOID</span>
                        </h2>
                        <p className="text-xl text-white/70 max-w-md mb-12">
                            Immersive clarity that adapts to your biology. The interface disappears, leaving only raw perception.
                        </p>

                        <button className="px-8 py-4 border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 rounded-full tracking-widest text-xs font-bold uppercase">
                            Watch the Film
                        </button>
                    </motion.div>
                </div>

                {/* Holographic Tilt Visual using frame_0 */}
                <div className="flex justify-center perspective-1000">
                    <Tilt
                        tiltMaxAngleX={15}
                        tiltMaxAngleY={15}
                        perspective={1000}
                        scale={1.05}
                        transitionSpeed={2000}
                        className="relative rounded-3xl overflow-hidden shadow-2xl shadow-accent-amber/10 group cursor-pointer"
                    >
                        <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 bg-black">
                            {/* Using the first frame of the sequence for high fidelity preview */}
                            <img
                                src="/sequence/frame_0.jpg"
                                alt="Anti-Gravity Goggles Hologram"
                                className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                            />

                            {/* Holographic Overlay Effects */}
                            <div className="absolute inset-0 bg-gradient-to-t from-accent-amber/20 to-transparent opacity-0 group-hover:opacity-40 transition-opacity duration-500 mix-blend-overlay" />
                            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

                            <div className="absolute bottom-6 left-6 right-6">
                                <p className="text-white/40 font-mono text-[10px] tracking-widest uppercase mb-1">Status: Stable</p>
                                <div className="h-0.5 w-full bg-white/10 overflow-hidden">
                                    <div className="h-full bg-accent-amber w-2/3 animate-pulse" />
                                </div>
                            </div>
                        </div>
                    </Tilt>
                </div>
            </div>
        </section>
    );
}
