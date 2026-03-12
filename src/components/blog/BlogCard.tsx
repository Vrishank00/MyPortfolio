'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, Clock, Tag } from 'lucide-react';
import { BlogPostMeta } from '@/lib/blog-types';

interface BlogCardProps {
    post: BlogPostMeta;
    index: number;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post, index }) => {
    const date = new Date(post.publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Link href={`/blog/${post.slug}`} className="group block">
                <div className="glass rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300">
                    {/* Cover image */}
                    {post.coverImage && (
                        <div className="relative w-full aspect-[16/9] overflow-hidden">
                            <Image
                                src={post.coverImage}
                                alt={post.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 to-transparent" />
                        </div>
                    )}

                    <div className="p-5 sm:p-6">
                        {/* Tags */}
                        {post.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {post.tags.slice(0, 3).map((tag) => (
                                    <span
                                        key={tag}
                                        className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/20 rounded-full"
                                    >
                                        <Tag size={10} />
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        <h2 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors font-[family-name:var(--font-space-grotesk)] line-clamp-2">
                            {post.title}
                        </h2>

                        {post.excerpt && (
                            <p className="text-sm text-slate-400 leading-relaxed mb-4 line-clamp-2">
                                {post.excerpt}
                            </p>
                        )}

                        <div className="flex items-center gap-4 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1.5">
                                <Calendar size={12} />
                                {date}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Clock size={12} />
                                {post.readingTime} min read
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};
