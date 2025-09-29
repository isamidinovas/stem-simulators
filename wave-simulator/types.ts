export type Language = 'ru' | 'ky';

export type Medium = 'AIR' | 'WATER' | 'STEEL' | 'CUSTOM';

export type SimulationMode = 'SINGLE_WAVE' | 'COMPARE' | 'STANDING_WAVE' | 'RESONANCE';

export type WaveType = 'TRANSVERSE' | 'LONGITUDINAL';

export interface Wave {
    id: number;
    frequency: number;
    amplitude: number;
    color: string;
    enabled: boolean;
}

export enum PlaybackSpeed {
    PAUSED = 0,
    SLOW = 0.25,
    REALTIME = 1,
    FAST = 2,
}

export interface Translations {
    [key: string]: any;
}
