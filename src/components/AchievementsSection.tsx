'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import resumeData from '@/data/resume.json';

export const AchievementsSection = () => {
    const { certifications, awards } = resumeData;

    return (
        <section id="achievements" className="relative py-28 px-4 sm:px-6 max-w-7xl mx-auto">
            <motion.div
                className="mb-14"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
            >
                <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-400 mb-4 block">
                    Recognition
                </span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white font-[family-name:var(--font-space-grotesk)]">
                    Achievements & <span className="text-gradient">Certifications</span>
                </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Certifications */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 bg-sky-500/15 rounded-xl">
                            <ShieldCheck className="text-sky-400" size={22} />
                        </div>
                        <h3 className="text-xl font-bold text-white font-[family-name:var(--font-space-grotesk)]">Certifications</h3>
                    </div>
                    <div className="space-y-4">
                        {/* TOGAF card with badge */}
                        <motion.div
                            className="glass rounded-xl p-6 hover:border-sky-500/40 transition-all group"
                            whileHover={{ x: 4 }}
                        >
                            <div className="flex items-start gap-5">
                                <div className="relative w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden bg-white/5">
                                    <Image
                                        src="/togaf-badge.png"
                                        alt="TOGAF Certified"
                                        fill
                                        className="object-contain p-1"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-base text-slate-200 font-semibold leading-relaxed">
                                        {certifications[0]}
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* ITIL card with badge */}
                        <motion.div
                            className="glass rounded-xl p-6 hover:border-sky-500/40 transition-all group"
                            whileHover={{ x: 4 }}
                        >
                            <div className="flex items-start gap-5">
                                <div className="relative w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden bg-white/5">
                                    <Image
                                        src="/itil-badge.jpg"
                                        alt="ITIL v4 Certified"
                                        fill
                                        className="object-contain p-1"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-base text-slate-200 font-semibold leading-relaxed">
                                        {certifications[1]}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Awards */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 bg-amber-500/15 rounded-xl">
                            <Trophy className="text-amber-400" size={22} />
                        </div>
                        <h3 className="text-xl font-bold text-white font-[family-name:var(--font-space-grotesk)]">Awards</h3>
                    </div>
                    <div className="space-y-4">
                        {awards.map((award, i) => (
                            <motion.div
                                key={i}
                                className="glass rounded-xl p-6 border-l-4 border-l-amber-500/70 hover:border-l-amber-400 transition-colors group"
                                whileHover={{ x: 4 }}
                            >
                                <div className="flex items-start gap-4">
                                    <Award className="text-amber-400 flex-shrink-0 mt-0.5" size={20} />
                                    <p className="text-base text-slate-200 font-medium leading-relaxed">{award}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
