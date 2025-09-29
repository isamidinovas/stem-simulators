import React from 'react';
import { Language, Medium, SimulationMode, Wave, WaveType, PlaybackSpeed } from '../types';
import { PlayIcon, PauseIcon, ArrowPathIcon, SpeakerWaveIcon, SpeakerXMarkIcon, BackwardIcon, ForwardIcon } from './Icons';

interface ControlsPanelProps {
    text: { [key: string]: any };
    waves: Wave[];
    activeWaveId: number;
    onWaveChange: (id: number, newProps: Partial<Wave>) => void;
    onActiveWaveChange: (id: number) => void;
    medium: Medium;
    onMediumChange: (medium: Medium) => void;
    temperature: number;
    onTemperatureChange: (temp: number) => void;
    elasticity: number;
    onElasticityChange: (elasticity: number) => void;
    density: number;
    onDensityChange: (density: number) => void;
    playbackSpeed: PlaybackSpeed;
    onPlaybackSpeedChange: (speed: PlaybackSpeed) => void;
    simulationMode: SimulationMode;
    onSimulationModeChange: (mode: SimulationMode) => void;
    waveType: WaveType;
    onWaveTypeChange: (type: WaveType) => void;
    isSoundOn: boolean;
    onToggleSound: () => void;
    onReset: () => void;
}

const ControlSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="flex flex-col gap-4">
        <h3 className="font-semibold text-cyan-400 border-b-2 border-gray-600 pb-2">{title}</h3>
        {children}
    </div>
);

const NormalSlider: React.FC<{ label: string; value: number; min: number; max: number; step: number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; unit: string; disabled?: boolean; }> = ({ label, value, min, max, step, onChange, unit, disabled = false }) => (
    <div>
        <label className="text-sm font-medium text-gray-300 flex justify-between">
            <span>{label}</span>
            <span className="text-cyan-400 font-mono">{value.toFixed(step < 1 ? 2 : 0)} {unit}</span>
        </label>
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={onChange}
            disabled={disabled}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-thumb disabled:cursor-not-allowed"
        />
    </div>
);

const ScientificSlider: React.FC<{ label: string; value: number; min: number; max: number; step: number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; unit: string; disabled?: boolean; }> = ({ label, value, min, max, step, onChange, unit, disabled = false }) => (
    <div>
        <label className="text-sm font-medium text-gray-300 flex justify-between">
            <span>{label}</span>
            <span className="text-cyan-400 font-mono">{value.toExponential(2)} {unit}</span>
        </label>
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={onChange}
            disabled={disabled}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-thumb disabled:cursor-not-allowed"
        />
    </div>
);


const LabeledIconButton: React.FC<{ onClick: () => void; className: string; label: string; children: React.ReactNode }> = ({ onClick, className, label, children }) => (
    <div className="flex flex-col items-center gap-1">
        <button onClick={onClick} className={`p-2.5 rounded-full transition-colors ${className}`}>
            {children}
        </button>
        <span className="text-xs text-gray-400">{label}</span>
    </div>
);

