'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

const navItems = [
    { name: 'Vision', href: '#vision' },
    { name: 'Technology', href: '#technology' },
    { name: 'Experience', href: '#experience' },
];

export default function Navbar() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
            >
                <div className="pointer-events-auto relative flex items-center gap-2 p-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/50 overflow-hidden">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="pl-5 pr-3 py-2 text-white font-bold tracking-tighter hover:text-accent-amber transition-colors flex items-center gap-2"
                    >
                        AG <span className="text-white/40 font-normal hidden sm:inline">Goggles</span>
                    </Link>

                    {/* Desktop Nav */}
                    <ul className="hidden md:flex items-center gap-1">
                        {navItems.map((item, index) => (
                            <li key={item.name} className="relative">
                                <Link
                                    href={item.href}
                                    className="relative z-10 block px-5 py-2 text-sm font-medium transition-colors duration-300 text-white/70 hover:text-white"
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                >
                                    {item.name}
                                </Link>

                                {hoveredIndex === index && (
                                    <motion.div
                                        layoutId="nav-hover"
                                        className="absolute inset-0 bg-white/10 rounded-full"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </li>
                        ))}
                    </ul>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-3 text-white/80 hover:text-white focus:outline-none relative z-20"
                    >
                        <div className="space-y-1.5">
                            <span className={`block w-5 h-0.5 bg-current transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                            <span className={`block w-5 h-0.5 bg-current transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                            <span className={`block w-5 h-0.5 bg-current transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                        </div>
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="fixed top-24 right-4 left-4 z-40 md:hidden bg-black/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 shadow-2xl"
                    >
                        <ul className="flex flex-col gap-2">
                            {navItems.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block w-full px-4 py-3 rounded-xl text-center font-medium transition-colors bg-white/5 text-white hover:bg-white/10"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
