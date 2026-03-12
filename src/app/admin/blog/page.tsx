'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Plus, Edit3, Trash2, Eye, EyeOff, FileText } from 'lucide-react';
import { BlogNavbar } from '@/components/blog/BlogNavbar';
import { AdminGuard } from '@/components/blog/AdminGuard';
import { BlogPostMeta } from '@/lib/blog-types';

export default function AdminBlogPage() {
    const [password, setPassword] = useState<string | null>(null);
    const [posts, setPosts] = useState<BlogPostMeta[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchPosts = async (pw: string) => {
        setLoading(true);
        const res = await fetch('/api/blog?all=true', {
            headers: { 'x-admin-password': pw },
        });
        const data = await res.json();
        setPosts(data);
        setLoading(false);
    };

    useEffect(() => {
        if (password) fetchPosts(password);
    }, [password]);

    const handleDelete = async (id: string) => {
        if (!password) return;
        if (!confirm('Delete this post permanently?')) return;
        await fetch(`/api/blog/${id}`, {
            method: 'DELETE',
            headers: { 'x-admin-password': password },
        });
        fetchPosts(password);
    };

    return (
        <AdminGuard password={password} onAuthenticated={(pw) => setPassword(pw)}>
            <BlogNavbar showAdmin />
            <main className="min-h-screen bg-[#0a0a0f] pt-24 pb-16 px-4 sm:px-6">
                <div className="max-w-5xl mx-auto">

                    {/* Header */}
                    <motion.div
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div>
                            <span className="text-xs font-bold tracking-[0.3em] uppercase text-indigo-400 mb-3 block">
                                Admin
                            </span>
                            <h1 className="text-3xl sm:text-4xl font-black text-white font-[family-name:var(--font-space-grotesk)]">
                                Manage <span className="text-gradient">Posts</span>
                            </h1>
                        </div>
                        <Link
                            href={`/admin/blog/editor?pw=${encodeURIComponent(password || '')}`}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full transition-all hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                        >
                            <Plus size={18} />
                            New Post
                        </Link>
                    </motion.div>

                    {loading ? (
                        <div className="text-center py-20">
                            <div className="inline-block w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : posts.length === 0 ? (
                        <motion.div className="text-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <FileText className="mx-auto text-slate-600 mb-4" size={48} />
                            <h3 className="text-xl font-bold text-white mb-2">No posts yet</h3>
                            <p className="text-slate-400 mb-6">Create your first blog post to get started.</p>
                            <Link
                                href={`/admin/blog/editor?pw=${encodeURIComponent(password || '')}`}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-full"
                            >
                                <Plus size={18} />
                                Create Post
                            </Link>
                        </motion.div>
                    ) : (
                        <div className="space-y-3">
                            {posts.map((post, i) => (
                                <motion.div
                                    key={post.id}
                                    className="glass rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1.5">
                                            {post.published ? (
                                                <Eye size={14} className="text-emerald-400 flex-shrink-0" />
                                            ) : (
                                                <EyeOff size={14} className="text-amber-400 flex-shrink-0" />
                                            )}
                                            <span className={`text-[10px] font-bold uppercase tracking-wider ${post.published ? 'text-emerald-400' : 'text-amber-400'}`}>
                                                {post.published ? 'Published' : 'Draft'}
                                            </span>
                                        </div>
                                        <h3 className="text-base font-bold text-white truncate">{post.title}</h3>
                                        <p className="text-xs text-slate-500 mt-1">
                                            {new Date(post.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                                            {' · '}{post.readingTime} min read
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        <Link
                                            href={`/admin/blog/editor?id=${post.id}&pw=${encodeURIComponent(password || '')}`}
                                            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800/60 border border-slate-700/50 rounded-lg hover:border-indigo-500/50 hover:text-white transition-colors"
                                        >
                                            <Edit3 size={14} />
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(post.id)}
                                            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </AdminGuard>
    );
}
