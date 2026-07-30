'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, PenTool } from 'lucide-react';

interface BlogNavbarProps {
    showAdmin?: boolean;
}

export const BlogNavbar: React.FC<BlogNavbarProps> = ({ showAdmin }) => {
    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-slate-800/50"
        >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                <Link
                    href="/"
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                >
                    <ArrowLeft size={18} />
                    <span className="text-base font-bold text-gradient font-[family-name:var(--font-space-grotesk)]">
                        Vrishank Mahajan
                    </span>
                </Link>

                <div className="flex items-center gap-3">
                    <Link
                        href="/blog"
                        className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors rounded-lg"
                    >
                        Blog
                    </Link>
                    {showAdmin && (
                        <Link
                            href="/admin/blog"
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors rounded-lg"
                        >
                            <PenTool size={14} />
                            Admin
                        </Link>
                    )}
                    <a
                        href="/Vrishank_Mahajan_Cloud_AI_EA_Resume.pdf"
                        download
                        className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-full transition-all"
                    >
                        <Download size={14} />
                        <span className="hidden sm:inline">Resume</span>
                    </a>
                </div>
            </div>
        </motion.nav>
    );
};
