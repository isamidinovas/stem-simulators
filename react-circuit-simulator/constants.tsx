import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ComponentType, Terminal, CircuitComponent, Point } from './types';
import { useTranslation } from './LanguageContext';

// SVG Icons for components (Large for the board)
// FIX: Export BatteryIcon so it can be imported in other components.
export const BatteryIcon: React.FC<{ isSimulating?: boolean, flipped?: boolean }> = ({ isSimulating = false, flipped = false }) => (
    <svg viewBox="0 0 48 24" className="w-44 h-22">
        <defs>
            <linearGradient id="batterySilver" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f0f0f0" />
                <stop offset="100%" stopColor="#c0c0c0" />
            </linearGradient>
            <linearGradient id="batteryRed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff8a8a" />
                <stop offset="100%" stopColor="#e04040" />
            </linearGradient>
            <filter id="batteryShadow" x="-5%" y="-10%" width="110%" height="120%">
                <feDropShadow dx="0.5" dy="1" stdDeviation="0.5" floodColor="#000" floodOpacity="0.5"/>
            </filter>
            <filter id="batteryGlowEffect" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor="#22c55e" floodOpacity="0.8"/>
            </filter>
        </defs>
        <g 
            style={{ 
                transform: flipped ? 'rotate(180deg)' : 'none', 
                transformOrigin: 'center' 
            }}
            filter={isSimulating ? "url(#batteryGlowEffect)" : "url(#batteryShadow)"}>
            <g style={{transform: 'translate(0, -1px)'}}>
                <rect x="1" y="4" width="46" height="16" rx="3" fill="#333" />
                <rect x="2" y="5" width="28" height="14" fill="url(#batterySilver)" />
                <rect x="30" y="5" width="16" height="14" fill="url(#batteryRed)" rx="2" ry="2" />
                <rect x="46" y="8" width="2" height="8" rx="1" fill="#aaa" />
                <text x="38" y="17" fontSize="12" fill="white" fontWeight="bold" textAnchor="middle">+</text>
                <circle cx="9" cy="12" r="4" stroke="white" strokeWidth="1" fill="none"/>
                <text x="9" y="14.5" fontSize="6" fill="white" textAnchor="middle">0</text>
            </g>
        </g>
    </svg>
);

const COLOR_MAP: { [key: number]: string } = { 0: '#000000', 1: '#a52a2a', 2: '#ff0000', 3: '#ffa500', 4: '#ffd700', 5: '#008000', 6: '#0000ff', 7: '#ee82ee', 8: '#808080', 9: '#ffffff' };
const getResistorColorBands = (ohms: number): [string, string, string, string] => {
    if (ohms < 1) return [COLOR_MAP[0], COLOR_MAP[0], COLOR_MAP[0], '#c0c0c0'];

    try {
        const value = ohms;
        let exponent = Math.floor(Math.log10(value));
        let mantissa = value / Math.pow(10, exponent);

        let d1, d2, multExp;

        if (mantissa < 10 && mantissa !== 0) {
            mantissa *= 10;
            exponent--;
        }
        
        d1 = Math.floor(mantissa / 10);
        d2 = Math.floor(mantissa % 10);
        multExp = exponent - 1;

        if (multExp < 0) multExp = 0;
        if (multExp > 9) multExp = 9;
        if (d1 > 9) d1 = 9;
        if (d2 > 9) d2 = 9;


        const band1Color = COLOR_MAP[d1] || COLOR_MAP[0];
        const band2Color = COLOR_MAP[d2] || COLOR_MAP[0];
        const band3Color = COLOR_MAP[multExp] || COLOR_MAP[0];
        const band4Color = '#ffd700'; // Gold tolerance

        return [band1Color, band2Color, band3Color, band4Color];
    } catch(e) {
        return [COLOR_MAP[0], COLOR_MAP[0], COLOR_MAP[0], '#c0c0c0'];
    }
};


