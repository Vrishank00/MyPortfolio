'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const ClientLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [showSplash, setShowSplash] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setShowSplash(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <AnimatePresence mode="wait">
                {showSplash && (
                    <motion.div
                        key="splash"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.5, ease: 'easeInOut' } }}
                        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0f]"
                    >
                        {/* Monogram */}
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                            className="relative mb-10"
                        >
                            <div className="relative flex items-center justify-center w-28 h-28">
                                {/* Outer ring */}
                                <motion.div
                                    className="absolute inset-0 rounded-full border border-indigo-500/40"
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                                />
                                {/* Inner ring */}
                                <motion.div
                                    className="absolute inset-3 rounded-full border-t-2 border-sky-400/60"
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                                />
                                {/* Monogram text */}
                                <span className="text-4xl font-bold tracking-[0.2em] text-gradient font-[var(--font-space-grotesk)]">
                                    VM
                                </span>
                            </div>
                        </motion.div>

                        {/* Loading bar */}
                        <div className="w-56 h-[2px] bg-slate-800/50 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '100%' }}
                                transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                                className="h-full bg-gradient-to-r from-indigo-500 via-sky-400 to-indigo-500"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: showSplash ? 0 : 1 }}
                transition={{ duration: 0.6 }}
                className="relative z-10"
            >
                {children}
            </motion.div>
        </>
    );
};
