import React, { useEffect, useRef } from 'react';
import luxuryBg from '../../assets/luxury-bg-bokeh.png';
import './PremiumBackground.css';

export const PremiumBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener('resize', resize);
        resize();

        // Particles
        const particles: Array<{
            x: number;
            y: number;
            size: number;
            speedX: number;
            speedY: number;
            opacity: number;
            pulse: number;
            color: string;
        }> = [];

        // Creatures (Glowing Orbs)
        const creatures: Array<{
            x: number;
            y: number;
            radius: number;
            vx: number;
            vy: number;
            hue: number;
            angle: number;
        }> = [];

        // Shooting stars
        const shootingStars: Array<{
            x: number;
            y: number;
            length: number;
            speed: number;
            angle: number;
            opacity: number;
        }> = [];

        // Create particles (increased count)
        for (let i = 0; i < 100; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.3,
                speedY: (Math.random() - 0.5) * 0.3,
                opacity: Math.random() * 0.5 + 0.3,
                pulse: Math.random() * 0.02,
                color: Math.random() > 0.8 ? '#ffffff' : '#ffd700'
            });
        }

        // Create creatures
        for (let i = 0; i < 6; i++) {
            creatures.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 60 + 40,
                vx: (Math.random() - 0.5) * 1.5,
                vy: (Math.random() - 0.5) * 1.5,
                hue: 45 + Math.random() * 10, // Gold to Orange
                angle: Math.random() * Math.PI * 2
            });
        }

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // 1. Draw Creatures (bottom layer, heavy glow)
            ctx.globalCompositeOperation = 'lighter';
            creatures.forEach(c => {
                c.x += c.vx;
                c.y += c.vy;
                c.angle += 0.005;

                // Organic movement
                c.vx += Math.sin(c.angle) * 0.02;
                c.vy += Math.cos(c.angle) * 0.02;

                // Bounce
                if (c.x < -100 || c.x > width + 100) c.vx *= -1;
                if (c.y < -100 || c.y > height + 100) c.vy *= -1;

                // Max speed limit
                const speed = Math.sqrt(c.vx * c.vx + c.vy * c.vy);
                if (speed > 2) {
                    c.vx = (c.vx / speed) * 2;
                    c.vy = (c.vy / speed) * 2;
                }

                const gradient = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.radius * 2);
                gradient.addColorStop(0, `hsla(${c.hue}, 100%, 70%, 0.15)`);
                gradient.addColorStop(0.4, `hsla(${c.hue}, 100%, 50%, 0.05)`);
                gradient.addColorStop(1, 'transparent');

                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(c.x, c.y, c.radius * 2, 0, Math.PI * 2);
                ctx.fill();
            });

            // 2. Draw Particles
            ctx.globalCompositeOperation = 'source-over';
            particles.forEach(p => {
                p.x += p.speedX;
                p.y += p.speedY;
                p.opacity += p.pulse;

                if (p.opacity > 1 || p.opacity < 0.2) p.pulse *= -1;

                // Wrap around
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                ctx.shadowBlur = p.color === '#ffd700' ? 15 : 5;
                ctx.shadowColor = p.color;
                ctx.fillStyle = p.color === '#ffffff'
                    ? `rgba(255, 255, 255, ${p.opacity})`
                    : `rgba(255, 215, 0, ${p.opacity})`;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            });
            ctx.shadowBlur = 0;

            // 3. Draw Shooting Stars
            if (Math.random() < 0.015 && shootingStars.length < 5) {
                shootingStars.push({
                    x: Math.random() * width,
                    y: Math.random() * height * 0.8,
                    length: Math.random() * 100 + 50,
                    speed: Math.random() * 15 + 15,
                    angle: Math.PI / 4 + (Math.random() * 0.2 - 0.1),
                    opacity: 1
                });
            }

            for (let i = shootingStars.length - 1; i >= 0; i--) {
                const s = shootingStars[i];
                s.x += Math.cos(s.angle) * s.speed;
                s.y += Math.sin(s.angle) * s.speed;
                s.opacity -= 0.02;

                if (s.opacity <= 0 || s.x > width || s.y > height) {
                    shootingStars.splice(i, 1);
                    continue;
                }

                const gradient = ctx.createLinearGradient(
                    s.x, s.y,
                    s.x - Math.cos(s.angle) * s.length,
                    s.y - Math.sin(s.angle) * s.length
                );
                gradient.addColorStop(0, `rgba(255, 230, 150, ${s.opacity})`);
                gradient.addColorStop(1, `rgba(255, 215, 0, 0)`);

                ctx.lineWidth = 2.5;
                ctx.strokeStyle = gradient;
                ctx.beginPath();
                ctx.moveTo(s.x, s.y);
                ctx.lineTo(
                    s.x - Math.cos(s.angle) * s.length,
                    s.y - Math.sin(s.angle) * s.length
                );
                ctx.stroke();

                // Bright head
                ctx.shadowBlur = 20;
                ctx.shadowColor = '#fff';
                ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
                ctx.beginPath();
                ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
            }

            requestAnimationFrame(animate);
        };

        const animId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animId);
        };
    }, []);

    return (
        <div className="premium-bg-container">
            <div
                className="bg-image"
                style={{ backgroundImage: `url(${luxuryBg})` }}
            />
            <div className="bg-gradient-overlay" />
            <canvas className="bg-canvas" ref={canvasRef} />
            <div className="bg-noise" />
            <div className="bg-light-beams">
                <div className="beam beam-1" />
                <div className="beam beam-2" />
                <div className="beam beam-3" />
            </div>
        </div>
    );
};
