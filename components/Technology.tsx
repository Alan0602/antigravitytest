'use client';

import { motion } from 'framer-motion';

const specs = [
    {
        title: "Photon-Lattice Lenses",
        desc: "Infinite depth of field with zero latency adjustment.",
        icon: "◎"
    },
    {
        title: "Neural Bridge",
        desc: "Direct optic nerve interfacing for 120Hz refresh rates.",
        icon: "⚡"
    },
    {
        title: "Zero-G Frame",
        desc: "Aerogel composite structure weighing less than 40g.",
        icon: "⬡"
    },
    {
        title: "Quantum Encryption",
        desc: "Military-grade data security for your visual stream.",
        icon: "🔒"
    }
];

export default function Technology() {
    return (
        <section id="technology" className="min-h-screen bg-[#050505] py-24 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-6">
                        TECHNOLOGY
                    </h2>
                    <div className="w-full h-px bg-white/10" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {specs.map((spec, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group p-8 border border-white/5 bg-white/5 hover:bg-white/10 transition-colors rounded-2xl cursor-crosshair"
                        >
                            <div className="text-4xl text-accent-amber mb-6 group-hover:scale-110 transition-transform duration-300">
                                {spec.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{spec.title}</h3>
                            <p className="text-white/50 text-sm leading-relaxed">{spec.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
