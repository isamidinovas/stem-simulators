import React, { useRef, useEffect, useMemo } from 'react';
import type { GasSimState, GasParticle } from '../types';

interface GasSimulationCanvasProps {
    simState: GasSimState;
    pressure: number;
}

const PARTICLE_COUNT_PER_MOLE = 50;
const MAX_PARTICLES = 500;
const BASE_VELOCITY = 0.5;
const COLORS = ['#38bdf8', '#f87171', '#fbbf24', '#a78bfa', '#4ade80'];

export const GasSimulationCanvas: React.FC<GasSimulationCanvasProps> = ({ simState }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const animationFrameId = useRef<number>();
    const particlesRef = useRef<GasParticle[]>([]);
    const simStateRef = useRef(simState);

    // Always keep the ref up to date with the latest props from the parent component
    useEffect(() => {
        simStateRef.current = simState;
    }, [simState]);

    const particleCount = useMemo(() => Math.min(Math.round(simState.moles * PARTICLE_COUNT_PER_MOLE), MAX_PARTICLES), [simState.moles]);

    // Initialize or update particles when the 'moles' count changes
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const currentCount = particlesRef.current.length;
        if (particleCount > currentCount) {
            for (let i = 0; i < particleCount - currentCount; i++) {
                particlesRef.current.push({
                    x: Math.random() * (canvas.width - 12) + 6,
                    y: canvas.height / 2 + Math.random() * canvas.height / 2, // Start in the bottom half
                    vx: (Math.random() - 0.5) * 50,
                    vy: (Math.random() - 0.5) * 50,
                    color: COLORS[Math.floor(Math.random() * COLORS.length)],
                });
            }
        } else if (particleCount < currentCount) {
            particlesRef.current.splice(particleCount);
        }

    }, [particleCount]);
    
    // Main animation loop effect. Runs only once on mount.
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const animate = () => {
            // Read the latest state from the ref on each frame
            const { volume, temperature } = simStateRef.current;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                animationFrameId.current = requestAnimationFrame(animate);
                return;
            };

            // --- Piston position ---
            const maxVolume = 25; // Corresponds to control panel min/max
            const minVolume = 5;
            const volumeRatio = 1 - ((volume - minVolume) / (maxVolume - minVolume));
            const pistonY = (canvas.height * 0.8 * volumeRatio) + (canvas.height * 0.1);

            // --- Update Logic ---
            const tempFactor = Math.sqrt(temperature / 298) * BASE_VELOCITY;
            particlesRef.current.forEach(p => {
                p.x += p.vx * 0.016 * tempFactor;
                p.y += p.vy * 0.016 * tempFactor;

                // Wall collisions
                if (p.x <= 6 || p.x >= canvas.width - 6) {
                    p.vx *= -1;
                    p.x = Math.max(6, Math.min(p.x, canvas.width - 6));
                }
                // Piston/Bottom collisions
                if (p.y <= pistonY + 6) {
                     p.vy *= -1;
                     p.y = pistonY + 6;
                }
                if(p.y >= canvas.height - 6) {
                     p.vy *= -1;
                     p.y = canvas.height - 6;
                }
            });

            // --- Draw Logic ---
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw container
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 4;
            ctx.strokeRect(2, pistonY, canvas.width - 4, canvas.height - pistonY - 2);

            // Draw piston
            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(0, pistonY - 10, canvas.width, 10);
            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(canvas.width/2 - 15, 0, 30, pistonY - 10);
            
            // Draw particles
            particlesRef.current.forEach(p => {
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, 4, 0, 2 * Math.PI);
                ctx.fill();
            });
            
            animationFrameId.current = requestAnimationFrame(animate);
        };
        
        animationFrameId.current = requestAnimationFrame(animate);

        return () => {
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
        };
    }, []); // Empty dependency array ensures this effect runs only once on mount.

    // Effect for initial setup and handling window resize
    useEffect(() => {
        const setupCanvas = () => {
            const canvas = canvasRef.current;
            if (!canvas || !containerRef.current) return;
            const { clientWidth, clientHeight } = containerRef.current;
            canvas.width = clientWidth;
            canvas.height = clientHeight;
    
            // Reset particle positions on resize to keep them within bounds
            particlesRef.current.forEach(p => {
                p.x = Math.random() * (canvas.width - 12) + 6;
                p.y = canvas.height * 0.5 + Math.random() * canvas.height * 0.5;
            });
        };

        setupCanvas();
        window.addEventListener('resize', setupCanvas);
        return () => window.removeEventListener('resize', setupCanvas);
    }, []);

    return (
        <div ref={containerRef} className="w-full aspect-[4/3] bg-slate-800 rounded-lg shadow-inner relative overflow-hidden border border-slate-700">
            <canvas ref={canvasRef} />
        </div>
    );
};
