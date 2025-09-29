export enum Language {
  RU = 'ru',
  KY = 'ky',
}

export enum ExperimentType {
  BASIC = 'basic',
  GRAPHS = 'graphs',
  CONNECTIONS = 'connections',
  EFFICIENCY = 'efficiency',
}

export enum LoadType {
  INCANDESCENT = 'incandescent',
  RESISTOR = 'resistor',
  MOTOR = 'motor',
  LED = 'led',
  PHONE_CHARGER = 'phone_charger',
}

export enum ConnectionType {
    SERIES = 'series',
    PARALLEL = 'parallel',
}

export interface Load {
    id: number;
    type: LoadType;
    nominalPower?: number; // for incandescent, phone_charger
    resistance?: number;   // for resistor
    motorResistance?: number; // for motor
    ledSeriesResistance?: number; // for led
}

export interface CalculatedValues {
    voltage: number;
    totalCurrent: number;
    totalPower: number;
    totalResistance: number;
    work: number;
    lightPower: number;
    heatPower: number;
    loadCalculations: {
        id: number;
        voltage: number;
        current: number;
        power: number;
        resistance: number;
    }[];
}

export interface GraphDataPoint {
    voltage: number;
    current: number;
    power: number;
}