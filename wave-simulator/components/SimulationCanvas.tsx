
import React, { useRef, useEffect } from 'react';
import { Wave, SimulationMode, WaveType, PlaybackSpeed, Medium } from '../types';

// Fix: Define SimulationCanvasProps interface to resolve TypeScript error.
interface SimulationCanvasProps {
    waves: Wave[];
    waveSpeed: number;
    playbackSpeed: PlaybackSpeed;
    simulationMode: SimulationMode;
    waveType: WaveType;
    medium: Medium;
}



export const SimulationCanvas: React.FC<SimulationCanvasProps> = ({ waves, waveSpeed, playbackSpeed, simulationMode, waveType }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationFrameId = useRef<number | null>(null);
    const time = useRef(0);
    const lastTimestamp = useRef(0);
    const particleCount = 50;
    const particles = useRef<{ x: number, y: number }[]>([]);

    const draw = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
        ctx.clearRect(0, 0, width, height);
        const centerY = height / 2;

        // Draw grid
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 1; i < 10; i++) {
            ctx.moveTo(i * width / 10, 0); ctx.lineTo(i * width / 10, height);
            ctx.moveTo(0, i * height / 10); ctx.lineTo(width, i * height / 10);
        }
        ctx.stroke();

        // Draw axis
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, centerY); ctx.lineTo(width, centerY);
        ctx.stroke();
        
        if (simulationMode === 'RESONANCE') {
            ctx.fillStyle = 'rgba(0, 183, 255, 0.2)';
            ctx.fillRect(0, 0, 10, height);
            ctx.fillRect(width - 10, 0, 10, height);
        }

        const verticalPixelsPerMeter = height / 6; // Vertical scaling: canvas height represents 6 meters for amplitude

        const viewWidthMeters = 400; // Fixed physical width for consistent scaling
        const horizontalPixelsPerMeter = width / viewWidthMeters;


        waves.forEach(wave => {
            if (!wave.enabled) return;
            
            const wavelength = waveSpeed / wave.frequency;
            const omega = 2 * Math.PI * wave.frequency;
            const amp = wave.amplitude * verticalPixelsPerMeter;

            const wavelengthInPixels = wavelength * horizontalPixelsPerMeter;
            const k = (2 * Math.PI) / wavelengthInPixels;


            const getTransverseY = (x: number) => {
                if (simulationMode === 'STANDING_WAVE' || simulationMode === 'RESONANCE') {
                    return 2 * amp * Math.sin(k * x) * Math.cos(omega * time.current);
                }
                return amp * Math.sin(k * x - omega * time.current);
            };

            if (waveType === 'LONGITUDINAL' && simulationMode !== 'COMPARE') {
                particles.current.forEach((particle) => {
                    const x = particle.x * width;
                    const displacement = amp/2 * Math.sin(k * x - omega * time.current);
                    ctx.beginPath();
                    ctx.arc(x + displacement, particle.y * height, 3, 0, 2 * Math.PI);
                    ctx.fillStyle = wave.color;
                    ctx.fill();
                });
            } else { 
                ctx.beginPath();
                ctx.strokeStyle = wave.color;
                ctx.lineWidth = 2.5;
                ctx.moveTo(0, centerY - getTransverseY(0));
                for (let x = 1; x <= width; x++) {
                    ctx.lineTo(x, centerY - getTransverseY(x));
                }
                ctx.stroke();

                const dotSpacing = 50;
                const dotRadius = 4;
                for (let x = 0; x <= width; x += dotSpacing) {
                    const y = getTransverseY(x);
                    ctx.beginPath();
                    ctx.arc(x, centerY - y, dotRadius, 0, 2 * Math.PI);
                    ctx.fillStyle = '#f0f9ff';
                    ctx.fill();
                    ctx.strokeStyle = wave.color; 
                    ctx.lineWidth = 1.5;
                    ctx.stroke();
                }
            }
        });
    };

    const animate = (timestamp: number) => {
        if (lastTimestamp.current !== 0) {
            const deltaTime = (timestamp - lastTimestamp.current) / 1000;
            time.current += deltaTime * playbackSpeed;
        }
        lastTimestamp.current = timestamp;

        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext('2d');
            if (ctx) {
                draw(ctx, canvas.clientWidth, canvas.clientHeight);
            }
        }

        animationFrameId.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const resizeObserver = new ResizeObserver(() => {
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            const ctx = canvas.getContext('2d');
            if(ctx) ctx.scale(dpr, dpr);
        });

        resizeObserver.observe(canvas);

        particles.current = Array.from({ length: particleCount }, (_, i) => ({
            x: i / (particleCount - 1),
            y: 0.5,
        }));

        time.current = 0;
        lastTimestamp.current = 0;
        
        if (animationFrameId.current != null) {
            cancelAnimationFrame(animationFrameId.current);
        }
        animationFrameId.current = requestAnimationFrame(animate);

        return () => {
            resizeObserver.disconnect();
            if (animationFrameId.current != null) {
                cancelAnimationFrame(animationFrameId.current);
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [waves, waveSpeed, playbackSpeed, simulationMode, waveType]);

  

    return (
        <div
            className="w-full h-full relative"
        >
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                style={{ backgroundColor: 'transparent' }}
            />
        </div>
    );
};