export const ResistorIcon: React.FC<{ power?: number; resistance?: number; }> = ({ power = 0, resistance = 1000 }) => {
    const [band1, band2, band3, band4] = getResistorColorBands(resistance);
    return (
        <svg viewBox="0 0 48 24" className="w-44 h-22">
            <defs>
                <linearGradient id="resistorBody" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f5deb3" />
                    <stop offset="100%" stopColor="#d2b48c" />
                </linearGradient>
                 <filter id="resistorShadow" x="-5%" y="-10%" width="110%" height="120%">
                    <feDropShadow dx="0.5" dy="1" stdDeviation="0.5" floodColor="#000" floodOpacity="0.5"/>
                </filter>
            </defs>
            <g filter={power > 0.01 ? "url(#heatGlow)" : "url(#resistorShadow)"}>
                <line x1="0" y1="12" x2="10" y2="12" stroke="#666" strokeWidth="1.5" />
                <line x1="38" y1="12" x2="48" y2="12" stroke="#666" strokeWidth="1.5" />
                <rect x="10" y="7" width="28" height="10" rx="5" fill="url(#resistorBody)" stroke="#a08c72" strokeWidth="0.5" />
                <rect x="14" y="7" width="3" height="10" fill={band1} />
                <rect x="20" y="7" width="3" height="10" fill={band2} />
                <rect x="26" y="7" width="3" height="10" fill={band3} />
                <rect x="32" y="7" width="3" height="10" fill={band4} />
            </g>
        </svg>
    );
}

// FIX: Export LampIcon so it can be imported in other components.
export const LampIcon: React.FC<{ brightness?: number; color?: string }> = ({ brightness = 0, color = '#ffff00' }) => (
    <svg viewBox="0 0 36 36" className="w-36 h-36">
        <defs>
            <radialGradient id="lampFilamentGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="rgba(255, 255, 180, 1)" />
                <stop offset="100%" stopColor="rgba(255, 200, 0, 0)" />
            </radialGradient>
            <linearGradient id="lampBase" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d3d3d3" />
                <stop offset="100%" stopColor="#808080" />
            </linearGradient>
            <filter id="lampShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0.5" dy="1" stdDeviation="0.5" floodColor="#000" floodOpacity="0.5"/>
            </filter>
            <filter id="lampGlowEffect" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
            </filter>
        </defs>
        <g>
            {brightness > 0 && (
                 <circle 
                    cx="18" 
                    cy="16" 
                    r="14" 
                    fill={color}
                    opacity={brightness * 0.7} 
                    filter="url(#lampGlowEffect)" 
                 />
            )}
            <g filter="url(#lampShadow)">
                <rect x="12" y="27" width="12" height="7" fill="url(#lampBase)" stroke="#666" strokeWidth="0.5" />
                <line x1="12" y1="29" x2="24" y2="29" stroke="#999" strokeWidth="1" />
                <line x1="12" y1="31" x2="24" y2="31" stroke="#999" strokeWidth="1" />
                <circle cx="18" cy="34" r="2" fill="#555" />
                <circle cx="18" cy="16" r="13" fill={`rgba(255, 255, 224, ${0.1 + brightness * 0.4})`} stroke="rgba(173,216,230,0.5)" strokeWidth="1.5" />
                <path d="M15 22 C 15 18, 21 18, 21 22" fill="none" stroke="#a9a9a9" strokeWidth="1.5" />
                 {brightness > 0 && (
                    <circle cx="18" cy="20" r={1.5 + brightness * 2} fill="url(#lampFilamentGlow)" />
                 )}
                <line x1="14" y1="27" x2="15" y2="22" stroke="#888" strokeWidth="0.75" />
                <line x1="22" y1="27" x2="21" y2="22" stroke="#888" strokeWidth="0.75" />
            </g>
        </g>
    </svg>
);

const GroundIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" className="w-24 h-24">
         <filter id="groundShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="0.5" floodColor="#000" floodOpacity="0.5"/>
        </filter>
        <g filter="url(#groundShadow)" stroke="#1a9657" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="0" x2="12" y2="10" stroke="#555"/>
            <line x1="4" y1="10" x2="20" y2="10" />
            <line x1="7" y1="14" x2="17" y2="14" />
            <line x1="10" y1="18" x2="14" y2="18" />
        </g>
    </svg>
);

export const CurrentSourceIcon: React.FC<{ isSimulating?: boolean }> = ({ isSimulating = false }) => (
    <svg viewBox="0 0 48 24" className="w-44 h-22">
        <defs>
             <linearGradient id="componentBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4a5568" />
                <stop offset="100%" stopColor="#2d3748" />
            </linearGradient>
            <filter id="csShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0.5" dy="1" stdDeviation="0.5" floodColor="#000" floodOpacity="0.5"/>
            </filter>
        </defs>
        <g filter={isSimulating ? "url(#sourceGlowEffect)" : "url(#csShadow)"}>
            <line x1="0" y1="12" x2="8" y2="12" stroke="#666" strokeWidth="1.5" />
            <line x1="40" y1="12" x2="48" y2="12" stroke="#666" strokeWidth="1.5" />
            <rect x="8" y="4" width="32" height="16" rx="4" fill="url(#componentBody)" stroke="#1a202c" strokeWidth="1" />
            <circle cx="24" cy="12" r="6" fill="none" stroke="#63b3ed" strokeWidth="1.5" />
            <path d="M22 12 H 26" stroke="#63b3ed" strokeWidth="1.5" />
            <path d="M24 10 L 26 12 L 24 14" stroke="#63b3ed" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
    </svg>
);

