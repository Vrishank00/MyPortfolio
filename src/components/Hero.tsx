'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Image from 'next/image';
import resumeData from '@/data/resume.json';

const specializations = [
    'Digital Strategy',
    'Enterprise Architecture',
    'Cloud & Hybrid-Cloud',
    'AI Readiness',
    'IT Operating Model',
    'IT M&A',
];

const stats = [
    {
        value: '4.5+',
        label: 'Years of experience in Enterprise Architecture, Cloud & AI, IT Strategy and IT Operating Model projects',
    },
    {
        value: '10+',
        label: 'Enterprise projects across India and Middle East with clients ranging in banking & financial services, healthcare, pharma, FMCG & CP etc.',
    },
];

const certLine = 'TOGAF Certified Enterprise Architect Practitioner Level 1 & 2 | ITIL Certified';

export const Hero = () => {
    const { name, title } = resumeData.basics;

    return (
        <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-12 sm:pt-16 sm:pb-0">
            {/* Grid overlay */}
            <div className="absolute inset-0 grid-overlay pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">

                    {/* Left: Profile + Name + Title + CTA */}
                    <div>
                        {/* Profile picture — rectangular */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 1.8 }}
                            className="mb-6 sm:mb-8"
                        >
                            <div className="relative w-32 h-40 sm:w-40 sm:h-52 lg:w-48 lg:h-60 rounded-2xl overflow-hidden border border-indigo-500/30 shadow-[0_0_40px_rgba(99,102,241,0.15)]">
                                <Image
                                    src="/profile.jpg"
                                    alt="Vrishank Mahajan"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </motion.div>

                        {/* Specializations */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 1.9 }}
                            className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6"
                        >
                            {specializations.map((spec) => (
                                <span
                                    key={spec}
                                    className="inline-block px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-sky-400 border border-sky-500/30 bg-sky-500/10 rounded-full"
                                >
                                    {spec}
                                </span>
                            ))}
                        </motion.div>

                        <motion.h1
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-black tracking-tighter leading-[0.9] mb-4 sm:mb-6 font-[family-name:var(--font-space-grotesk)]"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 2.0 }}
                        >
                            <span className="block text-slate-100">{name.split(' ')[0]}</span>
                            <span className="block text-gradient">{name.split(' ').slice(1).join(' ')}</span>
                        </motion.h1>

                        <motion.h2
                            className="text-lg sm:text-xl md:text-2xl text-slate-400 font-light mb-8 sm:mb-10 max-w-lg leading-relaxed"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 2.2 }}
                        >
                            {title}
                        </motion.h2>

                        <motion.a
                            href="#experience"
                            className="group inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] hover:-translate-y-1 text-sm sm:text-base"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 2.4 }}
                        >
                            View Experience
                            <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
                        </motion.a>
                    </div>

                    {/* Right: Stat Cards + Certifications */}
                    <motion.div
                        className="grid grid-cols-1 gap-3 sm:gap-4"
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 2.3 }}
                    >
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                className="glass rounded-2xl p-4 sm:p-6 hover:border-indigo-500/50 transition-all duration-300 group"
                                whileHover={{ scale: 1.02, y: -4 }}
                            >
                                <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-gradient font-[family-name:var(--font-space-grotesk)] mb-1 sm:mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}

                        {/* Certifications card */}
                        <motion.div
                            className="glass rounded-2xl p-4 sm:p-6 hover:border-indigo-500/50 transition-all duration-300"
                            whileHover={{ scale: 1.02, y: -4 }}
                        >
                            <div className="flex items-start gap-3 sm:gap-5">
                                {/* Badges */}
                                <div className="flex gap-2 sm:gap-3 flex-shrink-0">
                                    <div className="relative w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl overflow-hidden bg-white/5">
                                        <Image
                                            src="/togaf-badge.png"
                                            alt="TOGAF Certified"
                                            fill
                                            className="object-contain p-0.5 sm:p-1"
                                        />
                                    </div>
                                    <div className="relative w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl overflow-hidden bg-white/5">
                                        <Image
                                            src="/itil-badge.jpg"
                                            alt="ITIL Certified"
                                            fill
                                            className="object-contain p-0.5 sm:p-1"
                                        />
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-indigo-400 mb-1 sm:mb-2">
                                        Certifications
                                    </div>
                                    <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
                                        {certLine}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                    className="text-slate-500"
                >
                    <ArrowDown size={20} />
                </motion.div>
            </motion.div>
        </section>
    );
};
