'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';

const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
];

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 50);

            const offsets = sections.map(s => {
                const el = document.getElementById(s.id);
                return { id: s.id, top: el?.offsetTop ?? 0 };
            });
            const scrollPos = window.scrollY + 200;
            for (let i = offsets.length - 1; i >= 0; i--) {
                if (scrollPos >= offsets[i].top) {
                    setActiveSection(offsets[i].id);
                    break;
                }
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    return (
        <>
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.6, ease: 'easeOut' }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-slate-800/50 shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
                    : 'bg-transparent'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                    {/* Brand */}
                    <a href="#hero" className="text-base sm:text-lg font-bold tracking-tight text-gradient font-[family-name:var(--font-space-grotesk)] whitespace-nowrap">
                        Vrishank Mahajan
                    </a>

                    {/* Desktop links */}
                    <div className="hidden lg:flex items-center gap-1">
                        {sections.map(s => (
                            <a
                                key={s.id}
                                href={`#${s.id}`}
                                className={`relative px-3 xl:px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-lg ${activeSection === s.id
                                    ? 'text-white'
                                    : 'text-slate-400 hover:text-slate-200'
                                    }`}
                            >
                                {activeSection === s.id && (
                                    <motion.div
                                        layoutId="nav-indicator"
                                        className="absolute inset-0 bg-slate-800/60 rounded-lg border border-slate-700/50"
                                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">{s.label}</span>
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Blog link */}
                        <a
                            href="/blog"
                            className="hidden lg:inline-flex px-3 xl:px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors rounded-lg"
                        >
                            Blog
                        </a>
                        {/* Resume download */}
                        <a
                            href="/Vrishank_Mahajan_Cloud_AI_EA_Resume.pdf"
                            download
                            className="flex items-center gap-2 px-4 sm:px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:-translate-y-0.5"
                        >
                            <Download size={14} />
                            <span className="hidden sm:inline">Resume</span>
                        </a>

                        {/* Mobile hamburger */}
                        <button
                            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile overlay menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[49] bg-[#0a0a0f]/95 backdrop-blur-xl lg:hidden"
                    >
                        <div className="flex flex-col items-center justify-center min-h-screen gap-2 px-6">
                            {sections.map((s, i) => (
                                <motion.a
                                    key={s.id}
                                    href={`#${s.id}`}
                                    onClick={() => setMobileOpen(false)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className={`text-2xl sm:text-3xl font-bold py-3 px-6 rounded-xl transition-colors font-[family-name:var(--font-space-grotesk)] ${activeSection === s.id
                                        ? 'text-white bg-slate-800/50'
                                        : 'text-slate-400 hover:text-white'
                                        }`}
                                >
                                    {s.label}
                                </motion.a>
                            ))}
                            <motion.a
                                key="blog"
                                href="/blog"
                                onClick={() => setMobileOpen(false)}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: sections.length * 0.05 }}
                                className="text-2xl sm:text-3xl font-bold py-3 px-6 rounded-xl transition-colors font-[family-name:var(--font-space-grotesk)] text-sky-400 hover:text-white"
                            >
                                Blog
                            </motion.a>
                            <motion.a
                                href="/Vrishank_Mahajan_Cloud_AI_EA_Resume.pdf"
                                download
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: sections.length * 0.05 }}
                                className="mt-4 flex items-center gap-3 px-8 py-3 text-lg font-semibold text-white bg-indigo-600 rounded-full"
                            >
                                <Download size={18} />
                                Download Resume
                            </motion.a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
