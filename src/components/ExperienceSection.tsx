'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, ChevronDown, Briefcase, FolderOpen } from 'lucide-react';
import resumeData from '@/data/resume.json';

interface Experience {
    company: string;
    role: string;
    subRole?: string;
    dates: string;
    location: string;
    responsibilities?: string[];
    projects?: string[];
    bullets?: string[];
}

export const ExperienceSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const experiences = resumeData.experience as Experience[];

    return (
        <section id="experience" className="relative py-28 px-4 sm:px-6 max-w-7xl mx-auto">
            {/* Section header */}
            <motion.div
                className="mb-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
            >
                <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-400 mb-4 block">
                    Career
                </span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white font-[family-name:var(--font-space-grotesk)]">
                    Professional <span className="text-gradient">Experience</span>
                </h2>
            </motion.div>

            {/* Accordion cards */}
            <div className="space-y-4">
                {experiences.map((exp, index) => {
                    const isOpen = openIndex === index;
                    const hasStructured = exp.responsibilities || exp.projects;

                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div
                                className={`glass rounded-2xl overflow-hidden transition-all duration-500 ${isOpen ? 'border-l-4 border-l-indigo-500 glow-indigo' : 'hover:border-slate-600/50'
                                    }`}
                            >
                                {/* Header */}
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-4 group"
                                >
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-3 mb-1">
                                            <h3 className="text-xl md:text-2xl font-bold text-white font-[family-name:var(--font-space-grotesk)]">
                                                {exp.role}
                                            </h3>
                                            <span className="text-lg text-indigo-400 font-medium">
                                                @ {exp.company}
                                            </span>
                                        </div>
                                        {exp.subRole && (
                                            <p className="text-sm text-sky-400/80 font-medium mb-2">
                                                Previously: {exp.subRole}
                                            </p>
                                        )}
                                        <div className="flex flex-wrap gap-3">
                                            <span className="inline-flex items-center gap-1.5 text-sm text-slate-400 font-mono">
                                                <Calendar size={13} className="text-sky-400" />
                                                {exp.dates}
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-sm text-slate-400 font-mono">
                                                <MapPin size={13} className="text-sky-400" />
                                                {exp.location}
                                            </span>
                                        </div>
                                    </div>

                                    <motion.div
                                        animate={{ rotate: isOpen ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="text-slate-400 group-hover:text-white transition-colors flex-shrink-0"
                                    >
                                        <ChevronDown size={24} />
                                    </motion.div>
                                </button>

                                {/* Expanded content */}
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-6 md:px-8 pb-8 pt-2 border-t border-slate-800/50">

                                                {/* Structured: Responsibilities + Projects */}
                                                {hasStructured ? (
                                                    <div className="space-y-8 mt-4">
                                                        {/* Responsibilities */}
                                                        {exp.responsibilities && exp.responsibilities.length > 0 && (
                                                            <div>
                                                                <div className="flex items-center gap-2 mb-4">
                                                                    <Briefcase size={16} className="text-indigo-400" />
                                                                    <h4 className="text-sm font-bold tracking-[0.15em] uppercase text-indigo-400">
                                                                        Responsibilities
                                                                    </h4>
                                                                </div>
                                                                <ul className="space-y-3">
                                                                    {exp.responsibilities.map((item, idx) => (
                                                                        <motion.li
                                                                            key={idx}
                                                                            initial={{ opacity: 0, x: -15 }}
                                                                            animate={{ opacity: 1, x: 0 }}
                                                                            transition={{ delay: idx * 0.05, duration: 0.3 }}
                                                                            className="flex items-start gap-3 text-slate-300"
                                                                        >
                                                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                                                                            <span className="leading-relaxed">{item}</span>
                                                                        </motion.li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        )}

                                                        {/* Projects */}
                                                        {exp.projects && exp.projects.length > 0 && (
                                                            <div>
                                                                <div className="flex items-center gap-2 mb-4">
                                                                    <FolderOpen size={16} className="text-sky-400" />
                                                                    <h4 className="text-sm font-bold tracking-[0.15em] uppercase text-sky-400">
                                                                        Projects Worked On
                                                                    </h4>
                                                                </div>
                                                                <ul className="space-y-3">
                                                                    {exp.projects.map((item, idx) => (
                                                                        <motion.li
                                                                            key={idx}
                                                                            initial={{ opacity: 0, x: -15 }}
                                                                            animate={{ opacity: 1, x: 0 }}
                                                                            transition={{ delay: (exp.responsibilities?.length ?? 0) * 0.05 + idx * 0.05, duration: 0.3 }}
                                                                            className="flex items-start gap-3 text-slate-300"
                                                                        >
                                                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0" />
                                                                            <span className="leading-relaxed">{item}</span>
                                                                        </motion.li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : (
                                                    /* Legacy flat bullets (Motorola etc.) */
                                                    <ul className="space-y-4 mt-4">
                                                        {(exp.bullets ?? exp.responsibilities ?? []).map((bullet, idx) => (
                                                            <motion.li
                                                                key={idx}
                                                                initial={{ opacity: 0, x: -15 }}
                                                                animate={{ opacity: 1, x: 0 }}
                                                                transition={{ delay: idx * 0.06, duration: 0.3 }}
                                                                className="flex items-start gap-3 text-slate-300"
                                                            >
                                                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                                                                <span className="leading-relaxed">{bullet}</span>
                                                            </motion.li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
};