export const ControlsPanel: React.FC<ControlsPanelProps> = ({
    text, waves, activeWaveId, onWaveChange, onActiveWaveChange,
    medium, onMediumChange, temperature, onTemperatureChange,
    elasticity, onElasticityChange, density, onDensityChange,
    playbackSpeed, onPlaybackSpeedChange,
    simulationMode, onSimulationModeChange,
    waveType, onWaveTypeChange,
    isSoundOn, onToggleSound, onReset
}) => {
    
    const activeWave = waves.find(w => w.id === activeWaveId)!;

    const renderWaveControls = (wave: Wave) => (
         <div key={wave.id} className={`p-3 rounded-lg border-2 ${wave.id === activeWaveId ? 'border-cyan-400 bg-gray-700/50' : 'border-gray-600'}`}>
            <button className="w-full text-left font-semibold mb-2 flex items-center gap-2" onClick={() => onActiveWaveChange(wave.id)}>
                 <div className="w-4 h-4 rounded-full" style={{backgroundColor: wave.color}}></div>
                 {text.activeWave} {wave.id}
             </button>
             <div className="flex flex-col gap-4">
            <NormalSlider
                label={text.freqLabel}
                value={wave.frequency}
                min={0.2} max={5} step={0.05}
                onChange={(e) => onWaveChange(wave.id, { frequency: parseFloat(e.target.value) })}
                unit="Hz"
            />
            <NormalSlider
                label={text.ampLabel}
                value={wave.amplitude}
                min={0.1} max={2.5} step={0.05}
                onChange={(e) => onWaveChange(wave.id, { amplitude: parseFloat(e.target.value) })}
                unit="m"
            />
            </div>
        </div>
    );
    
    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-xl flex flex-col gap-6">
            <h2 className="text-xl font-bold text-center text-white">{text.controlsHeader}</h2>
            
            <div className="grid grid-cols-5 items-center gap-2">
                <LabeledIconButton onClick={onToggleSound} className="bg-gray-700 hover:bg-cyan-500/20" label={isSoundOn ? text.soundBtnOn : text.soundBtnOff}>
                    {isSoundOn ? <SpeakerWaveIcon /> : <SpeakerXMarkIcon />}
                </LabeledIconButton>
                <LabeledIconButton onClick={() => onPlaybackSpeedChange(PlaybackSpeed.SLOW)} className={`bg-gray-700 ${playbackSpeed === PlaybackSpeed.SLOW ? 'ring-2 ring-cyan-500' : 'hover:bg-cyan-500/20'}`} label={text.slowBtn}>
                    <BackwardIcon />
                </LabeledIconButton>
                 <LabeledIconButton 
                    onClick={() => onPlaybackSpeedChange(playbackSpeed === PlaybackSpeed.PAUSED ? PlaybackSpeed.REALTIME : PlaybackSpeed.PAUSED)} 
                    className={`transform scale-110 ${playbackSpeed === PlaybackSpeed.PAUSED ? 'bg-gray-600 hover:bg-gray-500' : 'bg-cyan-500 hover:bg-cyan-600'}`} 
                    label={playbackSpeed === PlaybackSpeed.PAUSED ? text.realBtn : text.pauseBtn}
                >
                    {playbackSpeed === PlaybackSpeed.PAUSED ? <PlayIcon /> : <PauseIcon />}
                </LabeledIconButton>
                <LabeledIconButton onClick={() => onPlaybackSpeedChange(PlaybackSpeed.FAST)} className={`bg-gray-700 ${playbackSpeed === PlaybackSpeed.FAST ? 'ring-2 ring-cyan-500' : 'hover:bg-cyan-500/20'}`} label={text.fastBtn}>
                    <ForwardIcon />
                </LabeledIconButton>
                <LabeledIconButton onClick={onReset} className="bg-gray-700 hover:bg-rose-500/20" label={text.resetBtn}>
                    <ArrowPathIcon />
                </LabeledIconButton>
            </div>
            
            <ControlSection title={text.simulationMode}>
                 <select value={simulationMode} onChange={(e) => onSimulationModeChange(e.target.value as SimulationMode)} className="bg-gray-700 border border-gray-600 rounded-md p-2 w-full focus:ring-cyan-500 focus:border-cyan-500">
                    <option value="SINGLE_WAVE">{text.singleWave}</option>
                    <option value="COMPARE">{text.compareWaves}</option>
                    <option value="STANDING_WAVE">{text.standingWave}</option>
                    <option value="RESONANCE">{text.resonance}</option>
                </select>
            </ControlSection>

            {simulationMode === 'SINGLE_WAVE' && (
                <ControlSection title={text.waveType}>
                    <div className="grid grid-cols-2 gap-2">
                        <button onClick={() => onWaveTypeChange('TRANSVERSE')} className={`p-2 rounded-md ${waveType === 'TRANSVERSE' ? 'bg-cyan-500' : 'bg-gray-700 hover:bg-gray-600'}`}>{text.transverse}</button>
                        <button onClick={() => onWaveTypeChange('LONGITUDINAL')} className={`p-2 rounded-md ${waveType === 'LONGITUDINAL' ? 'bg-cyan-500' : 'bg-gray-700 hover:bg-gray-600'}`}>{text.longitudinal}</button>
                    </div>
                </ControlSection>
            )}

            <ControlSection title={text.mediumControl}>
                 <div className="grid grid-cols-4 gap-2">
                    {(['AIR', 'WATER', 'STEEL', 'CUSTOM'] as Medium[]).map(m => (
                        <button key={m} onClick={() => onMediumChange(m)} className={`p-2 rounded-md text-sm ${medium === m ? 'bg-cyan-500' : 'bg-gray-700 hover:bg-gray-600'}`}>{text[m.toLowerCase()]}</button>
                    ))}
                 </div>
                 <div className="flex flex-col gap-5 mt-2">
                     {medium === 'AIR' && (
                         <NormalSlider
                             label={text.tempLabel}
                             value={temperature}
                             min={-20} max={40} step={1}
                             onChange={(e) => onTemperatureChange(parseFloat(e.target.value))}
                             unit="°C"
                         />
                     )}
                     <ScientificSlider
                         label={text.mediumElasticity}
                         value={elasticity}
                         min={1e5} max={250e9} step={1e8}
                         onChange={(e) => onElasticityChange(parseFloat(e.target.value))}
                         unit="Pa"
                         disabled={medium !== 'CUSTOM'}
                     />
                     <NormalSlider
                         label={text.mediumDensity}
                         value={density}
                         min={1} max={10000} step={10}
                         onChange={(e) => onDensityChange(parseFloat(e.target.value))}
                         unit="kg/m³"
                         disabled={medium !== 'CUSTOM'}
                     />
                 </div>
            </ControlSection>

            {simulationMode === 'COMPARE' ? (
                waves.map(renderWaveControls)
            ) : (
                renderWaveControls(activeWave)
            )}
        </div>
    );
};