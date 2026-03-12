'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PenTool, Search } from 'lucide-react';
import { BlogNavbar } from '@/components/blog/BlogNavbar';
import { BlogCard } from '@/components/blog/BlogCard';
import { BlogPostMeta } from '@/lib/blog-types';

export default function BlogPage() {
    const [posts, setPosts] = useState<BlogPostMeta[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedTag, setSelectedTag] = useState<string | null>(null);

    useEffect(() => {
        fetch('/api/blog')
            .then(r => r.json())
            .then(data => {
                setPosts(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const allTags = Array.from(new Set(posts.flatMap(p => p.tags)));

    const filtered = posts.filter(p => {
        const matchesSearch = !search ||
            p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.excerpt.toLowerCase().includes(search.toLowerCase());
        const matchesTag = !selectedTag || p.tags.includes(selectedTag);
        return matchesSearch && matchesTag;
    });

    return (
        <>
            <BlogNavbar />
            <main className="min-h-screen bg-[#0a0a0f] pt-24 pb-16 px-4 sm:px-6">
                <div className="max-w-5xl mx-auto">

                    {/* Header */}
                    <motion.div
                        className="mb-10"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-400 mb-3 block">
                            Insights
                        </span>
                        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white font-[family-name:var(--font-space-grotesk)] mb-4">
                            Blog & <span className="text-gradient">Thoughts</span>
                        </h1>
                        <p className="text-slate-400 text-lg max-w-2xl">
                            Insights from my work in digital strategy, enterprise architecture, and technology consulting.
                        </p>
                    </motion.div>

                    {/* Search + Tags */}
                    <motion.div
                        className="mb-10 space-y-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="relative max-w-md">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search posts..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-11 pr-4 py-3 bg-slate-800/40 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors text-sm"
                            />
                        </div>
                        {allTags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={() => setSelectedTag(null)}
                                    className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors ${!selectedTag
                                            ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                                            : 'text-slate-400 bg-slate-800/40 border border-slate-700/50 hover:text-white'
                                        }`}
                                >
                                    All
                                </button>
                                {allTags.map(tag => (
                                    <button
                                        key={tag}
                                        onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                                        className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors ${selectedTag === tag
                                                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                                                : 'text-slate-400 bg-slate-800/40 border border-slate-700/50 hover:text-white'
                                            }`}
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    {/* Posts grid */}
                    {loading ? (
                        <div className="text-center py-20">
                            <div className="inline-block w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : filtered.length === 0 ? (
                        <motion.div
                            className="text-center py-20"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <div className="inline-flex p-4 bg-slate-800/40 rounded-2xl mb-4">
                                <PenTool className="text-slate-500" size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">No posts yet</h3>
                            <p className="text-slate-400">Check back soon for new insights and articles.</p>
                        </motion.div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filtered.map((post, i) => (
                                <BlogCard key={post.id} post={post} index={i} />
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}