export const SwitchIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
    <svg viewBox="0 0 48 24" className="w-44 h-22">
        <defs>
            <filter id="switchShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0.5" dy="1" stdDeviation="0.5" floodColor="#000" floodOpacity="0.5"/>
            </filter>
        </defs>
        <g filter="url(#switchShadow)" stroke="#666" strokeWidth="1.5">
            <line x1="0" y1="12" x2="18" y2="12" />
            <line x1="30" y1="12" x2="48" y2="12" />
            <circle cx="18" cy="12" r="2.5" fill="white" />
            <circle cx="30" cy="12" r="2.5" fill="white" />
            <line
                x1="18"
                y1="12"
                x2={isOpen ? "26" : "30"}
                y2={isOpen ? "6" : "12"}
                stroke="#d1d5db"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ transformOrigin: '18px 12px', transition: 'all 0.2s ease-in-out' }}
            />
        </g>
    </svg>
);


// ===== Instrument Icons =====
const Knob: React.FC<{ value: number; onChange: (newValue: number) => void; min?: number; max?: number; step?: number; size?: number; }> = ({ value, onChange, min = 0, max = 100, step = 1, size = 40 }) => {
    const knobRef = useRef<HTMLDivElement>(null);
    const [startDrag, setStartDrag] = useState<{ y: number; value: number } | null>(null);

    const handleMouseDown = (e: React.MouseEvent) => {
        e.stopPropagation();
        setStartDrag({ y: e.clientY, value: value });
    };

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (!startDrag) return;
        const dy = startDrag.y - e.clientY;
        const valueChange = (dy / 2);
        let newValue = startDrag.value + valueChange;
        newValue = Math.max(min, Math.min(max, newValue));
        newValue = Math.round(newValue / step) * step;
        onChange(newValue);
    }, [startDrag, min, max, step, onChange]);

    const handleMouseUp = useCallback(() => {
        setStartDrag(null);
    }, []);
    
    useEffect(() => {
        if (startDrag) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            return () => {
                window.removeEventListener('mousemove', handleMouseMove);
                window.removeEventListener('mouseup', handleMouseUp);
            };
        }
    }, [startDrag, handleMouseMove, handleMouseUp]);
    
    const rotation = ((value - min) / (max - min)) * 270 - 135;

    return (
        <div ref={knobRef} className="w-10 h-10 rounded-full bg-gray-600 border-2 border-gray-800 relative cursor-ns-resize flex items-center justify-center" style={{ width: `${size}px`, height: `${size}px`, touchAction: 'none' }} onMouseDown={handleMouseDown}>
            <div
                className="absolute"
                style={{
                    width: '0',
                    height: '0',
                    top: '12.5%', // 5px on a 40px knob
                    left: '50%',
                    transform: `translateX(-50%) rotate(${rotation}deg)`,
                    // Rotate around a point 15px below the triangle's top edge, which corresponds to the knob's center.
                    transformOrigin: '50% 15px', 
                    borderLeft: '5px solid transparent',
                    borderRight: '5px solid transparent',
                    borderBottom: '8px solid #d1d5db', // gray-300 color
                }}
            />
        </div>
    );
};

