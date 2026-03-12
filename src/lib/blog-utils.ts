import fs from 'fs';
import path from 'path';
import { BlogPost, BlogPostMeta } from './blog-types';

const BLOGS_DIR = path.join(process.cwd(), 'src', 'data', 'blogs');

function ensureDir() {
    if (!fs.existsSync(BLOGS_DIR)) {
        fs.mkdirSync(BLOGS_DIR, { recursive: true });
    }
}

export function getAllPosts(includeUnpublished = false): BlogPostMeta[] {
    ensureDir();
    const files = fs.readdirSync(BLOGS_DIR).filter(f => f.endsWith('.json'));
    const posts: BlogPostMeta[] = files.map(file => {
        const raw = fs.readFileSync(path.join(BLOGS_DIR, file), 'utf-8');
        const post: BlogPost = JSON.parse(raw);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { content, ...meta } = post;
        return meta;
    });

    const filtered = includeUnpublished ? posts : posts.filter(p => p.published);
    return filtered.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getPost(id: string): BlogPost | null {
    ensureDir();
    const filePath = path.join(BLOGS_DIR, `${id}.json`);
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
}

export function getPostBySlug(slug: string): BlogPost | null {
    ensureDir();
    const files = fs.readdirSync(BLOGS_DIR).filter(f => f.endsWith('.json'));
    for (const file of files) {
        const raw = fs.readFileSync(path.join(BLOGS_DIR, file), 'utf-8');
        const post: BlogPost = JSON.parse(raw);
        if (post.slug === slug) return post;
    }
    return null;
}

export function savePost(post: BlogPost): void {
    ensureDir();
    const filePath = path.join(BLOGS_DIR, `${post.id}.json`);
    fs.writeFileSync(filePath, JSON.stringify(post, null, 2), 'utf-8');
}

export function deletePost(id: string): boolean {
    ensureDir();
    const filePath = path.join(BLOGS_DIR, `${id}.json`);
    if (!fs.existsSync(filePath)) return false;
    fs.unlinkSync(filePath);
    return true;
}

export function slugify(text: string): string {
    return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .substring(0, 80);
}

export function estimateReadingTime(html: string): number {
    const text = html.replace(/<[^>]*>/g, '');
    const words = text.split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
}
