export type Language = 'ky' | 'ru';

export enum LabState {
  Initial = 'Initial',
  MassMeasured = 'MassMeasured',
  Immersed = 'Immersed',
}

export interface ObjectProperties {
  mass: number;
  volume: number;
  density: number;
  color: string;
  stroke: string;
  name: { [key in Language]: string };
}

export type ObjectKey = 'aluminum' | 'iron' | 'copper';

export interface Measurements {
  mass: number | null;
  initialVolume: number;
  finalVolume: number | null;
  solidVolume: number | null;
}

export type Theme = 'light' | 'dark';
