'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

interface AdminGuardProps {
    children: React.ReactNode;
    onAuthenticated: (password: string) => void;
    password: string | null;
}

export const AdminGuard: React.FC<AdminGuardProps> = ({ children, onAuthenticated, password }) => {
    const [input, setInput] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    if (password) return <>{children}</>;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/blog/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password: input }),
            });
            if (res.ok) {
                onAuthenticated(input);
            } else {
                setError('Incorrect password');
            }
        } catch {
            setError('Connection error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-2xl p-8 w-full max-w-sm text-center"
            >
                <div className="mb-6 inline-flex p-4 bg-indigo-500/15 rounded-2xl">
                    <Lock className="text-indigo-400" size={32} />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2 font-[family-name:var(--font-space-grotesk)]">
                    Admin Access
                </h1>
                <p className="text-slate-400 text-sm mb-6">Enter password to manage blog posts</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="password"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter password"
                        className="w-full px-4 py-3 bg-slate-800/60 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30 transition-colors"
                    />
                    {error && <p className="text-red-400 text-sm">{error}</p>}
                    <button
                        type="submit"
                        disabled={loading || !input}
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white font-semibold rounded-xl transition-all"
                    >
                        {loading ? 'Verifying...' : 'Unlock'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};
