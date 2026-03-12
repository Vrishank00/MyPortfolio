'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import resumeData from '@/data/resume.json';

const contactItems = [
    {
        icon: <Mail size={20} />,
        label: 'Email',
        value: resumeData.basics.email,
        href: `mailto:${resumeData.basics.email}`,
    },
    {
        icon: <Phone size={20} />,
        label: 'Phone',
        value: resumeData.basics.phone,
        href: `tel:${resumeData.basics.phone}`,
    },
    {
        icon: <Linkedin size={20} />,
        label: 'LinkedIn',
        value: 'vrishankmahajandigital',
        href: resumeData.basics.links[0],
    },
    {
        icon: <MapPin size={20} />,
        label: 'Location',
        value: resumeData.basics.location,
        href: undefined,
    },
];

export const ContactFooter = () => {
    return (
        <section id="contact" className="relative pt-20 sm:pt-28 pb-8 sm:pb-12 px-4 sm:px-6">
            {/* Gradient divider */}
            <div className="max-w-7xl mx-auto mb-12 sm:mb-16">
                <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
            </div>

            <div className="max-w-7xl mx-auto">
                <motion.div
                    className="text-center mb-12 sm:mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                >
                    <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-400 mb-3 sm:mb-4 block">
                        Connect
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white font-[family-name:var(--font-space-grotesk)]">
                        Get In <span className="text-gradient">Touch</span>
                    </h2>
                </motion.div>

                {/* Contact grid */}
                <motion.div
                    className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-16 sm:mb-20"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    {contactItems.map((item, i) => {
                        const Wrapper = item.href ? 'a' : 'div';
                        return (
                            <motion.div key={i} whileHover={{ y: -4 }}>
                                <Wrapper
                                    {...(item.href ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 flex flex-col items-center text-center gap-2 sm:gap-3 hover:border-indigo-500/50 transition-all group cursor-pointer block h-full"
                                >
                                    <div className="p-2 sm:p-3 bg-indigo-500/10 rounded-lg sm:rounded-xl text-indigo-400 group-hover:text-sky-400 transition-colors">
                                        {item.icon}
                                    </div>
                                    <span className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-slate-500">{item.label}</span>
                                    <span className="text-xs sm:text-sm text-slate-300 font-medium break-all">{item.value}</span>
                                </Wrapper>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Copyright */}
                <div className="text-center border-t border-slate-800/50 pt-6 sm:pt-8">
                    <p className="text-xs sm:text-sm text-slate-500">
                        © {new Date().getFullYear()} Vrishank Mahajan · Built with Next.js & Framer Motion
                    </p>
                </div>
            </div>
        </section>
    );
};
