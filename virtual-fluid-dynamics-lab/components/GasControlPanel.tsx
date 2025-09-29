import React from 'react';
import type { GasSimState } from '../types';
import { Thermometer, Box, Beaker } from 'lucide-react';

interface GasControlPanelProps {
    simState: GasSimState;
    pressure: number;
    onStateChange: <K extends keyof GasSimState>(key: K, value: GasSimState[K]) => void;
    t: (key: string) => string;
}

const ControlGroup: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-6">
        <h2 className="text-lg font-semibold text-sky-700 border-b-2 border-sky-200 pb-2 mb-4">{title}</h2>
        <div className="space-y-4">{children}</div>
    </div>
);

const LabeledSlider: React.FC<{ 
    label: string; 
    value: number; 
    min: number; 
    max: number; 
    step: number; 
    unit: string; 
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    icon?: React.ReactNode;
    displayValue?: string;
}> = ({ label, value, min, max, step, unit, onChange, icon, displayValue }) => (
    <div>
        <div className="flex justify-between items-center mb-1">
            <label className="text-sm font-medium text-slate-600 flex items-center gap-2">
                {icon}
                {label}
            </label>
            <span className="text-sm font-bold text-sky-600 bg-sky-100 rounded-md px-2 py-0.5">
                {displayValue || value.toFixed(1)} {unit}
            </span>
        </div>
        <input 
            type="range" 
            value={value} 
            min={min} 
            max={max} 
            step={step} 
            onChange={onChange} 
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500" 
        />
    </div>
);

export const GasControlPanel: React.FC<GasControlPanelProps> = ({ simState, pressure, onStateChange, t }) => {
    const tempCelsius = simState.temperature - 273.15;
    
    return (
        <aside className="w-full lg:w-80 lg:flex-shrink-0 bg-white p-6 rounded-lg shadow-lg border border-slate-200">
             <ControlGroup title={t('gasParametersHeader')}>
                <div className="text-center bg-slate-100 p-4 rounded-lg">
                    <p className="text-sm font-medium text-slate-500">{t('pressureValueLabel')}</p>
                    <p className="text-3xl font-bold text-sky-600 tracking-tight">
                        {pressure.toFixed(2)}
                        <span className="text-lg ml-1 font-medium">atm</span>
                    </p>
                </div>
                <LabeledSlider 
                    label={t('volumeLabel')} 
                    value={simState.volume} 
                    min={5} max={25} step={0.1} unit="L" 
                    onChange={(e) => onStateChange('volume', parseFloat(e.target.value))}
                    icon={<Box size={16} className="text-slate-500" />}
                />
                <LabeledSlider 
                    label={t('temperatureLabel')} 
                    value={simState.temperature} 
                    min={1} max={600} step={1} unit="K" 
                    onChange={(e) => onStateChange('temperature', parseFloat(e.target.value))} 
                    icon={<Thermometer size={16} className="text-slate-500" />}
                    displayValue={`${simState.temperature.toFixed(0)} K / ${tempCelsius.toFixed(0)} °C`}
                />
                <LabeledSlider 
                    label={t('molesLabel')} 
                    value={simState.moles} 
                    min={0.1} max={10} step={0.1} unit="mol" 
                    onChange={(e) => onStateChange('moles', parseFloat(e.target.value))} 
                    icon={<Beaker size={16} className="text-slate-500" />}
                />
            </ControlGroup>
        </aside>
    );
};
