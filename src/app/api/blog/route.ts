import { NextRequest, NextResponse } from 'next/server';
import { getAllPosts, savePost, slugify, estimateReadingTime } from '@/lib/blog-utils';
import { BlogPost } from '@/lib/blog-types';
import { v4 as uuidv4 } from 'uuid';

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const includeUnpublished = searchParams.get('all') === 'true';
    const password = req.headers.get('x-admin-password');

    const showAll = includeUnpublished && password === process.env.BLOG_ADMIN_PASSWORD;
    const posts = getAllPosts(showAll);
    return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
    const password = req.headers.get('x-admin-password');
    if (password !== process.env.BLOG_ADMIN_PASSWORD) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { title, excerpt, coverImage, content, tags, published } = body;

    if (!title || !content) {
        return NextResponse.json({ error: 'Title and content are required' }, { status: 400 });
    }

    const now = new Date().toISOString();
    const post: BlogPost = {
        id: uuidv4(),
        title,
        slug: slugify(title),
        excerpt: excerpt || '',
        coverImage: coverImage || '',
        content,
        tags: tags || [],
        publishedAt: now,
        updatedAt: now,
        published: published ?? true,
        readingTime: estimateReadingTime(content),
    };

    savePost(post);
    return NextResponse.json(post, { status: 201 });
}