export const WattmeterIcon: React.FC<{ properties: CircuitComponent['properties']; onUpdate: (prop: string, value: any) => void; isSimulating?: boolean; }> = ({ properties, onUpdate, isSimulating = false }) => {
    const { t } = useTranslation();
    const { value = "0.00W", negative = false, phaseAngle = 0 } = properties;
    const power = isSimulating ? parseFloat(value) || 0 : 0;
    const rotation = Math.max(-60, Math.min(60, (power / 300) * 120 - 60));

    const handleInteraction = (e: React.MouseEvent) => e.stopPropagation();

    return (
        <div className="w-[280px] h-[350px] bg-gray-200 rounded-lg p-3 flex flex-col items-center border-4 border-gray-400 relative text-black shadow-lg">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex space-x-1">
                <div className="flex flex-col items-center text-xs font-bold"><div className="w-4 h-8 bg-red-600 border-2 border-black rounded-t-sm"></div><span>{t('instruments.input')}</span></div>
                <div className="flex flex-col items-center text-xs font-bold"><div className="w-4 h-8 bg-white border-2 border-black rounded-t-sm"></div><span>{t('instruments.output')}</span></div>
                <div className="flex flex-col items-center text-xs font-bold"><div className="w-4 h-8 bg-red-600 border-2 border-black rounded-t-sm"></div><span>V</span></div>
                <div className="flex flex-col items-center text-xs font-bold"><div className="w-4 h-8 bg-black border-2 border-black rounded-t-sm"></div><span>VG</span></div>
            </div>
            <p className="font-mono font-bold mt-2">{t('instruments.wattmeter')}</p>
            <div className="w-full h-32 bg-white border-2 border-gray-400 my-2 flex items-center justify-center relative overflow-hidden">
                {/* SVG Scale */}
                <svg width="100%" height="100%" viewBox="0 0 250 125" className="absolute top-0 left-0">
                    <path d="M 35 110 A 100 100 0 0 1 215 110" stroke="#aaa" strokeWidth="1" fill="none" />
                    {[...Array(7)].map((_, i) => {
                        const angle = -60 + i * 20;
                        const power = i * 50;
                        const textRadius = 85;
                        const textAngleRad = (angle - 90) * (Math.PI / 180);
                        const textX = 125 + textRadius * Math.cos(textAngleRad);
                        const textY = 110 + textRadius * Math.sin(textAngleRad);
                        return (
                            <g key={`major-${i}`}>
                                <line x1="125" y1="10" x2="125" y2="25" stroke="#333" strokeWidth="1.5" transform={`rotate(${angle}, 125, 110)`} />
                                <text x={textX} y={textY} fontSize="12" textAnchor="middle" alignmentBaseline="middle" fill="#333" className="font-sans">
                                    {power}
                                </text>
                            </g>
                        );
                    })}
                    {[...Array(6)].map((_, i) => {
                        const angle = -50 + i * 20;
                        return <line key={`minor-${i}`} x1="125" y1="10" x2="125" y2="20" stroke="#666" strokeWidth="1" transform={`rotate(${angle}, 125, 110)`} />
                    })}
                </svg>

                {/* SVG Needle */}
                <svg
                    className="absolute transition-transform duration-500 pointer-events-none"
                    width="16"
                    height="80"
                    viewBox="0 0 16 80"
                    style={{
                        left: 'calc(50% - 8px)',
                        bottom: '10px',
                        transform: `rotate(${rotation}deg)`,
                        transformOrigin: 'center 75px',
                    }}
                >
                    <polygon points="8,0 12,75 4,75" fill="#ef4444" />
                    <circle cx="8" cy="75" r="5" fill="#374151" stroke="#1f2937" strokeWidth="1" />
                </svg>
            </div>
            <p className="text-4xl font-mono">{isSimulating ? value : "0.00W"}</p>
             <div onMouseDown={handleInteraction} className="mt-auto w-full flex justify-between items-center text-sm">
                <label className="flex items-center cursor-pointer"><input type="checkbox" className="mr-1" checked={negative} onChange={e => onUpdate('negative', e.target.checked)} /> {t('instruments.negative')}</label>
                <span>{t('instruments.phaseAngle')} <input type="number" value={phaseAngle} onChange={e => onUpdate('phaseAngle', parseFloat(e.target.value))} className="w-12 ml-1 bg-white border border-gray-400 rounded"/></span>
             </div>
        </div>
    );
};

