'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Workflow, Monitor, GraduationCap, Globe, Cloud } from 'lucide-react';
import resumeData from '@/data/resume.json';

const categoryConfig: Record<string, { icon: React.ReactNode; color: string; borderColor: string }> = {
    'People': {
        icon: <Users size={18} />,
        color: 'text-emerald-400',
        borderColor: 'border-emerald-500/30',
    },
    'Process & Frameworks': {
        icon: <Workflow size={18} />,
        color: 'text-indigo-400',
        borderColor: 'border-indigo-500/30',
    },
    'Cloud & AI': {
        icon: <Cloud size={18} />,
        color: 'text-cyan-400',
        borderColor: 'border-cyan-500/30',
    },
    'Technology': {
        icon: <Monitor size={18} />,
        color: 'text-sky-400',
        borderColor: 'border-sky-500/30',
    },
};

export const SkillsAndEducation = () => {
    const { education, skills } = resumeData;
    const skillCategories = Object.entries(skills).filter(([key]) => key !== 'Languages');

    return (
        <section id="skills" className="relative py-28 px-4 sm:px-6 max-w-7xl mx-auto">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

            <motion.div
                className="mb-14 relative z-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
            >
                <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-400 mb-4 block">
                    Capabilities
                </span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white font-[family-name:var(--font-space-grotesk)]">
                    Expertise <span className="text-gradient">Matrix</span>
                </h2>
            </motion.div>

            {/* Skill categories — horizontal rows */}
            <div className="space-y-4 relative z-10 mb-8">
                {skillCategories.map(([category, items], catIdx) => {
                    const config = categoryConfig[category] || { icon: <Workflow size={18} />, color: 'text-slate-400', borderColor: 'border-slate-500/30' };
                    return (
                        <motion.div
                            key={category}
                            className={`glass rounded-2xl p-5 md:p-6 border-l-4 ${config.borderColor}`}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ delay: catIdx * 0.1 }}
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                                {/* Category label */}
                                <div className="flex items-center gap-2.5 sm:min-w-[200px] flex-shrink-0">
                                    <span className={config.color}>{config.icon}</span>
                                    <h3 className="text-base font-bold text-white font-[family-name:var(--font-space-grotesk)] whitespace-nowrap">
                                        {category}
                                    </h3>
                                </div>
                                {/* Skill chips */}
                                <div className="flex flex-wrap gap-2">
                                    {(items as string[]).map((skill, i) => (
                                        <motion.span
                                            key={skill}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: catIdx * 0.08 + i * 0.02, duration: 0.25 }}
                                            className="px-3 py-1.5 text-sm font-medium text-slate-200 bg-slate-800/60 border border-slate-700/50 rounded-xl hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-white transition-all cursor-default"
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Education + Languages row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 relative z-10">
                <motion.div
                    className="glass rounded-2xl p-6"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="flex items-center gap-3 mb-5">
                        <div className="p-2 bg-sky-500/15 rounded-xl">
                            <GraduationCap className="text-sky-400" size={18} />
                        </div>
                        <h3 className="text-base font-bold text-white font-[family-name:var(--font-space-grotesk)]">Education</h3>
                    </div>
                    {education.map((edu, i) => (
                        <div key={i} className="relative pl-5 border-l-2 border-slate-700">
                            <div className="absolute w-3 h-3 bg-[#0a0a0f] border-2 border-sky-400 rounded-full -left-[7px] top-1" />
                            <h4 className="text-sm font-bold text-white mb-1 leading-snug">{edu.degree}</h4>
                            <p className="text-indigo-400 font-medium mb-1.5 text-sm">{edu.school}</p>
                            <span className="inline-block text-xs font-mono text-slate-400 px-2.5 py-1 bg-slate-800/50 rounded-lg border border-slate-700/50">
                                {edu.dates}
                            </span>
                        </div>
                    ))}
                </motion.div>

                <motion.div
                    className="glass rounded-2xl p-6"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: 0.25 }}
                >
                    <div className="flex items-center gap-3 mb-5">
                        <div className="p-2 bg-emerald-500/15 rounded-xl">
                            <Globe className="text-emerald-400" size={18} />
                        </div>
                        <h3 className="text-base font-bold text-white font-[family-name:var(--font-space-grotesk)]">Languages</h3>
                    </div>
                    {skills.Languages.map((lang, i) => (
                        <span key={i} className="text-slate-300 text-sm">{lang}</span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
