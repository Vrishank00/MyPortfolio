export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    coverImage: string;
    content: string;
    tags: string[];
    publishedAt: string;
    updatedAt: string;
    published: boolean;
    readingTime: number;
}

export type BlogPostMeta = Omit<BlogPost, 'content'>;
