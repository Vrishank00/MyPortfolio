'use client';

import React, { useEffect, useState, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Save, Eye, EyeOff, ArrowLeft, ImageIcon, X } from 'lucide-react';
import { BlogNavbar } from '@/components/blog/BlogNavbar';
import { TipTapEditor } from '@/components/blog/TipTapEditor';
import { BlogPost } from '@/lib/blog-types';

function EditorContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const postId = searchParams.get('id');
    const password = searchParams.get('pw') || '';

    const [title, setTitle] = useState('');
    const [excerpt, setExcerpt] = useState('');
    const [coverImage, setCoverImage] = useState('');
    const [content, setContent] = useState('');
    const [tagsInput, setTagsInput] = useState('');
    const [published, setPublished] = useState(true);
    const [saving, setSaving] = useState(false);
    const [loaded, setLoaded] = useState(!postId);

    useEffect(() => {
        if (postId && password) {
            fetch(`/api/blog/${postId}`, {
                headers: { 'x-admin-password': password },
            })
                .then(r => r.json())
                .then((post: BlogPost) => {
                    setTitle(post.title);
                    setExcerpt(post.excerpt);
                    setCoverImage(post.coverImage);
                    setContent(post.content);
                    setTagsInput(post.tags.join(', '));
                    setPublished(post.published);
                    setLoaded(true);
                });
        }
    }, [postId, password]);

    const handleCoverUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const formData = new FormData();
        formData.append('image', file);
        const res = await fetch('/api/blog/upload', {
            method: 'POST',
            headers: { 'x-admin-password': password },
            body: formData,
        });
        if (res.ok) {
            const { url } = await res.json();
            setCoverImage(url);
        }
    }, [password]);

    const handleSave = async () => {
        if (!title.trim()) return alert('Title is required');
        if (!content.trim()) return alert('Content is required');

        setSaving(true);
        const tags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);
        const body = { title, excerpt, coverImage, content, tags, published };

        try {
            if (postId) {
                await fetch(`/api/blog/${postId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
                    body: JSON.stringify(body),
                });
            } else {
                await fetch('/api/blog', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
                    body: JSON.stringify(body),
                });
            }
            router.push(`/admin/blog?pw=${encodeURIComponent(password)}`);
        } catch (err) {
            alert('Failed to save: ' + err);
        } finally {
            setSaving(false);
        }
    };

    if (!loaded) {
        return (
            <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <>
            <BlogNavbar showAdmin />
            <main className="min-h-screen bg-[#0a0a0f] pt-24 pb-16 px-4 sm:px-6">
                <div className="max-w-4xl mx-auto">

                    {/* Header */}
                    <motion.div
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <button
                            onClick={() => router.push(`/admin/blog?pw=${encodeURIComponent(password)}`)}
                            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
                        >
                            <ArrowLeft size={16} />
                            Back to Posts
                        </button>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setPublished(!published)}
                                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${published
                                        ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
                                        : 'text-amber-400 bg-amber-500/10 border-amber-500/30'
                                    }`}
                            >
                                {published ? <Eye size={14} /> : <EyeOff size={14} />}
                                {published ? 'Published' : 'Draft'}
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="flex items-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded-full transition-all"
                            >
                                <Save size={16} />
                                {saving ? 'Saving...' : postId ? 'Update' : 'Publish'}
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        {/* Title */}
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Post title..."
                            className="w-full text-3xl sm:text-4xl font-black text-white bg-transparent placeholder-slate-600 focus:outline-none font-[family-name:var(--font-space-grotesk)] tracking-tight"
                        />

                        {/* Excerpt */}
                        <textarea
                            value={excerpt}
                            onChange={(e) => setExcerpt(e.target.value)}
                            placeholder="Short excerpt / subtitle (optional)..."
                            className="w-full text-lg text-slate-300 bg-transparent placeholder-slate-600 focus:outline-none resize-none leading-relaxed"
                            rows={2}
                        />

                        {/* Cover image */}
                        <div className="glass rounded-xl p-4">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 block">Cover Image</label>
                            {coverImage ? (
                                <div className="relative group">
                                    <img src={coverImage} alt="Cover" className="w-full h-48 object-cover rounded-lg" />
                                    <button
                                        onClick={() => setCoverImage('')}
                                        className="absolute top-2 right-2 p-1.5 bg-red-500/80 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ) : (
                                <label className="flex items-center justify-center gap-3 py-8 border-2 border-dashed border-slate-700/50 rounded-lg cursor-pointer hover:border-indigo-500/50 transition-colors">
                                    <ImageIcon size={20} className="text-slate-500" />
                                    <span className="text-sm text-slate-400">Click to upload cover image</span>
                                    <input type="file" accept="image/*" onChange={handleCoverUpload} className="hidden" />
                                </label>
                            )}
                        </div>

                        {/* Tags */}
                        <div className="glass rounded-xl p-4">
                            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 block">Tags (comma separated)</label>
                            <input
                                type="text"
                                value={tagsInput}
                                onChange={(e) => setTagsInput(e.target.value)}
                                placeholder="Enterprise Architecture, Digital Strategy, IT..."
                                className="w-full px-4 py-2.5 bg-slate-800/40 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 text-sm"
                            />
                        </div>

                        {/* Editor */}
                        <TipTapEditor content={content} onChange={setContent} password={password} />
                    </motion.div>
                </div>
            </main>
        </>
    );
}

export default function EditorPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
        }>
            <EditorContent />
        </Suspense>
    );
}
