'use client';

import React, { useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import ImageExtension from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import {
    Bold, Italic, Underline as UnderlineIcon, Strikethrough,
    Heading1, Heading2, Heading3,
    List, ListOrdered, Quote, Code, Minus,
    AlignLeft, AlignCenter, AlignRight,
    Link as LinkIcon, ImageIcon, Undo, Redo,
} from 'lucide-react';

interface TipTapEditorProps {
    content: string;
    onChange: (html: string) => void;
    password: string;
}

export const TipTapEditor: React.FC<TipTapEditorProps> = ({ content, onChange, password }) => {
    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit.configure({
                heading: { levels: [1, 2, 3] },
            }),
            ImageExtension.configure({ inline: false, allowBase64: true }),
            Link.configure({ openOnClick: false, autolink: true }),
            Placeholder.configure({ placeholder: 'Start writing your blog post...' }),
            Underline,
            TextAlign.configure({ types: ['heading', 'paragraph'] }),
        ],
        content,
        onUpdate: ({ editor: ed }) => {
            onChange(ed.getHTML());
        },
        editorProps: {
            attributes: {
                class: 'blog-prose focus:outline-none min-h-[400px] px-1',
            },
        },
    });

    const addImage = useCallback(() => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = async () => {
            const file = input.files?.[0];
            if (!file || !editor) return;

            const formData = new FormData();
            formData.append('image', file);

            const res = await fetch('/api/blog/upload', {
                method: 'POST',
                headers: { 'x-admin-password': password },
                body: formData,
            });

            if (res.ok) {
                const { url } = await res.json();
                editor.chain().focus().setImage({ src: url }).run();
            }
        };
        input.click();
    }, [editor, password]);

    const addLink = useCallback(() => {
        if (!editor) return;
        const url = window.prompt('Enter URL');
        if (url) {
            editor.chain().focus().setLink({ href: url }).run();
        }
    }, [editor]);

    if (!editor) return null;

    const ToolBtn: React.FC<{
        onClick: () => void;
        active?: boolean;
        children: React.ReactNode;
        title: string;
    }> = ({ onClick, active, children, title }) => (
        <button
            type="button"
            onClick={onClick}
            title={title}
            className={`p-2 rounded-lg transition-colors ${active
                ? 'bg-indigo-500/20 text-indigo-300'
                : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
        >
            {children}
        </button>
    );

    return (
        <div className="border border-slate-700/50 rounded-2xl overflow-hidden bg-slate-900/30">
            {/* Toolbar */}
            <div className="flex flex-wrap gap-0.5 p-2 border-b border-slate-700/50 bg-slate-800/30">
                <ToolBtn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive('bold')} title="Bold">
                    <Bold size={16} />
                </ToolBtn>
                <ToolBtn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive('italic')} title="Italic">
                    <Italic size={16} />
                </ToolBtn>
                <ToolBtn onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive('underline')} title="Underline">
                    <UnderlineIcon size={16} />
                </ToolBtn>
                <ToolBtn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive('strike')} title="Strikethrough">
                    <Strikethrough size={16} />
                </ToolBtn>

                <div className="w-px h-8 bg-slate-700/50 mx-1 self-center" />

                <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} active={editor.isActive('heading', { level: 1 })} title="Heading 1">
                    <Heading1 size={16} />
                </ToolBtn>
                <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive('heading', { level: 2 })} title="Heading 2">
                    <Heading2 size={16} />
                </ToolBtn>
                <ToolBtn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive('heading', { level: 3 })} title="Heading 3">
                    <Heading3 size={16} />
                </ToolBtn>

                <div className="w-px h-8 bg-slate-700/50 mx-1 self-center" />

                <ToolBtn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive('bulletList')} title="Bullet List">
                    <List size={16} />
                </ToolBtn>
                <ToolBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive('orderedList')} title="Numbered List">
                    <ListOrdered size={16} />
                </ToolBtn>
                <ToolBtn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive('blockquote')} title="Quote">
                    <Quote size={16} />
                </ToolBtn>
                <ToolBtn onClick={() => editor.chain().focus().toggleCodeBlock().run()} active={editor.isActive('codeBlock')} title="Code Block">
                    <Code size={16} />
                </ToolBtn>
                <ToolBtn onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Divider">
                    <Minus size={16} />
                </ToolBtn>

                <div className="w-px h-8 bg-slate-700/50 mx-1 self-center" />

                <ToolBtn onClick={() => editor.chain().focus().setTextAlign('left').run()} active={editor.isActive({ textAlign: 'left' })} title="Align Left">
                    <AlignLeft size={16} />
                </ToolBtn>
                <ToolBtn onClick={() => editor.chain().focus().setTextAlign('center').run()} active={editor.isActive({ textAlign: 'center' })} title="Align Center">
                    <AlignCenter size={16} />
                </ToolBtn>
                <ToolBtn onClick={() => editor.chain().focus().setTextAlign('right').run()} active={editor.isActive({ textAlign: 'right' })} title="Align Right">
                    <AlignRight size={16} />
                </ToolBtn>

                <div className="w-px h-8 bg-slate-700/50 mx-1 self-center" />

                <ToolBtn onClick={addLink} active={editor.isActive('link')} title="Add Link">
                    <LinkIcon size={16} />
                </ToolBtn>
                <ToolBtn onClick={addImage} title="Insert Image">
                    <ImageIcon size={16} />
                </ToolBtn>

                <div className="w-px h-8 bg-slate-700/50 mx-1 self-center" />

                <ToolBtn onClick={() => editor.chain().focus().undo().run()} title="Undo">
                    <Undo size={16} />
                </ToolBtn>
                <ToolBtn onClick={() => editor.chain().focus().redo().run()} title="Redo">
                    <Redo size={16} />
                </ToolBtn>
            </div>

            {/* Editor */}
            <div className="p-4 sm:p-6">
                <EditorContent editor={editor} />
            </div>
        </div>
    );
};
