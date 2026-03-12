import { getPostBySlug } from '@/lib/blog-utils';
import { notFound } from 'next/navigation';
import { BlogPostPage } from './BlogPostPage';

export const dynamic = 'force-dynamic';

export default async function BlogSlugPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post || !post.published) return notFound();
    return <BlogPostPage post={post} />;
}
