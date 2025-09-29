import React, { useRef, useEffect, useCallback } from 'react';
import type { SimState, SpoutData, Particle, Gauge, SceneDimensions } from '../types';
import { PIXELS_PER_METER, LIQUID_PROPERTIES } from '../constants';

interface SimulationCanvasProps {
    simState: SimState;
    onSimStateChange: React.Dispatch<React.SetStateAction<SimState>>;
    onSpoutDataChange: React.Dispatch<React.SetStateAction<SpoutData[]>>;
    t: (key: string) => string;
}

export const SimulationCanvas: React.FC<SimulationCanvasProps> = ({ simState, onSimStateChange, onSpoutDataChange, t }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const animationFrameId = useRef<number>();
    const lastTimeRef = useRef<number>(0);
    
    const particlesRef = useRef<Particle[]>([]);
    const gaugeRef = useRef<Gauge>({ x: 150, y: 300, isDragging: false, isVisible: false });
    const sceneRef = useRef<SceneDimensions | null>(null);
    const pressureDisplayRef = useRef<HTMLDivElement>(null);
    const basinFillLevelRef = useRef(0);

    const { liquidType, fillLevel, gravity, isPaused, infiniteReservoir, showGrid, showGauge, spouts } = simState;

    const setupScene = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas || !containerRef.current) return;

        const { clientWidth, clientHeight } = containerRef.current;
        canvas.width = clientWidth;
        canvas.height = clientHeight;

        const scene = {
            tank: {
                x: 50,
                y: 50,
                width: canvas.width * 0.25,
                height: canvas.height * 0.8,
                bottom: 0,
                right: 0
            },
            basin: {
                x: 50 + canvas.width * 0.25 + 10,
                y: 50 + canvas.height * 0.8,
                width: canvas.width - (50 + canvas.width * 0.25 + 20),
                height: canvas.height * 0.1,
            }
        };
        scene.tank.bottom = scene.tank.y + scene.tank.height;
        scene.tank.right = scene.tank.x + scene.tank.width;
        sceneRef.current = scene;
        
        basinFillLevelRef.current = 0;

        onSimStateChange(prev => ({
            ...prev,
            spouts: prev.spouts.map((spout, i) => ({
                ...spout,
                y: scene.tank.bottom - (scene.tank.height * (0.2 + i * 0.2))
            }))
        }));
        
        particlesRef.current = [];

    }, [onSimStateChange]);

    useEffect(() => {
        setupScene();
        window.addEventListener('resize', setupScene);
        return () => window.removeEventListener('resize', setupScene);
    }, [setupScene]);

    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        const scene = sceneRef.current;
        if (!ctx || !canvas || !scene) return;
    
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    
        // Draw Grid
        if (showGrid) {
            ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1; ctx.font = "10px sans-serif"; ctx.fillStyle = "#94a3b8";
            for (let x = scene.tank.right; x < canvas.width; x += PIXELS_PER_METER / 2) {
                ctx.beginPath(); ctx.moveTo(x, scene.tank.y); ctx.lineTo(x, scene.tank.bottom + 20); ctx.stroke();
                if (x > scene.tank.right) ctx.fillText(`${((x - scene.tank.right) / PIXELS_PER_METER).toFixed(1)}m`, x - 10, scene.tank.bottom + 35);
            }
            for (let y = scene.tank.y; y <= scene.tank.bottom; y += PIXELS_PER_METER / 2) {
                ctx.beginPath(); ctx.moveTo(scene.tank.x - 20, y); ctx.lineTo(canvas.width, y); ctx.stroke();
            }
        }
    
        const { x, y, width, height, bottom, right } = scene.tank;
        const perspective = 12;

        // Draw Basin
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(scene.basin.x, scene.basin.y, scene.basin.width, scene.basin.height);

        // Draw liquid in basin
        if (basinFillLevelRef.current > 0) {
            const liquidProps = LIQUID_PROPERTIES[liquidType];
            const basinLiquidHeight = scene.basin.height * basinFillLevelRef.current;
            const basinLiquidY = scene.basin.y + scene.basin.height - basinLiquidHeight;
            
            const basinGradient = ctx.createLinearGradient(scene.basin.x, basinLiquidY, scene.basin.x, scene.basin.y + scene.basin.height);
            basinGradient.addColorStop(0, liquidProps.color);
            basinGradient.addColorStop(1, liquidProps.darkerColor);
            ctx.fillStyle = basinGradient;
            ctx.fillRect(scene.basin.x, basinLiquidY, scene.basin.width, basinLiquidHeight);
        }
    
        // Draw Tank 3D Structure
        // Side Panel
        ctx.fillStyle = '#E0E7FF'; // A very light blue/grey
        ctx.beginPath();
        ctx.moveTo(right, y);
        ctx.lineTo(right + perspective, y - perspective);
        ctx.lineTo(right + perspective, bottom - perspective);
        ctx.lineTo(right, bottom);
        ctx.closePath();
        ctx.fill();

        // Bottom Panel
        ctx.fillStyle = '#C7D2FE'; // A bit darker
        ctx.beginPath();
        ctx.moveTo(x, bottom);
        ctx.lineTo(x + perspective, bottom - perspective);
        ctx.lineTo(right + perspective, bottom - perspective);
        ctx.lineTo(right, bottom);
        ctx.closePath();
        ctx.fill();

        // Draw liquid in tank
        if (fillLevel > 0) {
            const liquidProps = LIQUID_PROPERTIES[liquidType];
            const liquidHeight = height * fillLevel;
            const liquidSurfaceY = bottom - liquidHeight;
    
            // Liquid Side Panel
            const sideGradient = ctx.createLinearGradient(right, liquidSurfaceY, right, bottom);
            sideGradient.addColorStop(0, liquidProps.color);
            sideGradient.addColorStop(1, liquidProps.darkerColor);
            ctx.fillStyle = sideGradient;
            ctx.beginPath();
            ctx.moveTo(right, liquidSurfaceY);
            ctx.lineTo(right + perspective, liquidSurfaceY - perspective);
            ctx.lineTo(right + perspective, bottom - perspective);
            ctx.lineTo(right, bottom);
            ctx.closePath();
            ctx.fill();
    
            // Liquid Main Body
            const liquidGradient = ctx.createLinearGradient(x, liquidSurfaceY, x, bottom);
            liquidGradient.addColorStop(0, liquidProps.color);
            liquidGradient.addColorStop(1, liquidProps.darkerColor);
            ctx.fillStyle = liquidGradient;
            ctx.fillRect(x, liquidSurfaceY, width, liquidHeight);
        }
        
        // Draw Tank Front and Outlines
        ctx.strokeStyle = '#A5B4FC';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, width, height); // Front face outline
        ctx.beginPath();
        ctx.moveTo(right, y);
        ctx.lineTo(right + perspective, y - perspective);
        ctx.lineTo(right + perspective, bottom - perspective);
        ctx.stroke();
        ctx.moveTo(x, bottom);
        ctx.lineTo(x + perspective, bottom - perspective);
        ctx.lineTo(right + perspective, bottom - perspective);
        ctx.stroke();

        // Draw Scale
        ctx.fillStyle = '#64748b'; ctx.font = '12px sans-serif'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1;
        for (let i = 0; i <= 10; i++) {
            const markY = bottom - (height * (i / 10));
            if (i > 0 && i % 2 === 0) {
                ctx.beginPath(); ctx.moveTo(x - 10, markY); ctx.lineTo(x, markY); ctx.stroke();
                ctx.fillText(`${i * 10}%`, x - 40, markY + 4);
            }
        }
        const markY100 = bottom - height;
        ctx.fillText(`100%`, x - 40, markY100 + 4);
        ctx.beginPath(); ctx.moveTo(x - 10, markY100); ctx.lineTo(x, markY100); ctx.stroke();
    
        // Draw Spouts
        spouts.forEach(spout => {
            ctx.fillStyle = '#6D4C41'; // A brownish color
            ctx.beginPath();
            ctx.arc(right, spout.y, spout.radius + 1, 0, 2 * Math.PI);
            ctx.fill();
            ctx.strokeStyle = '#4E342E';
            ctx.lineWidth = 1;
            ctx.stroke();

            if (spout.isOpen) {
                ctx.beginPath();
                ctx.arc(right, spout.y, spout.radius - 1, 0, 2 * Math.PI);
                ctx.fillStyle = '#212121'; // Dark hole
                ctx.fill();
            }
        });
    
        // Draw Streams
        ctx.fillStyle = LIQUID_PROPERTIES[liquidType].particleColor;
        particlesRef.current.forEach(p => {
            ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, 2 * Math.PI); ctx.fill();
        });
    
        // Draw Gauge
        if (gaugeRef.current.isVisible && pressureDisplayRef.current) {
            const gauge = gaugeRef.current;
            const radius = 8;
            const gradient = ctx.createRadialGradient(gauge.x - radius/2, gauge.y - radius/2, 1, gauge.x, gauge.y, radius * 1.5);
            gradient.addColorStop(0, 'rgba(255, 100, 100, 0.9)');
            gradient.addColorStop(1, 'rgba(185, 28, 28, 0.8)');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(gauge.x, gauge.y, radius, 0, 2 * Math.PI);
            ctx.fill();
            
            ctx.strokeStyle = '#991b1b';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.beginPath();
            const pressureDisplay = pressureDisplayRef.current;
            ctx.moveTo(gauge.x, gauge.y);
            const targetX = pressureDisplay.offsetLeft + pressureDisplay.offsetWidth / 2;
            const targetY = pressureDisplay.offsetTop + pressureDisplay.offsetHeight / 2;
            ctx.lineTo(targetX, targetY);
            ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 1; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
        }
    }, [fillLevel, liquidType, showGrid, spouts]);

    const update = useCallback((dt: number) => {
        if (isPaused || dt > 100 || !sceneRef.current) return;
        const dt_seconds = dt / 1000;
        const scene = sceneRef.current;
        
        const liquidSurfaceY = scene.tank.bottom - (scene.tank.height * fillLevel);
        let totalOutflowVolume = 0;
        const density = LIQUID_PROPERTIES[liquidType].density;
        const gravity_si = gravity;
        const gravity_pixels_per_sec2 = gravity_si * PIXELS_PER_METER;
        
        const newSpoutData = spouts.map(spout => {
            let h_meters = 0, pressure_kPa = 0, v_si = 0, range_m = 0;
            if (liquidSurfaceY < spout.y) {
                h_meters = (spout.y - liquidSurfaceY) / PIXELS_PER_METER;
                pressure_kPa = (density * gravity_si * h_meters) / 1000;
                v_si = Math.sqrt(2 * gravity_si * h_meters);
                
                const fall_height_pixels = scene.basin.y - spout.y;
                if (fall_height_pixels > 0) {
                    const time_to_fall_s = Math.sqrt(2 * fall_height_pixels / gravity_pixels_per_sec2);
                    const range_pixels = (v_si * PIXELS_PER_METER) * time_to_fall_s;
                    range_m = range_pixels / PIXELS_PER_METER;
                }

                if (spout.isOpen) {
                    const v_pixels_per_sec = v_si * PIXELS_PER_METER;
                    for (let i = 0; i < 3; i++) {
                       particlesRef.current.push({ x: scene.tank.right, y: spout.y, vx: v_pixels_per_sec, vy: 0, life: 5 });
                    }
                    const spoutArea_m2 = Math.PI * Math.pow((spout.radius / PIXELS_PER_METER), 2);
                    totalOutflowVolume += spoutArea_m2 * v_si * dt_seconds;
                }
            }
            return { depth: h_meters, pressure: pressure_kPa, velocity: spout.isOpen ? v_si : 0, range: spout.isOpen ? range_m : 0 };
        });
        onSpoutDataChange(newSpoutData);

        if (!infiniteReservoir && fillLevel > 0 && totalOutflowVolume > 0) {
            const tankBaseArea_m2 = (scene.tank.width / PIXELS_PER_METER) * (scene.tank.width / PIXELS_PER_METER * 0.2); // Assuming a depth for the tank
            const delta_h_meters = totalOutflowVolume / tankBaseArea_m2;
            const delta_fill_level = delta_h_meters * PIXELS_PER_METER / scene.tank.height;
            onSimStateChange(prev => ({ ...prev, fillLevel: Math.max(0, prev.fillLevel - delta_fill_level)}));
        }

        if (totalOutflowVolume > 0) {
            const basinBaseArea_m2 = (scene.basin.width / PIXELS_PER_METER) * (scene.tank.width / PIXELS_PER_METER * 0.2); // Assuming same depth
            const deltaBasinHeight_m = totalOutflowVolume / basinBaseArea_m2;
            const deltaBasinFill = (deltaBasinHeight_m * PIXELS_PER_METER) / scene.basin.height;
            basinFillLevelRef.current = Math.min(1, basinFillLevelRef.current + deltaBasinFill);
        }

        const basinLiquidSurfaceY = scene.basin.y + scene.basin.height * (1 - basinFillLevelRef.current);
        particlesRef.current = particlesRef.current.filter(p => {
            p.x += p.vx * dt_seconds;
            p.vy += gravity_pixels_per_sec2 * dt_seconds;
            p.y += p.vy * dt_seconds;
            p.life -= dt_seconds;
            
            if (p.x > scene.basin.x && p.x < scene.basin.x + scene.basin.width && p.y > basinLiquidSurfaceY) {
                return false; // Particle hit water in basin
            }

            if (p.y > scene.basin.y + scene.basin.height) {
                return false; // Particle hit bottom of basin
            }

            return p.life > 0 && p.x < canvasRef.current!.width;
        });

    }, [isPaused, fillLevel, liquidType, gravity, spouts, infiniteReservoir, onSpoutDataChange, onSimStateChange]);

    const animate = useCallback((timestamp: number) => {
        if (lastTimeRef.current === 0) {
            lastTimeRef.current = timestamp;
        }
        const dt = timestamp - lastTimeRef.current;
        lastTimeRef.current = timestamp;
        
        update(dt);
        draw();
        
        animationFrameId.current = requestAnimationFrame(animate);
    }, [update, draw]);

    useEffect(() => {
        gaugeRef.current.isVisible = showGauge;
    }, [showGauge]);

    useEffect(() => {
        if (!isPaused) {
            lastTimeRef.current = performance.now();
            animationFrameId.current = requestAnimationFrame(animate);
        } else {
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
        }
        return () => {
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
        };
    }, [isPaused, animate]);

    const getMousePos = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const rect = canvasRef.current!.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const pos = getMousePos(e);
        const scene = sceneRef.current;
        if (!scene) return;
        
        onSimStateChange(prev => {
            const newSpouts = prev.spouts.map(spout => {
                const dist = Math.sqrt(Math.pow(pos.x - scene.tank.right, 2) + Math.pow(pos.y - spout.y, 2));
                if (dist <= spout.radius + 3) {
                    return { ...spout, isOpen: !spout.isOpen };
                }
                return spout;
            });
            return { ...prev, spouts: newSpouts };
        });
    };
    
    const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!gaugeRef.current.isVisible) return;
        const pos = getMousePos(e);
        const gauge = gaugeRef.current;
        if (Math.sqrt(Math.pow(pos.x - gauge.x, 2) + Math.pow(pos.y - gauge.y, 2)) < 10) {
            gauge.isDragging = true;
        }
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (gaugeRef.current.isDragging && gaugeRef.current.isVisible) {
            const pos = getMousePos(e);
            gaugeRef.current.x = pos.x;
            gaugeRef.current.y = pos.y;
        }
    };
    
    const handleMouseUp = () => {
        gaugeRef.current.isDragging = false;
    };
    
    const calculatePressure = () => {
        const scene = sceneRef.current;
        const gauge = gaugeRef.current;
        if (!scene || !gauge.isVisible) return 0;
        
        const liquidSurfaceY = scene.tank.bottom - (scene.tank.height * fillLevel);
        if(gauge.x > scene.tank.x && gauge.x < scene.tank.right && gauge.y > liquidSurfaceY && gauge.y < scene.tank.bottom) {
            const h_meters = (gauge.y - liquidSurfaceY) / PIXELS_PER_METER;
            const pressure_pascals = LIQUID_PROPERTIES[liquidType].density * gravity * h_meters;
            return pressure_pascals / 1000; // in kPa
        }
        return 0;
    };

    return (
        <div ref={containerRef} className="w-full aspect-[4/3] bg-white rounded-lg shadow-lg relative overflow-hidden border border-slate-200">
            <canvas
                ref={canvasRef}
                className="absolute top-0 left-0"
                onClick={handleCanvasClick}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            />
            {showGauge && (
                <div ref={pressureDisplayRef} className="absolute bottom-4 left-4 bg-slate-800/80 text-white px-3 py-1.5 rounded-md font-mono text-sm pointer-events-none shadow-xl">
                    {t('pressureDisplayLabel')} {calculatePressure().toFixed(2)} kPa
                </div>
            )}
        </div>
    );
};