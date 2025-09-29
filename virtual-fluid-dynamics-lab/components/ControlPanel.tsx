import React from 'react';
import type { SimState, LiquidType } from '../types';
import { LIQUID_PROPERTIES } from '../constants';
import { Play, Pause, RefreshCw, ChevronsDown, ChevronsUp, Grid, Gauge } from 'lucide-react';

interface ControlPanelProps {
    simState: SimState;
    onStateChange: <K extends keyof SimState>(key: K, value: SimState[K]) => void;
    onReset: () => void;
    onToggleAllSpouts: () => void;
    areAnySpoutsOpen: boolean;
    t: (key: string) => string;
}

const ControlGroup: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-6">
        <h2 className="text-lg font-semibold text-sky-700 border-b-2 border-sky-200 pb-2 mb-4">{title}</h2>
        <div className="space-y-4">{children}</div>
    </div>
);

const LabeledSlider: React.FC<{ label: string; value: number; min: number; max: number; step: number; unit: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }> = ({ label, value, min, max, step, unit, onChange }) => (
    <div>
        <div className="flex justify-between items-center mb-1">
            <label className="text-sm font-medium text-slate-600">{label}</label>
            <span className="text-sm font-bold text-sky-600 bg-sky-100 rounded-md px-2 py-0.5">{value.toFixed(1)} {unit}</span>
        </div>
        <input type="range" value={value} min={min} max={max} step={step} onChange={onChange} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500" />
    </div>
);

export const ControlPanel: React.FC<ControlPanelProps> = ({ simState, onStateChange, onReset, onToggleAllSpouts, areAnySpoutsOpen, t }) => {
    return (
        <aside className="w-full lg:w-80 lg:flex-shrink-0 bg-white p-6 rounded-lg shadow-lg border border-slate-200">
            <ControlGroup title={t('simControlsHeader')}>
                <div className="grid grid-cols-2 gap-3">
                    <button
                        onClick={() => onStateChange('isPaused', !simState.isPaused)}
                        className="flex items-center justify-center gap-2 w-full px-4 py-2 text-white font-semibold bg-sky-500 rounded-md hover:bg-sky-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
                    >
                        {simState.isPaused ? <Play size={16} /> : <Pause size={16} />}
                        <span>{simState.isPaused ? t('playBtn') : t('pauseBtn')}</span>
                    </button>
                    <button
                        onClick={onReset}
                        className="flex items-center justify-center gap-2 w-full px-4 py-2 text-slate-700 font-semibold bg-slate-200 rounded-md hover:bg-slate-300 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400"
                    >
                        <RefreshCw size={16} />
                        <span>{t('resetBtn')}</span>
                    </button>
                </div>
                 <button
                    onClick={onToggleAllSpouts}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2 text-white font-semibold bg-teal-500 rounded-md hover:bg-teal-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                >
                    {areAnySpoutsOpen ? <ChevronsUp size={16} /> : <ChevronsDown size={16} />}
                    <span>{areAnySpoutsOpen ? t('closeAllSpoutsBtn') : t('openAllSpoutsBtn')}</span>
                </button>
            </ControlGroup>

            <ControlGroup title={t('parametersHeader')}>
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <label className="text-sm font-medium text-slate-600">{t('liquidLabel')}</label>
                        <span className="text-sm font-bold text-sky-600 bg-sky-100 rounded-md px-2 py-0.5">
                            {LIQUID_PROPERTIES[simState.liquidType].density} kg/m³
                        </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {(Object.keys(LIQUID_PROPERTIES) as LiquidType[]).map((liquid) => {
                            const isActive = simState.liquidType === liquid;
                            const translationKey = `${liquid}Option` as 'waterOption' | 'oilOption' | 'mercuryOption';
                            return (
                                <button
                                    key={liquid}
                                    onClick={() => onStateChange('liquidType', liquid)}
                                    className={`w-full text-center px-2 py-2 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 ${
                                        isActive
                                            ? 'bg-sky-500 text-white shadow'
                                            : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                                    }`}
                                >
                                    {t(translationKey)}
                                </button>
                            );
                        })}
                    </div>
                </div>
                <LabeledSlider 
                    label={t('fillLevelLabel')} 
                    value={simState.fillLevel * 100} 
                    min={0} max={100} step={1} unit="%" 
                    onChange={(e) => onStateChange('fillLevel', parseInt(e.target.value) / 100)} 
                />
                <LabeledSlider 
                    label={t('gravityLabel')} 
                    value={simState.gravity} 
                    min={1} max={20} step={0.1} unit="m/s²" 
                    onChange={(e) => onStateChange('gravity', parseFloat(e.target.value))} 
                />
                <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={simState.infiniteReservoir}
                        onChange={(e) => onStateChange('infiniteReservoir', e.target.checked)}
                        className="w-4 h-4 text-sky-600 bg-slate-100 border-slate-300 rounded focus:ring-sky-500"
                    />
                    <span className="text-sm font-medium text-slate-600">{t('infiniteReservoirLabel')}</span>
                </label>
            </ControlGroup>

            <ControlGroup title={t('toolsHeader')}>
                 <label className="flex items-center space-x-3 cursor-pointer">
                    <Grid size={16} className="text-slate-500"/>
                    <input
                        type="checkbox"
                        checked={simState.showGrid}
                        onChange={(e) => onStateChange('showGrid', e.target.checked)}
                        className="w-4 h-4 text-sky-600 bg-slate-100 border-slate-300 rounded focus:ring-sky-500"
                    />
                    <span className="text-sm font-medium text-slate-600">{t('gridLabel')}</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                    <Gauge size={16} className="text-slate-500" />
                    <input
                        type="checkbox"
                        checked={simState.showGauge}
                        onChange={(e) => onStateChange('showGauge', e.target.checked)}
                        className="w-4 h-4 text-sky-600 bg-slate-100 border-slate-300 rounded focus:ring-sky-500"
                    />
                    <span className="text-sm font-medium text-slate-600">{t('gaugeLabel')}</span>
                </label>
            </ControlGroup>
        </aside>
    );
};