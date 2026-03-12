'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, Tag } from 'lucide-react';
import Link from 'next/link';
import { BlogNavbar } from '@/components/blog/BlogNavbar';
import { BlogContent } from '@/components/blog/BlogContent';
import { BlogPost } from '@/lib/blog-types';

interface Props {
    post: BlogPost;
}

export const BlogPostPage: React.FC<Props> = ({ post }) => {
    const date = new Date(post.publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <>
            <BlogNavbar />
            <main className="min-h-screen bg-[#0a0a0f] pt-20">
                {/* Cover image */}
                {post.coverImage && (
                    <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px]">
                        <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/40 via-transparent to-[#0a0a0f]" />
                    </div>
                )}

                <div className={`max-w-3xl mx-auto px-4 sm:px-6 ${post.coverImage ? '-mt-32 relative z-10' : 'pt-12'}`}>
                    {/* Back link */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mb-6"
                    >
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                        >
                            <ArrowLeft size={16} />
                            Back to Blog
                        </Link>
                    </motion.div>

                    {/* Meta */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        {post.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {post.tags.map(tag => (
                                    <span
                                        key={tag}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/20 rounded-full"
                                    >
                                        <Tag size={10} />
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-4 font-[family-name:var(--font-space-grotesk)] leading-tight">
                            {post.title}
                        </h1>

                        <div className="flex items-center gap-4 text-sm text-slate-400 mb-8 pb-8 border-b border-slate-800/50">
                            <span className="inline-flex items-center gap-1.5">
                                <Calendar size={14} />
                                {date}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Clock size={14} />
                                {post.readingTime} min read
                            </span>
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="pb-20"
                    >
                        <BlogContent html={post.content} />
                    </motion.div>
                </div>
            </main>
        </>
    );
};
