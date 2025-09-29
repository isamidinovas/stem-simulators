export enum ComponentType {
  BATTERY = 'BATTERY',
  RESISTOR = 'RESISTOR',
  LAMP = 'LAMP',
  GROUND = 'GROUND',
  WATTMETER = 'WATTMETER',
  MULTIMETER = 'MULTIMETER',
  CURRENT_SOURCE = 'CURRENT_SOURCE',
  OSCILLOSCOPE = 'OSCILLOSCOPE',
  SWITCH = 'SWITCH',
}

export interface Point {
  x: number;
  y: number;
}

export interface Terminal {
  id: string; // e.g., 'in', 'out'
  offset: Point; // relative to component's top-left
}

export interface CircuitComponent {
  id: string;
  type: ComponentType;
  position: Point;
  terminals: Terminal[];
  properties: {
    // General
    rotation?: number;

    // Sources
    voltage?: number;
    current?: number;
    flipped?: boolean;
    simulateDischarge?: boolean;

    // Passive
    resistance?: number;
    
    // Lamp specific
    maxVoltage?: number;
    watts?: number;
    color?: string;
    brightness?: number;

    // Meter specific
    power?: number;
    value?: string;

    // Wattmeter specific
    phaseAngle?: number;
    negative?: boolean;

    // Multimeter specific
    mode?: 'V' | 'A' | 'Ω';
    dialAngle?: number;

    // Oscilloscope specific
    ch1_yPos?: number;
    ch1_voltsDiv?: number;
    ch1_coupling?: 'AC' | 'DC';
    ch2_yPos?: number;
    ch2_voltsDiv?: number;
    ch2_coupling?: 'AC' | 'DC';
    ch3_yPos?: number;
    ch3_voltsDiv?: number;
    ch3_coupling?: 'AC' | 'DC';

    // Switch specific
    isOpen?: boolean;
  };
}

export interface Wire {
  id: string;
  from: {
    componentId: string;
    terminalId: string;
  };
  to: {
    componentId: string;
    terminalId: string;
  };
  color: string;
  points: Point[]; // For bends in the wire
}

export interface WiringState {
  isWiring: boolean;
  startComponentId: string | null;
  startTerminalId: string | null;
  startPoint: Point | null;
  endPoint: Point | null;
  intermediatePoints: Point[];
}

export interface Slide {
  id: string;
  components: CircuitComponent[];
  wires: Wire[];
}