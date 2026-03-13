'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Linkedin, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import resumeData from '@/data/resume.json';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const infoCards = [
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

const inputVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
    }),
};

const successVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { type: 'spring' as const, stiffness: 200, damping: 15 },
    },
    exit: {
        opacity: 0,
        scale: 0.8,
        transition: { duration: 0.3 },
    },
};

const shakeVariants = {
    shake: {
        x: [0, -10, 10, -10, 10, -5, 5, 0],
        transition: { duration: 0.5 },
    },
};

export const ContactFooter = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [status, setStatus] = useState<FormStatus>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMessage('');

        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    access_key: '07de436b-5c33-42a3-9fb2-a6183a4c01bf',
                    name: formData.name,
                    email: formData.email,
                    subject: formData.subject || 'New Portfolio Contact',
                    message: formData.message,
                }),
            });

            const data = await res.json();

            if (data.success) {
                setStatus('success');
                setFormData({ name: '', email: '', subject: '', message: '' });
                setTimeout(() => setStatus('idle'), 4000);
            } else {
                throw new Error(data.message || 'Something went wrong');
            }
        } catch (err) {
            setStatus('error');
            setErrorMessage(err instanceof Error ? err.message : 'Failed to send message. Please try again.');
            setTimeout(() => setStatus('idle'), 4000);
        }
    };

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
                    <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-lg mx-auto">
                        Have a project in mind or just want to say hello? Drop me a message and I&apos;ll get back to you shortly.
                    </p>
                </motion.div>

                {/* Two-column layout */}
                <div className="grid lg:grid-cols-5 gap-6 sm:gap-8 mb-16 sm:mb-20">
                    {/* Form — takes 3 cols */}
                    <motion.div
                        className="lg:col-span-3"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="glass rounded-2xl p-6 sm:p-8 relative overflow-hidden">
                            {/* Subtle corner glow */}
                            <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                            <AnimatePresence mode="wait">
                                {status === 'success' ? (
                                    <motion.div
                                        key="success"
                                        variants={successVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        className="flex flex-col items-center justify-center py-12 sm:py-16"
                                    >
                                        <motion.div
                                            className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}
                                        >
                                            <motion.div
                                                initial={{ scale: 0, rotate: -90 }}
                                                animate={{ scale: 1, rotate: 0 }}
                                                transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.4 }}
                                            >
                                                <CheckCircle size={40} className="text-emerald-400" />
                                            </motion.div>
                                        </motion.div>
                                        <motion.h3
                                            className="text-xl sm:text-2xl font-bold text-white mb-2 font-[family-name:var(--font-space-grotesk)]"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.5 }}
                                        >
                                            Message Sent!
                                        </motion.h3>
                                        <motion.p
                                            className="text-slate-400 text-sm"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.6 }}
                                        >
                                            Thank you! I&apos;ll get back to you soon.
                                        </motion.p>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        onSubmit={handleSubmit}
                                        variants={status === 'error' ? shakeVariants : undefined}
                                        animate={status === 'error' ? 'shake' : undefined}
                                        className="space-y-5"
                                    >
                                        {/* Name & Email row */}
                                        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                                            <motion.div
                                                custom={0}
                                                variants={inputVariants}
                                                initial="hidden"
                                                whileInView="visible"
                                                viewport={{ once: true }}
                                            >
                                                <label htmlFor="contact-name" className="block text-xs font-bold tracking-wider uppercase text-slate-400 mb-2">
                                                    Name <span className="text-indigo-400">*</span>
                                                </label>
                                                <input
                                                    id="contact-name"
                                                    type="text"
                                                    name="name"
                                                    required
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    placeholder="Your name"
                                                    className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/70 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-300"
                                                />
                                            </motion.div>
                                            <motion.div
                                                custom={1}
                                                variants={inputVariants}
                                                initial="hidden"
                                                whileInView="visible"
                                                viewport={{ once: true }}
                                            >
                                                <label htmlFor="contact-email" className="block text-xs font-bold tracking-wider uppercase text-slate-400 mb-2">
                                                    Email <span className="text-indigo-400">*</span>
                                                </label>
                                                <input
                                                    id="contact-email"
                                                    type="email"
                                                    name="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    placeholder="your@email.com"
                                                    className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/70 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-300"
                                                />
                                            </motion.div>
                                        </div>

                                        {/* Subject */}
                                        <motion.div
                                            custom={2}
                                            variants={inputVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                        >
                                            <label htmlFor="contact-subject" className="block text-xs font-bold tracking-wider uppercase text-slate-400 mb-2">
                                                Subject
                                            </label>
                                            <input
                                                id="contact-subject"
                                                type="text"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                placeholder="What's this about?"
                                                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/70 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-300"
                                            />
                                        </motion.div>

                                        {/* Message */}
                                        <motion.div
                                            custom={3}
                                            variants={inputVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                        >
                                            <label htmlFor="contact-message" className="block text-xs font-bold tracking-wider uppercase text-slate-400 mb-2">
                                                Message <span className="text-indigo-400">*</span>
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                name="message"
                                                required
                                                rows={5}
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="Tell me about your project, idea, or just say hello..."
                                                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/70 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-300 resize-none"
                                            />
                                        </motion.div>

                                        {/* Error message */}
                                        <AnimatePresence>
                                            {status === 'error' && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="flex items-center gap-2 text-red-400 text-sm"
                                                >
                                                    <AlertCircle size={16} />
                                                    <span>{errorMessage}</span>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        {/* Submit button */}
                                        <motion.div
                                            custom={4}
                                            variants={inputVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                        >
                                            <motion.button
                                                type="submit"
                                                disabled={status === 'submitting'}
                                                whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(99, 102, 241, 0.4), 0 0 60px rgba(99, 102, 241, 0.15)' }}
                                                whileTap={{ scale: 0.98 }}
                                                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-sky-500 text-white text-sm font-bold tracking-wide rounded-xl flex items-center justify-center gap-2.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                            >
                                                {status === 'submitting' ? (
                                                    <>
                                                        <Loader2 size={18} className="animate-spin" />
                                                        Sending...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Send size={18} />
                                                        Send Message
                                                    </>
                                                )}
                                            </motion.button>
                                        </motion.div>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>

                    {/* Info cards — takes 2 cols */}
                    <motion.div
                        className="lg:col-span-2 flex flex-col gap-4"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {infoCards.map((item, i) => {
                            const Wrapper = item.href ? 'a' : 'div';
                            return (
                                <motion.div key={i} whileHover={{ y: -4 }} className="flex-1">
                                    <Wrapper
                                        {...(item.href ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                                        className="glass rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:border-indigo-500/50 transition-all group cursor-pointer h-full justify-center"
                                    >
                                        <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 group-hover:text-sky-400 transition-colors">
                                            {item.icon}
                                        </div>
                                        <span className="text-xs font-bold tracking-wider uppercase text-slate-500">{item.label}</span>
                                        <span className="text-sm text-slate-300 font-medium">{item.value}</span>
                                    </Wrapper>
                                </motion.div>
                            );
                        })}

                        {/* Quick CTA card */}
                        <motion.div whileHover={{ y: -4 }} className="flex-1">
                            <div className="glass rounded-2xl p-6 flex flex-col items-center text-center gap-3 h-full justify-center border-dashed border-slate-700/50">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/20 to-sky-500/20 flex items-center justify-center">
                                    <span className="text-lg">💬</span>
                                </div>
                                <span className="text-xs font-bold tracking-wider uppercase text-slate-500">Response Time</span>
                                <span className="text-sm text-slate-300 font-medium">Usually within 24 hours</span>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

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
