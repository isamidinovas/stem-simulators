import type { LiquidProperties, LiquidType, SimState } from './types';

export const PIXELS_PER_METER = 100;

export const LIQUID_PROPERTIES: Record<LiquidType, LiquidProperties> = {
    water: { density: 1000, color: 'rgba(178, 225, 249, 0.85)', darkerColor: 'rgba(106, 195, 233, 0.85)', particleColor: '#6ac3e9' },
    oil: { density: 920, color: 'rgba(251, 191, 36, 0.7)', darkerColor: 'rgba(180, 83, 9, 0.7)', particleColor: '#f59e0b' },
    mercury: { density: 13600, color: 'rgba(156, 163, 175, 0.7)', darkerColor: 'rgba(71, 85, 105, 0.7)', particleColor: '#6b7280' },
};

export const INITIAL_SIM_STATE: SimState = {
    liquidType: 'water',
    fillLevel: 0.75,
    gravity: 9.8,
    isPaused: false,
    infiniteReservoir: false,
    showGrid: false,
    showGauge: false,
    spouts: Array(4).fill(0).map(() => ({ y: 0, isOpen: false, radius: 5 })),
};