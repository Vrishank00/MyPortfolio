'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    color: string;
}

interface GlowBlob {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    color: string;
    phase: number;
}

const COLORS = [
    'rgba(99, 102, 241, 0.4)',   // indigo
    'rgba(56, 189, 248, 0.35)',  // sky
    'rgba(139, 92, 246, 0.3)',   // violet
    'rgba(255, 255, 255, 0.3)',  // white
];

const BLOB_COLORS = [
    'rgba(99, 102, 241, 0.08)',
    'rgba(56, 189, 248, 0.06)',
    'rgba(139, 92, 246, 0.06)',
];

const AnimatedBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setPrefersReducedMotion(mq.matches);
        const h = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
        mq.addEventListener('change', h);
        return () => mq.removeEventListener('change', h);
    }, []);

    useEffect(() => {
        if (prefersReducedMotion) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let raf: number;
        let particles: Particle[] = [];
        let blobs: GlowBlob[] = [];
        let time = 0;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            init();
        };

        const init = () => {
            const isMobile = window.innerWidth <= 768;
            const count = isMobile ? 40 : 90;
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                radius: Math.random() * 1.8 + 0.4,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
            }));
            blobs = Array.from({ length: 3 }, (_, i) => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.15,
                vy: (Math.random() - 0.5) * 0.15,
                radius: isMobile ? 150 : 250 + Math.random() * 100,
                color: BLOB_COLORS[i % BLOB_COLORS.length],
                phase: Math.random() * Math.PI * 2,
            }));
        };

        const animate = () => {
            if (!ctx || !canvas) return;
            time += 0.005;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw glow blobs
            for (const b of blobs) {
                b.x += b.vx;
                b.y += b.vy;
                if (b.x < -b.radius) b.x = canvas.width + b.radius;
                if (b.x > canvas.width + b.radius) b.x = -b.radius;
                if (b.y < -b.radius) b.y = canvas.height + b.radius;
                if (b.y > canvas.height + b.radius) b.y = -b.radius;

                const pulse = 0.6 + 0.4 * Math.sin(time * 2 + b.phase);
                const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
                grad.addColorStop(0, b.color.replace(/[\d.]+\)$/, `${pulse * 0.12})`));
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.fillRect(b.x - b.radius, b.y - b.radius, b.radius * 2, b.radius * 2);
            }

            // Draw particles
            for (const p of particles) {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > canvas.width) p.vx = -p.vx;
                if (p.y < 0 || p.y > canvas.height) p.vy = -p.vy;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
            }

            // Draw connecting lines
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 140) {
                        const opacity = (1 - dist / 140) * 0.12;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(148, 163, 184, ${opacity})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            raf = requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resize);
        resize();
        animate();
        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(raf);
        };
    }, [prefersReducedMotion]);

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Static gradient base */}
            <div className="absolute inset-0 bg-[#0a0a0f]" />
            <div
                className="absolute inset-0 opacity-60"
                style={{
                    backgroundImage: `
            radial-gradient(ellipse at 20% 50%, rgba(99, 102, 241, 0.08), transparent 50%),
            radial-gradient(ellipse at 80% 20%, rgba(56, 189, 248, 0.06), transparent 50%),
            radial-gradient(ellipse at 50% 80%, rgba(139, 92, 246, 0.05), transparent 50%)
          `,
                }}
            />
            {/* Canvas */}
            {!prefersReducedMotion && (
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
            )}
        </div>
    );
};

export default AnimatedBackground;
