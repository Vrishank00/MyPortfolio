import { NextRequest, NextResponse } from 'next/server';
import { getPost, savePost, deletePost, slugify, estimateReadingTime } from '@/lib/blog-utils';

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const post = getPost(id);
    if (!post) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(post);
}

export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const password = req.headers.get('x-admin-password');
    if (password !== process.env.BLOG_ADMIN_PASSWORD) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const existing = getPost(id);
    if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const body = await req.json();
    const updated = {
        ...existing,
        ...body,
        id: existing.id,
        slug: body.title ? slugify(body.title) : existing.slug,
        updatedAt: new Date().toISOString(),
        readingTime: body.content ? estimateReadingTime(body.content) : existing.readingTime,
    };

    savePost(updated);
    return NextResponse.json(updated);
}

export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const password = req.headers.get('x-admin-password');
    if (password !== process.env.BLOG_ADMIN_PASSWORD) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const deleted = deletePost(id);
    if (!deleted) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true });
}
