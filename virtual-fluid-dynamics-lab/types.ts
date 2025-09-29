export type LiquidType = 'water' | 'oil' | 'mercury';

export interface LiquidProperties {
    density: number;
    color: string;
    darkerColor: string;
    particleColor: string;
}

export interface Spout {
    y: number;
    isOpen: boolean;
    radius: number;
}

export interface Gauge {
    x: number;
    y: number;
    isDragging: boolean;
    isVisible: boolean;
}

export interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
}

export interface SceneDimensions {
    tank: { x: number; y: number; width: number; height: number; bottom: number; right: number; };
    basin: { x: number; y: number; width: number; height: number; };
}

export interface SimState {
    liquidType: LiquidType;
    fillLevel: number; // 0 to 1
    gravity: number; // m/s^2
    isPaused: boolean;
    infiniteReservoir: boolean;
    showGrid: boolean;
    showGauge: boolean;
    spouts: Spout[];
}

export interface SpoutData {
    depth: number;
    pressure: number;
    velocity: number;
    range: number;
}

// Gas Simulation Types
export interface GasSimState {
    volume: number; // L
    temperature: number; // K
    moles: number; // mol
}

export interface GasParticle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    color: string;
}