export const MultimeterIcon: React.FC<{ properties: CircuitComponent['properties']; onUpdate: (prop: string, value: any) => void; isSimulating?: boolean; }> = ({ properties, onUpdate, isSimulating = false }) => {
    const { t } = useTranslation();
    const { value = "0.00V", dialAngle = -90 } = properties;
    const voltage = isSimulating ? parseFloat(value) || 0 : 0;
    const rotation = Math.max(-45, Math.min(45, (voltage / 12) * 90 - 45));

    const dialRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const modes = { 'V': -90, 'A': 0, 'Ω': 90 };

    const handleMouseDown = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleMouseUp = useCallback(() => setIsDragging(false), []);

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (!isDragging || !dialRef.current) return;
        const rect = dialRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const angleRad = Math.atan2(e.clientY - centerY, e.clientX - centerX);
        const angleDeg = angleRad * (180 / Math.PI);

        let closestMode: 'V' | 'A' | 'Ω' = 'V';
        let minDiff = 360;
        
        for (const [mode, angle] of Object.entries(modes)) {
            const diff = Math.min(Math.abs(angleDeg - angle), 360 - Math.abs(angleDeg - angle));
            if (diff < minDiff) {
                minDiff = diff;
                closestMode = mode as 'V' | 'A' | 'Ω';
            }
        }
        
        if (properties.mode !== closestMode) {
             onUpdate('mode', closestMode);
             onUpdate('dialAngle', modes[closestMode]);
        }
    }, [isDragging, onUpdate, properties.mode, modes]);

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            return () => {
                window.removeEventListener('mousemove', handleMouseMove);
                window.removeEventListener('mouseup', handleMouseUp);
            };
        }
    }, [isDragging, handleMouseMove, handleMouseUp]);


    return (
        <div className="w-[250px] h-[380px] bg-gray-300 rounded-lg p-2 flex flex-col items-center border-4 border-gray-400 relative text-black shadow-lg">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex">
                <div className="flex flex-col items-center text-xs font-bold"><div className="w-4 h-8 bg-red-600 border-2 border-black rounded-t-sm"></div><span>VΩmA</span></div>
                <div className="flex flex-col items-center text-xs font-bold ml-1"><div className="w-4 h-8 bg-black border-2 border-black rounded-t-sm"></div><span>COM</span></div>
            </div>
            <p className="font-mono font-bold mt-2">{t('instruments.multimeter')}</p>
            <div className="w-full h-20 bg-gray-200 border-2 border-gray-400 my-2 flex items-center justify-end p-2 relative overflow-hidden">
                <svg width="100%" height="100%" viewBox="0 0 200 80" className="absolute top-0 left-0">
                    <path d="M 20 70 A 80 80 0 0 1 180 70" stroke="#aaa" strokeWidth="1" fill="none" />
                    {[...Array(13)].map((_, i) => {
                        const angle = -45 + (i * 7.5);
                        const isMajor = i % 2 === 0;
                        const len = isMajor ? 15 : 10;
                        return <line key={i} x1="100" y1="80" x2="100" y2={80 - len} stroke="#666" strokeWidth={isMajor ? 1.5 : 1} transform={`rotate(${angle}, 100, 80)`} />
                    })}
                     <text x="25" y="60" fontSize="10" fill="#333">0</text>
                     <text x="175" y="60" fontSize="10" textAnchor="end" fill="#333">12</text>
                </svg>
                <div className="absolute w-0.5 h-16 bg-red-500 origin-bottom transition-transform duration-500" style={{left: 'calc(50% - 1px)', bottom: '0', transform: `rotate(${rotation}deg)`}}></div>
            </div>
            <div ref={dialRef} onMouseDown={handleMouseDown} className="w-40 h-40 rounded-full bg-blue-500 border-4 border-gray-500 relative flex items-center justify-center cursor-pointer select-none">
                <div className="absolute w-full h-full">
                    <span className="absolute top-2 left-1/2 -translate-x-1/2 font-bold text-white text-lg">V</span>
                    <span className="absolute top-1/2 -translate-y-1/2 right-4 font-bold text-white text-lg">A</span>
                    <span className="absolute top-1/2 -translate-y-1/2 left-4 font-bold text-white text-lg">Ω</span>
                </div>
                <div className="w-12 h-4 relative transition-transform" style={{transform: `rotate(${dialAngle}deg)`}}>
                    <div className="w-full h-full bg-gray-400 rounded-md border-2 border-gray-600"></div>
                    <div className="absolute w-0 h-0 -top-1 left-1/2 -translate-x-1/2 border-l-[4px] border-r-[4px] border-b-[4px] border-l-transparent border-r-transparent border-b-gray-600"></div>
                </div>
            </div>
        </div>
    );
};

