'use client';

import React from 'react';

interface BlogContentProps {
    html: string;
}

export const BlogContent: React.FC<BlogContentProps> = ({ html }) => {
    return (
        <div
            className="blog-prose"
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
};
