'use client';

import React from 'react';
import { motion } from 'framer-motion';
import resumeData from '@/data/resume.json';

const industries = [
    'Healthcare', 'FMCG', 'Real Estate', 'Textiles', 'Airports',
    'BFSI', 'Pharma', 'Financial Services', 'Government',
];

const frameworks = ['TOGAF', 'ITIL', 'COBIT', 'APQC'];

export const AboutSection = () => {
    return (
        <section id="about" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12 items-start">

                {/* Left: Section label */}
                <motion.div
                    className="lg:col-span-2"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-400 mb-3 sm:mb-4 block">
                        About
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-4 sm:mb-6 font-[family-name:var(--font-space-grotesk)]">
                        Driving Digital<br />
                        <span className="text-gradient">Transformation</span>
                    </h2>
                    <div className="h-1 w-16 bg-gradient-to-r from-indigo-500 to-sky-400 rounded-full" />
                </motion.div>

                {/* Right: Bio + Chips */}
                <motion.div
                    className="lg:col-span-3 space-y-6 sm:space-y-8"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                        {resumeData.basics.summary}
                    </p>

                    <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                        My professional journey encompasses collaborations with domestic &amp; international
                        clients in sectors such as Healthcare, FMCG, Real Estate, Textiles, Airports, BFSI,
                        Pharma, healthcare, financial services, etc. I specialize in driving impactful change
                        and innovation in digital strategy consulting and IT Operating Model Evaluation &amp; Design.
                    </p>

                    {/* Industry chips */}
                    <div>
                        <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-500 mb-3">Industries Served</h4>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {industries.map((ind) => (
                                <span
                                    key={ind}
                                    className="px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm font-medium text-slate-300 bg-slate-800/60 border border-slate-700/50 rounded-full hover:border-indigo-500/50 hover:text-white transition-colors cursor-default"
                                >
                                    {ind}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Framework badges */}
                    <div>
                        <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-500 mb-3">Core Frameworks</h4>
                        <div className="flex flex-wrap gap-2 sm:gap-3">
                            {frameworks.map((fw) => (
                                <span
                                    key={fw}
                                    className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-indigo-300 bg-indigo-500/10 border border-indigo-500/30 rounded-lg"
                                >
                                    {fw}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