export const OscilloscopeIcon: React.FC<{ properties: CircuitComponent['properties']; onUpdate: (prop: string, value: any) => void; }> = ({ properties, onUpdate }) => {
    const { t } = useTranslation();
    const handleCouplingToggle = (channel: 'ch1' | 'ch2' | 'ch3') => {
        const propName = `${channel}_coupling` as keyof CircuitComponent['properties'];
        const currentValue = properties[propName];
        onUpdate(propName, currentValue === 'DC' ? 'AC' : 'DC');
    };

    return (
        <div className="w-[600px] h-[400px] bg-gray-700 flex p-2 rounded-lg border-2 border-gray-900 shadow-lg text-white">
            <div className="w-2/3 h-full bg-teal-900/50 rounded-md p-2 relative grid grid-cols-10 grid-rows-8" style={{backgroundImage: 'linear-gradient(rgba(147, 250, 238, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(147, 250, 238, 0.1) 1px, transparent 1px)', backgroundSize: '10% 12.5%'}}>
                <div className="absolute top-1/2 left-0 w-full h-px bg-yellow-300 opacity-30"></div>
                <div className="absolute left-1/2 top-0 h-full w-px bg-yellow-300 opacity-30"></div>
                <div className="absolute top-4 left-4 text-yellow-300 font-mono text-sm">M</div>
                <div className="absolute top-4 left-1/2 -translate-x-1/2 text-yellow-300 font-mono text-sm">B</div>
                <div className="absolute top-4 right-4 text-yellow-300 font-mono text-sm">D</div>
            </div>
            <div className="w-1/3 h-full flex flex-col justify-between pl-2 space-y-2">
                {[1, 2, 3].map(i => {
                    const ch = `ch${i}` as 'ch1' | 'ch2' | 'ch3';
                    return (
                        <div key={i} className="bg-yellow-100/80 rounded-md p-1 text-black text-xs flex-grow flex flex-col justify-around items-center">
                            <p className="font-bold">{t('instruments.oscilloscope.yPos')}</p>
                            <Knob value={properties[`${ch}_yPos`] || 50} onChange={v => onUpdate(`${ch}_yPos`, v)} />
                            <p className="font-bold">{t('instruments.oscilloscope.voltsDiv')}</p>
                            <Knob value={properties[`${ch}_voltsDiv`] || 50} onChange={v => onUpdate(`${ch}_voltsDiv`, v)} />
                            <button onClick={() => handleCouplingToggle(ch)} className="bg-gray-700 text-white rounded-sm py-0.5 mt-1 px-2 w-12 font-mono">{properties[`${ch}_coupling`]}</button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};


// ===== TOOLBAR ICONS (small) =====

const BatteryToolbarIcon: React.FC = () => (
    <svg viewBox="0 0 48 24" className="w-12 h-6">
        <g>
            <rect x="1" y="4" width="46" height="16" rx="3" fill="#333" />
            <rect x="2" y="5" width="16" height="14" fill="#e04040" rx="2" ry="2" />
            <rect x="18" y="5" width="28" height="14" fill="#c0c0c0" />
            <rect x="46" y="8" width="2" height="8" rx="1" fill="#aaa" />
        </g>
    </svg>
);

const ResistorToolbarIcon: React.FC = () => (
    <svg viewBox="0 0 48 24" className="w-12 h-6">
        <g>
            <line x1="0" y1="12" x2="10" y2="12" stroke="#666" strokeWidth="1.5" />
            <line x1="38" y1="12" x2="48" y2="12" stroke="#666" strokeWidth="1.5" />
            <rect x="10" y="7" width="28" height="10" rx="5" fill="#d2b48c" stroke="#a08c72" strokeWidth="0.5" />
            <rect x="14" y="7" width="3" height="10" fill="#a52a2a" />
            <rect x="20" y="7" width="3" height="10" fill="#000000" />
            <rect x="26" y="7" width="3" height="10" fill="#ff0000" />
            <rect x="32" y="7" width="3" height="10" fill="#ffd700" />
        </g>
    </svg>
);

const LampToolbarIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
        <g>
            <rect x="8" y="17" width="8" height="5" fill="#808080" stroke="#666" strokeWidth="0.5" />
            <circle cx="12" cy="11" r="8" fill="rgba(255,255,224,0.5)" stroke="rgba(173,216,230,0.5)" strokeWidth="1.5" />
        </g>
    </svg>
);

const GroundToolbarIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
        <g stroke="#1a9657" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="0" x2="12" y2="10" stroke="#555"/>
            <line x1="4" y1="10" x2="20" y2="10" />
            <line x1="7" y1="14" x2="17" y2="14" />
            <line x1="10" y1="18" x2="14" y2="18" />
        </g>
    </svg>
);

const MeterToolbarIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
        <g>
            <rect x="2" y="2" width="20" height="20" rx="3" fill="#4b5563" stroke="#374151" strokeWidth="1"/>
            <rect x="4" y="4" width="16" height="10" rx="1" fill="#86efac" />
            <circle cx="8" cy="18" r="2" fill="#ef4444" />
            <circle cx="16" cy="18" r="2" fill="#3b82f6" />
        </g>
    </svg>
);

const CurrentSourceToolbarIcon: React.FC = () => (
    <svg viewBox="0 0 48 24" className="w-12 h-6">
        <g>
            <line x1="0" y1="12" x2="8" y2="12" stroke="#666" strokeWidth="1.5" />
            <line x1="40" y1="12" x2="48" y2="12" stroke="#666" strokeWidth="1.5" />
            <rect x="8" y="4" width="32" height="16" rx="4" fill="#2d3748" stroke="#1a202c" strokeWidth="1" />
            <circle cx="24" cy="12" r="6" fill="none" stroke="#63b3ed" strokeWidth="1.5" />
            <path d="M22 12 H 26" stroke="#63b3ed" strokeWidth="1.5" />
            <path d="M24 10 L 26 12 L 24 14" stroke="#63b3ed" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
    </svg>
);

const OscilloscopeToolbarIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
        <g>
            <rect x="2" y="2" width="20" height="20" rx="3" fill="#4b5563" stroke="#374151" strokeWidth="1"/>
            <rect x="4" y="4" width="16" height="10" rx="1" fill="#000" />
            <path d="M 5 9 C 7 5, 9 13, 11 9 S 15 13, 17 9 L 19 9" stroke="#34d399" strokeWidth="1" fill="none" />
        </g>
    </svg>
);

const SwitchToolbarIcon: React.FC = () => (
    <svg viewBox="0 0 48 24" className="w-12 h-6">
        <g stroke="#d1d5db" strokeWidth="1.5">
            <line x1="0" y1="12" x2="18" y2="12" />
            <line x1="30" y1="12" x2="48" y2="12" />
            <circle cx="18" cy="12" r="2.5" fill="gray" />
            <circle cx="30" cy="12" r="2.5" fill="gray" />
            <line x1="18" y1="12" x2="26" y2="6" strokeWidth="2.5" strokeLinecap="round" />
        </g>
    </svg>
);

export const getRotatedTerminalOffset = (terminal: Terminal, rotation: number, width: number, height: number): Point => {
    const centerX = width / 2;
    const centerY = height / 2;
    const angleRad = (rotation || 0) * (Math.PI / 180);
    const cosA = Math.cos(angleRad);
    const sinA = Math.sin(angleRad);
    const { x: ox, y: oy } = terminal.offset;

    const rotatedX = centerX + (ox - centerX) * cosA - (oy - centerY) * sinA;
    const rotatedY = centerY + (ox - centerX) * sinA + (oy - centerY) * cosA;
    
    return { x: rotatedX, y: rotatedY };
};


interface ComponentDefinition {
  type: ComponentType;
  nameKey: string;
  icon: React.ReactNode;
  toolbarIcon: React.ReactNode;
  terminals: Terminal[];
  defaultProperties: any;
  width: number;
  height: number;
}

export const COMPONENT_DEFINITIONS: Record<string, ComponentDefinition> = {
  [ComponentType.BATTERY]: {
    type: ComponentType.BATTERY,
    nameKey: "battery",
    icon: <BatteryIcon />,
    toolbarIcon: <BatteryToolbarIcon />,
    terminals: [{ id: 'neg', offset: { x: 0, y: 44 } }, { id: 'pos', offset: { x: 176, y: 44 } }],
    defaultProperties: { voltage: 9, flipped: false, simulateDischarge: false, rotation: 0 },
    width: 176,
    height: 88,
  },
  [ComponentType.RESISTOR]: {
    type: ComponentType.RESISTOR,
    nameKey: "resistor",
    icon: <ResistorIcon />,
    toolbarIcon: <ResistorToolbarIcon />,
    terminals: [{ id: 'in', offset: { x: 0, y: 44 } }, { id: 'out', offset: { x: 176, y: 44 } }],
    defaultProperties: { resistance: 1000, power: 0, rotation: 0 },
    width: 176,
    height: 88,
  },
  [ComponentType.LAMP]: {
    type: ComponentType.LAMP,
    nameKey: "lamp",
    icon: <LampIcon />,
    toolbarIcon: <LampToolbarIcon />,
    terminals: [{ id: 'in', offset: { x: 0, y: 72 } }, { id: 'out', offset: { x: 144, y: 72 } }],
    defaultProperties: { resistance: 4.5, power: 0, brightness: 0, maxVoltage: 3, watts: 2, color: '#ffff00', rotation: 0 },
    width: 144,
    height: 144,
  },
  [ComponentType.GROUND]: {
    type: ComponentType.GROUND,
    nameKey: "ground",
    icon: <GroundIcon />,
    toolbarIcon: <GroundToolbarIcon />,
    terminals: [{ id: 'in', offset: { x: 48, y: 0 } }],
    defaultProperties: { voltage: 0, rotation: 0 },
    width: 96,
    height: 96,
  },
  [ComponentType.WATTMETER]: {
    type: ComponentType.WATTMETER,
    nameKey: "wattmeter",
    icon: <WattmeterIcon properties={{}} onUpdate={() => {}} />,
    toolbarIcon: <MeterToolbarIcon />,
    terminals: [
        { id: 'in_i', offset: { x: 106, y: -10 } },
        { id: 'out_i', offset: { x: 132, y: -10 } },
        { id: 'in_v', offset: { x: 158, y: -10 } },
        { id: 'gnd_v', offset: { x: 184, y: -10 } }
    ],
    defaultProperties: { resistance: 0.01, power: 0, value: '0.00W', phaseAngle: 0, negative: false, rotation: 0 },
    width: 280,
    height: 350,
  },
  [ComponentType.MULTIMETER]: {
    type: ComponentType.MULTIMETER,
    nameKey: "multimeter",
    icon: <MultimeterIcon properties={{}} onUpdate={() => {}} />,
    toolbarIcon: <MeterToolbarIcon />,
    terminals: [
        { id: 'in', offset: { x: 117, y: -10 } },
        { id: 'out', offset: { x: 141, y: -10 } }
    ],
    defaultProperties: { resistance: 10000000, value: '0.00V', mode: 'V', dialAngle: -90, rotation: 0 },
    width: 250,
    height: 380,
  },
  [ComponentType.CURRENT_SOURCE]: {
    type: ComponentType.CURRENT_SOURCE,
    nameKey: "currentSource",
    icon: <CurrentSourceIcon />,
    toolbarIcon: <CurrentSourceToolbarIcon />,
    terminals: [{ id: 'in', offset: { x: 0, y: 44 } }, { id: 'out', offset: { x: 176, y: 44 } }],
    defaultProperties: { current: 0.01, flipped: false, rotation: 0 },
    width: 176,
    height: 88,
  },
  [ComponentType.OSCILLOSCOPE]: {
    type: ComponentType.OSCILLOSCOPE,
    nameKey: "oscilloscope",
    icon: <OscilloscopeIcon properties={{}} onUpdate={() => {}} />,
    toolbarIcon: <OscilloscopeToolbarIcon />,
    terminals: [
        { id: 'ch1', offset: { x: 608, y: 110 } },
        { id: 'ch2', offset: { x: 608, y: 200 } },
        { id: 'ch3', offset: { x: 608, y: 290 } }
    ],
    defaultProperties: {
        ch1_yPos: 50, ch1_voltsDiv: 50, ch1_coupling: 'DC',
        ch2_yPos: 50, ch2_voltsDiv: 50, ch2_coupling: 'DC',
        ch3_yPos: 50, ch3_voltsDiv: 50, ch3_coupling: 'DC',
        rotation: 0,
    },
    width: 600,
    height: 400,
  },
  [ComponentType.SWITCH]: {
      type: ComponentType.SWITCH,
      nameKey: "switch",
      icon: <SwitchIcon isOpen={true}/>,
      toolbarIcon: <SwitchToolbarIcon/>,
      terminals: [{ id: 'in', offset: { x: 0, y: 44 } }, { id: 'out', offset: { x: 176, y: 44 } }],
      defaultProperties: { isOpen: true, resistance: Infinity, rotation: 0 },
      width: 176,
      height: 88,
  },
};

export const TOOLBAR_COMPONENTS = [
  ComponentType.BATTERY,
  ComponentType.RESISTOR,
  ComponentType.SWITCH,
  ComponentType.LAMP,
  ComponentType.WATTMETER,
  ComponentType.MULTIMETER,
  ComponentType.CURRENT_SOURCE,
  ComponentType.OSCILLOSCOPE,
  ComponentType.GROUND,
];

export const SHORTCUTS = [
  { key: 'Del / Bksp', actionKey: 'delete' },
  { key: 'Esc', actionKey: 'cancelWire' },
];