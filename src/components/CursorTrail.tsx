'use client';

import React, { useEffect, useRef, useCallback } from 'react';

interface Dot {
    x: number;
    y: number;
    alpha: number;
}

export const CursorTrail: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const dotsRef = useRef<Dot[]>([]);
    const rafRef = useRef<number>(0);
    const lastPos = useRef({ x: -100, y: -100 });
    const frameCount = useRef(0);

    const handleMouseMove = useCallback((e: MouseEvent) => {
        lastPos.current = { x: e.clientX, y: e.clientY };

        // Only add a dot every 3rd mousemove for minimal trail
        frameCount.current++;
        if (frameCount.current % 3 !== 0) return;

        dotsRef.current.push({
            x: e.clientX,
            y: e.clientY,
            alpha: 0.35,
        });

        if (dotsRef.current.length > 18) {
            dotsRef.current.shift();
        }
    }, []);

    useEffect(() => {
        if ('ontouchstart' in window) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const animate = () => {
            if (!ctx || !canvas) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const dots = dotsRef.current;

            for (let i = dots.length - 1; i >= 0; i--) {
                const d = dots[i];
                d.alpha -= 0.012;

                if (d.alpha <= 0) {
                    dots.splice(i, 1);
                    continue;
                }

                ctx.beginPath();
                ctx.arc(d.x, d.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(165, 180, 252, ${d.alpha})`;
                ctx.fill();
            }

            rafRef.current = requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', resize);
        resize();
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(rafRef.current);
        };
    }, [handleMouseMove]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-[45] pointer-events-none"
        />
    );
};
